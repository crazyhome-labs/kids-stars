"""Kids Stars: a family star chart for Home Assistant."""

from __future__ import annotations

import base64
import logging
from pathlib import Path
import re
import uuid
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse, callback
from homeassistant.exceptions import HomeAssistantError
import homeassistant.helpers.config_validation as cv
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.typing import ConfigType

from .const import (
    CARD_URL,
    CATEGORIES,
    DOMAIN,
    MAX_UPLOAD_BYTES,
    MEDIA_DIR,
    MEDIA_URL,
    SERVICE_ADJUST,
    SERVICE_APPLY_TASK,
    SERVICE_LOCK,
    SERVICE_RESET_WEEK,
    SERVICE_UNDO,
    SERVICE_UNLOCK,
    SIGNAL_UPDATE,
    VERSION,
)
from .manager import KidsStarsManager

_LOGGER = logging.getLogger(__name__)

PLATFORMS = [Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type KidsStarsConfigEntry = ConfigEntry[KidsStarsManager]


def _manager(hass: HomeAssistant) -> KidsStarsManager:
    mgr = hass.data.get(DOMAIN)
    if mgr is None:
        raise HomeAssistantError("Kids Stars is not set up")
    return mgr


def _resolve_kid(mgr: KidsStarsManager, value: str) -> str:
    """Accept a kid id or a kid name (case-insensitive)."""
    if mgr.kid(value):
        return value
    for kid in mgr.data["kids"]:
        if kid["name"].casefold() == str(value).casefold():
            return kid["id"]
    raise HomeAssistantError(f"Unknown kid: {value}")


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the card, the websocket API and the services (once)."""
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                CARD_URL,
                str(Path(__file__).parent / "frontend" / "kids-stars-card.js"),
                True,
            )
        ]
    )
    add_extra_js_url(hass, f"{CARD_URL}?v={VERSION}")

    media_dir = Path(hass.config.path(MEDIA_DIR))
    await hass.async_add_executor_job(lambda: media_dir.mkdir(exist_ok=True))
    # Photos get random, unguessable file names.
    await hass.http.async_register_static_paths([StaticPathConfig(MEDIA_URL, str(media_dir), True)])

    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_edit)
    _register_services(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: KidsStarsConfigEntry) -> bool:
    mgr = KidsStarsManager(hass, entry)
    await mgr.async_load()
    entry.runtime_data = mgr
    hass.data[DOMAIN] = mgr
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_reload))
    async_dispatcher_send(hass, SIGNAL_UPDATE)
    return True


async def _async_reload(hass: HomeAssistant, entry: KidsStarsConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: KidsStarsConfigEntry) -> bool:
    ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if ok:
        await entry.runtime_data.async_save_now()
        entry.runtime_data.async_unload()
        hass.data.pop(DOMAIN, None)
    return ok


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Delete stored data when the integration is removed (fresh start on re-add)."""
    from homeassistant.helpers.storage import Store

    from .const import STORAGE_KEY, STORAGE_VERSION

    await Store(hass, STORAGE_VERSION, STORAGE_KEY).async_remove()


# ---------------------------------------------------------------- services
def _register_services(hass: HomeAssistant) -> None:
    async def apply_task(call: ServiceCall) -> ServiceResponse:
        mgr = _manager(hass)
        result = await mgr.async_apply(
            _resolve_kid(mgr, call.data["kid"]),
            task_id=call.data["task_id"],
            user_id=call.context.user_id,
            pin=call.data.get("pin"),
        )
        return _respond(call, result)

    async def adjust(call: ServiceCall) -> ServiceResponse:
        mgr = _manager(hass)
        result = await mgr.async_apply(
            _resolve_kid(mgr, call.data["kid"]),
            points=call.data["points"],
            reason=call.data.get("reason"),
            user_id=call.context.user_id,
            pin=call.data.get("pin"),
        )
        return _respond(call, result)

    async def undo(call: ServiceCall) -> ServiceResponse:
        result = await _manager(hass).async_undo(call.context.user_id, call.data.get("pin"))
        return _respond(call, result)

    async def unlock(call: ServiceCall) -> ServiceResponse:
        err = await _manager(hass).async_unlock(call.context.user_id, call.data.get("pin", ""))
        return _respond(call, {"success": err is None, "error": err})

    async def lock(call: ServiceCall) -> None:
        _manager(hass).lock()

    async def reset_week(call: ServiceCall) -> None:
        mgr = _manager(hass)
        if call.context.user_id and not await mgr._async_is_parent(call.context.user_id):
            raise HomeAssistantError("Only parents can reset the week")
        await mgr.async_reset_week()

    pin = vol.Optional("pin")
    hass.services.async_register(
        DOMAIN,
        SERVICE_APPLY_TASK,
        apply_task,
        vol.Schema({vol.Required("kid"): cv.string, vol.Required("task_id"): cv.string, pin: cv.string}),
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_ADJUST,
        adjust,
        vol.Schema(
            {
                vol.Required("kid"): cv.string,
                vol.Required("points"): vol.Coerce(int),
                vol.Optional("reason"): cv.string,
                pin: cv.string,
            }
        ),
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(
        DOMAIN, SERVICE_UNDO, undo, vol.Schema({pin: cv.string}),
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(
        DOMAIN, SERVICE_UNLOCK, unlock, vol.Schema({pin: cv.string}),
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(DOMAIN, SERVICE_LOCK, lock, vol.Schema({}))
    hass.services.async_register(DOMAIN, SERVICE_RESET_WEEK, reset_week, vol.Schema({}))


def _respond(call: ServiceCall, result: dict[str, Any]) -> ServiceResponse:
    if call.return_response:
        return result
    if not result.get("success"):
        raise HomeAssistantError(f"Kids Stars: {result.get('error')}")
    return None


# --------------------------------------------------------------- websocket
@websocket_api.websocket_command({vol.Required("type"): "kids_stars/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Push the full Kids Stars state to the card on every change."""
    if hass.data.get(DOMAIN) is None:
        connection.send_error(msg["id"], "not_found", "Kids Stars is not set up")
        return

    @callback
    def forward() -> None:
        mgr: KidsStarsManager | None = hass.data.get(DOMAIN)
        if mgr is not None:
            connection.send_message(websocket_api.event_message(msg["id"], mgr.as_dict()))

    # Survives integration reloads (options changes) thanks to the dispatcher.
    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_UPDATE, forward)
    connection.send_result(msg["id"])
    forward()


# ------------------------------------------------------- card editor (parents)
_COLOR = re.compile(r"^#[0-9a-fA-F]{6}$")
_MEDIA = re.compile(r"^/kids_stars_media/[0-9a-f]{32}\.(jpg|png|webp)$")


def _clean_kid(item: dict[str, Any]) -> dict[str, Any]:
    out: dict[str, Any] = {}
    if item.get("id"):
        out["id"] = str(item["id"])
    if "name" in item:
        name = str(item["name"]).strip()[:40]
        if not name:
            raise vol.Invalid("name")
        out["name"] = name
    if "avatar" in item:
        out["avatar"] = str(item["avatar"]).strip()[:8] or "⭐"
    if "color" in item and _COLOR.match(str(item["color"])):
        out["color"] = str(item["color"])
    if "photo" in item:
        photo = str(item["photo"] or "")
        out["photo"] = photo if _MEDIA.match(photo) else ""
    if "person" in item:
        person = str(item["person"] or "")
        out["person"] = person if re.match(r"^person\.[a-z0-9_]+$", person) else ""
    return out


def _clean_task(item: dict[str, Any], kid_ids: set[str]) -> dict[str, Any]:
    out: dict[str, Any] = {}
    if item.get("id"):
        out["id"] = str(item["id"])
    if "name" in item:
        name = str(item["name"]).strip()[:60]
        if not name:
            raise vol.Invalid("name")
        out["name"] = name
    if "category" in item:
        if item["category"] not in CATEGORIES:
            raise vol.Invalid("category")
        out["category"] = item["category"]
    if "points" in item:
        out["points"] = max(1, min(1000, abs(int(item["points"]))))
    if "icon" in item:
        icon = str(item["icon"] or "mdi:star")
        out["icon"] = icon if re.match(r"^[a-z0-9-]+:[a-z0-9-]+$", icon) else "mdi:star"
    if "color" in item and _COLOR.match(str(item["color"])):
        out["color"] = str(item["color"])
    if "kids" in item:
        out["kids"] = [k for k in item["kids"] or [] if k in kid_ids]
    if "image" in item:
        image = str(item["image"] or "")
        out["image"] = image if _MEDIA.match(image) else ""
    return out


def _write_file(path: Path, data: bytes) -> None:
    path.write_bytes(data)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "kids_stars/edit",
        vol.Required("action"): vol.In(
            ["unlock", "save_kid", "delete_kid", "save_task", "delete_task", "order_kids", "order_tasks", "upload", "reset_badges", "reset_all"]
        ),
        vol.Optional("pin"): str,
        vol.Optional("item"): dict,
        vol.Optional("item_id"): str,
        vol.Optional("order"): [str],
        vol.Optional("data"): str,
    }
)
@websocket_api.async_response
async def ws_edit(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Parent mode of the card. Needs a parent account or the parent PIN."""
    mgr: KidsStarsManager | None = hass.data.get(DOMAIN)
    if mgr is None:
        connection.send_error(msg["id"], "not_found", "Kids Stars is not set up")
        return
    err = await mgr.async_check_access(connection.user.id if connection.user else None, msg.get("pin"))
    if err:
        connection.send_result(msg["id"], {"success": False, "error": err})
        return

    action = msg["action"]
    result: dict[str, Any] = {"success": True}
    reload = False
    try:
        if action == "save_kid":
            kid_id, created = await mgr.async_save_kid(_clean_kid(msg.get("item", {})))
            result["id"] = kid_id
            reload = created
        elif action == "delete_kid":
            await mgr.async_delete("kid", msg["item_id"])
            reload = True
        elif action == "save_task":
            kid_ids = {k["id"] for k in mgr.data["kids"]}
            result["id"] = await mgr.async_save_task(_clean_task(msg.get("item", {}), kid_ids))
        elif action == "delete_task":
            await mgr.async_delete("task", msg["item_id"])
        elif action in ("order_kids", "order_tasks"):
            await mgr.async_reorder("kid" if action == "order_kids" else "task", msg.get("order", []))
        elif action == "upload":
            raw = base64.b64decode(msg.get("data", "").split(",")[-1], validate=False)
            if len(raw) > MAX_UPLOAD_BYTES:
                raise vol.Invalid("too_big")
            if raw[:3] == b"\xff\xd8\xff":
                ext = "jpg"
            elif raw[:8] == b"\x89PNG\r\n\x1a\n":
                ext = "png"
            elif raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
                ext = "webp"
            else:
                raise vol.Invalid("bad_image")
            name = f"{uuid.uuid4().hex}.{ext}"
            await hass.async_add_executor_job(_write_file, Path(hass.config.path(MEDIA_DIR)) / name, raw)
            result["url"] = f"{MEDIA_URL}/{name}"
        elif action == "reset_all":
            await mgr.async_reset_all()
        elif action == "reset_badges":
            await mgr.async_reset_lifetime(msg.get("item_id"))
        # "unlock" only checks access (done above)
    except (vol.Invalid, ValueError, KeyError) as exc:
        connection.send_result(msg["id"], {"success": False, "error": f"invalid:{exc}"})
        return

    connection.send_result(msg["id"], result)
    if reload:
        hass.config_entries.async_schedule_reload(mgr.entry.entry_id)
