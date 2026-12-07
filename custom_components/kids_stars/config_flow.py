"""Config and options flow for Kids Stars (everything editable from the UI)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers import selector as sel

from .const import (
    CATEGORIES,
    CAT_EARN,
    CONF_KIDS,
    CONF_PARENT_USERS,
    CONF_PIN,
    CONF_PRESET,
    CONF_RESET_TIME,
    CONF_RESET_WEEKDAY,
    CONF_REWARD_GOAL,
    CONF_UNLOCK_MINUTES,
    CONF_WEEKLY_POINTS,
    DEFAULT_RESET_TIME,
    DEFAULT_RESET_WEEKDAY,
    DEFAULT_REWARD_GOAL,
    DEFAULT_UNLOCK_MINUTES,
    DEFAULT_WEEKLY_POINTS,
    DOMAIN,
)
from .presets import PRESET_LANGUAGES


def _hex_to_rgb(value: str) -> list[int]:
    value = (value or "#2f8cff").lstrip("#")
    try:
        return [int(value[i : i + 2], 16) for i in (0, 2, 4)]
    except ValueError:
        return [47, 140, 255]


def _rgb_to_hex(rgb: list[int] | None) -> str:
    if not rgb:
        return "#2f8cff"
    return "#{:02x}{:02x}{:02x}".format(*[int(c) for c in rgb[:3]])


def _number(minimum: int, maximum: int, step: float = 1) -> sel.NumberSelector:
    return sel.NumberSelector(
        sel.NumberSelectorConfig(min=minimum, max=maximum, step=step, mode=sel.NumberSelectorMode.BOX)
    )


PIN_SELECTOR = sel.TextSelector(sel.TextSelectorConfig(type=sel.TextSelectorType.PASSWORD))
WEEKDAY_SELECTOR = sel.SelectSelector(
    sel.SelectSelectorConfig(
        options=[str(i) for i in range(7)],
        translation_key="weekday",
        mode=sel.SelectSelectorMode.DROPDOWN,
    )
)
CATEGORY_SELECTOR = sel.SelectSelector(
    sel.SelectSelectorConfig(options=CATEGORIES, translation_key="category", mode=sel.SelectSelectorMode.LIST)
)


def _valid_pin(pin: str) -> bool:
    return pin == "" or (pin.isdigit() and 4 <= len(pin) <= 8)


class KidsStarsConfigFlow(ConfigFlow, domain=DOMAIN):
    """First setup: kids, PIN and weekly rules."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            kids = [n.strip() for n in user_input[CONF_KIDS].replace(";", ",").split(",") if n.strip()]
            pin = str(user_input.get(CONF_PIN) or "").strip()
            if not kids:
                errors[CONF_KIDS] = "no_kids"
            elif not _valid_pin(pin):
                errors[CONF_PIN] = "invalid_pin"
            else:
                return self.async_create_entry(
                    title="Kids Stars",
                    data={CONF_KIDS: kids, CONF_PRESET: user_input[CONF_PRESET]},
                    options={
                        CONF_PIN: pin,
                        CONF_WEEKLY_POINTS: int(user_input[CONF_WEEKLY_POINTS]),
                        CONF_REWARD_GOAL: int(user_input[CONF_REWARD_GOAL]),
                        CONF_RESET_WEEKDAY: DEFAULT_RESET_WEEKDAY,
                        CONF_RESET_TIME: DEFAULT_RESET_TIME,
                        CONF_UNLOCK_MINUTES: DEFAULT_UNLOCK_MINUTES,
                        CONF_PARENT_USERS: [],
                    },
                )

        language = self.hass.config.language.split("-")[0]
        schema = vol.Schema(
            {
                vol.Required(CONF_KIDS): sel.TextSelector(),
                vol.Optional(CONF_PIN, default=""): PIN_SELECTOR,
                vol.Required(CONF_WEEKLY_POINTS, default=DEFAULT_WEEKLY_POINTS): _number(0, 500),
                vol.Required(CONF_REWARD_GOAL, default=DEFAULT_REWARD_GOAL): _number(0, 500),
                vol.Required(
                    CONF_PRESET, default=language if language in PRESET_LANGUAGES else "en"
                ): sel.SelectSelector(
                    sel.SelectSelectorConfig(options=PRESET_LANGUAGES, translation_key="preset")
                ),
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return KidsStarsOptionsFlow()


class KidsStarsOptionsFlow(OptionsFlow):
    """Manage kids, tasks and settings."""

    def __init__(self) -> None:
        self._kid_id: str | None = None
        self._task_id: str | None = None

    @property
    def _mgr(self):
        return self.config_entry.runtime_data

    def _done(self) -> ConfigFlowResult:
        # Kids/tasks live in storage, not in options: reload so new kids get sensors
        # and every card receives the new lists.
        self.hass.config_entries.async_schedule_reload(self.config_entry.entry_id)
        return self.async_create_entry(data=dict(self.config_entry.options))

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self.async_show_menu(step_id="init", menu_options=["kids", "tasks", "settings"])

    # -------------------------------------------------------------- kids
    async def async_step_kids(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self.async_show_menu(step_id="kids", menu_options=["add_kid", "pick_kid", "remove_kid"])

    def _kid_schema(self, kid: dict[str, Any] | None, points: int | None = None) -> vol.Schema:
        kid = kid or {}
        fields: dict[Any, Any] = {
            vol.Required("name", default=kid.get("name", "")): sel.TextSelector(),
            vol.Required("avatar", default=kid.get("avatar", "⭐")): sel.TextSelector(),
            vol.Required("color", default=_hex_to_rgb(kid.get("color", "#2f8cff"))): sel.ColorRGBSelector(),
        }
        if points is not None:
            fields[vol.Required("points", default=points)] = _number(0, 1000)
        return vol.Schema(fields)

    async def async_step_add_kid(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            await self._mgr.async_add_kid(
                user_input["name"].strip(), user_input["avatar"].strip(), _rgb_to_hex(user_input["color"])
            )
            return self._done()
        return self.async_show_form(step_id="add_kid", data_schema=self._kid_schema(None))

    def _kid_picker(self) -> vol.Schema:
        options = [
            sel.SelectOptionDict(value=k["id"], label=f"{k.get('avatar', '')} {k['name']}")
            for k in self._mgr.data["kids"]
        ]
        return vol.Schema({vol.Required("kid"): sel.SelectSelector(sel.SelectSelectorConfig(options=options))})

    async def async_step_pick_kid(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if not self._mgr.data["kids"]:
            return self.async_abort(reason="no_kids")
        if user_input is not None:
            self._kid_id = user_input["kid"]
            return await self.async_step_edit_kid()
        return self.async_show_form(step_id="pick_kid", data_schema=self._kid_picker())

    async def async_step_edit_kid(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        kid = self._mgr.kid(self._kid_id)
        if kid is None:
            return self.async_abort(reason="no_kids")
        if user_input is not None:
            await self._mgr.async_update_kid(
                kid["id"],
                name=user_input["name"].strip(),
                avatar=user_input["avatar"].strip(),
                color=_rgb_to_hex(user_input["color"]),
            )
            await self._mgr.async_set_points(kid["id"], int(user_input["points"]))
            return self._done()
        return self.async_show_form(
            step_id="edit_kid",
            data_schema=self._kid_schema(kid, self._mgr.points(kid["id"])),
            description_placeholders={"name": kid["name"]},
        )

    async def async_step_remove_kid(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if not self._mgr.data["kids"]:
            return self.async_abort(reason="no_kids")
        if user_input is not None:
            await self._mgr.async_remove_kid(user_input["kid"])
            return self._done()
        return self.async_show_form(step_id="remove_kid", data_schema=self._kid_picker())

    # ------------------------------------------------------------- tasks
    async def async_step_tasks(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self.async_show_menu(
            step_id="tasks", menu_options=["add_task", "pick_task", "remove_task"]
        )

    def _task_schema(self, task: dict[str, Any] | None) -> vol.Schema:
        task = task or {}
        fields: dict[Any, Any] = {
            vol.Required("name", default=task.get("name", "")): sel.TextSelector(),
            vol.Required("category", default=task.get("category", CAT_EARN)): CATEGORY_SELECTOR,
            vol.Required("points", default=task.get("points", 1)): _number(1, 100),
            vol.Required("icon", default=task.get("icon", "mdi:star")): sel.IconSelector(),
            vol.Required("color", default=_hex_to_rgb(task.get("color", "#ffd600"))): sel.ColorRGBSelector(),
        }
        if task:
            fields[vol.Optional("position", default="keep")] = sel.SelectSelector(
                sel.SelectSelectorConfig(options=["keep", "up", "down"], translation_key="position")
            )
        return vol.Schema(fields)

    def _task_picker(self) -> vol.Schema:
        emoji = {"earn": "🟢", "lose": "🔴", "spend": "🎁"}
        options = [
            sel.SelectOptionDict(
                value=t["id"], label=f"{emoji.get(t['category'], '')} {t['name']} ({t['points']})"
            )
            for t in self._mgr.data["tasks"]
        ]
        return vol.Schema({vol.Required("task"): sel.SelectSelector(sel.SelectSelectorConfig(options=options))})

    async def async_step_add_task(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            await self._mgr.async_add_task(
                name=user_input["name"].strip(),
                category=user_input["category"],
                points=int(user_input["points"]),
                icon=user_input["icon"],
                color=_rgb_to_hex(user_input["color"]),
            )
            return self._done()
        return self.async_show_form(step_id="add_task", data_schema=self._task_schema(None))

    async def async_step_pick_task(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if not self._mgr.data["tasks"]:
            return self.async_abort(reason="no_tasks")
        if user_input is not None:
            self._task_id = user_input["task"]
            return await self.async_step_edit_task()
        return self.async_show_form(step_id="pick_task", data_schema=self._task_picker())

    async def async_step_edit_task(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        task = self._mgr.task(self._task_id)
        if task is None:
            return self.async_abort(reason="no_tasks")
        if user_input is not None:
            await self._mgr.async_update_task(
                task["id"],
                name=user_input["name"].strip(),
                category=user_input["category"],
                points=int(user_input["points"]),
                icon=user_input["icon"],
                color=_rgb_to_hex(user_input["color"]),
            )
            move = user_input.get("position", "keep")
            if move in ("up", "down"):
                await self._mgr.async_move_task(task["id"], -1 if move == "up" else 1)
            return self._done()
        return self.async_show_form(
            step_id="edit_task",
            data_schema=self._task_schema(task),
            description_placeholders={"name": task["name"]},
        )

    async def async_step_remove_task(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if not self._mgr.data["tasks"]:
            return self.async_abort(reason="no_tasks")
        if user_input is not None:
            await self._mgr.async_remove_task(user_input["task"])
            return self._done()
        return self.async_show_form(step_id="remove_task", data_schema=self._task_picker())

    # ---------------------------------------------------------- settings
    async def async_step_settings(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        opts = self.config_entry.options
        if user_input is not None:
            pin = str(user_input.get(CONF_PIN) or "").strip()
            if not _valid_pin(pin):
                errors[CONF_PIN] = "invalid_pin"
            else:
                return self.async_create_entry(
                    data={
                        CONF_PIN: pin,
                        CONF_WEEKLY_POINTS: int(user_input[CONF_WEEKLY_POINTS]),
                        CONF_REWARD_GOAL: int(user_input[CONF_REWARD_GOAL]),
                        CONF_RESET_WEEKDAY: int(user_input[CONF_RESET_WEEKDAY]),
                        CONF_RESET_TIME: user_input[CONF_RESET_TIME],
                        CONF_UNLOCK_MINUTES: float(user_input[CONF_UNLOCK_MINUTES]),
                        CONF_PARENT_USERS: user_input.get(CONF_PARENT_USERS, []),
                    }
                )

        # Only real people: users linked to a "person" (hides MQTT, panels, etc.).
        person_users = {
            st.attributes.get("user_id") for st in self.hass.states.async_all("person")
        } - {None}
        selected = set(opts.get(CONF_PARENT_USERS, []))
        users = [
            sel.SelectOptionDict(value=u.id, label=u.name or u.id)
            for u in await self.hass.auth.async_get_users()
            if not u.system_generated
            and u.is_active
            and (not person_users or u.id in person_users or u.id in selected)
        ]
        schema = vol.Schema(
            {
                vol.Optional(CONF_PIN, default=opts.get(CONF_PIN, "")): PIN_SELECTOR,
                vol.Required(
                    CONF_WEEKLY_POINTS, default=opts.get(CONF_WEEKLY_POINTS, DEFAULT_WEEKLY_POINTS)
                ): _number(0, 500),
                vol.Required(
                    CONF_REWARD_GOAL, default=opts.get(CONF_REWARD_GOAL, DEFAULT_REWARD_GOAL)
                ): _number(0, 500),
                vol.Required(
                    CONF_RESET_WEEKDAY, default=str(opts.get(CONF_RESET_WEEKDAY, DEFAULT_RESET_WEEKDAY))
                ): WEEKDAY_SELECTOR,
                vol.Required(
                    CONF_RESET_TIME, default=opts.get(CONF_RESET_TIME, DEFAULT_RESET_TIME)
                ): sel.TimeSelector(),
                vol.Required(
                    CONF_UNLOCK_MINUTES, default=opts.get(CONF_UNLOCK_MINUTES, DEFAULT_UNLOCK_MINUTES)
                ): _number(0.5, 60, 0.5),
                vol.Optional(
                    CONF_PARENT_USERS, default=opts.get(CONF_PARENT_USERS, [])
                ): sel.SelectSelector(sel.SelectSelectorConfig(options=users, multiple=True)),
            }
        )
        return self.async_show_form(step_id="settings", data_schema=schema, errors=errors)
