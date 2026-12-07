"""Data manager for Kids Stars: kids, tasks, points, history, lock."""

from __future__ import annotations

from copy import deepcopy
from datetime import datetime, timedelta
import hmac
import logging
from typing import Any
import uuid

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    CAT_EARN,
    CAT_SPEND,
    CONF_KIDS,
    CONF_PARENT_USERS,
    CONF_PIN,
    CONF_PRESET,
    CONF_RESET_TIME,
    CONF_RESET_WEEKDAY,
    CONF_REWARD_GOAL,
    CONF_UNLOCK_MINUTES,
    CONF_WEEKLY_POINTS,
    DEFAULT_AVATARS,
    DEFAULT_COLORS,
    DEFAULT_RESET_TIME,
    DEFAULT_RESET_WEEKDAY,
    DEFAULT_REWARD_GOAL,
    DEFAULT_UNLOCK_MINUTES,
    DEFAULT_WEEKLY_POINTS,
    ERR_LOCKED,
    ERR_LOCKED_OUT,
    ERR_NOT_ENOUGH,
    ERR_NOTHING_TO_UNDO,
    ERR_UNKNOWN_KID,
    ERR_UNKNOWN_TASK,
    ERR_WRONG_PIN,
    EVENT_POINTS_CHANGED,
    EVENT_WEEK_RESET,
    MAX_HISTORY,
    MAX_PIN_ATTEMPTS,
    BADGES,
    LOCK_KEY,
    PIN_LOCKOUT_SECONDS,
    SIGNAL_UPDATE,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .presets import preset_tasks

_LOGGER = logging.getLogger(__name__)


def _new_id(prefix: str) -> str:
    return f"{prefix}{uuid.uuid4().hex[:8]}"


class KidsStarsManager:
    """Holds all Kids Stars data and business rules."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.data: dict[str, Any] = {}
        self._unsub_reset: CALLBACK_TYPE | None = None
        # Lock state lives in hass.data so it survives integration reloads.
        self._lock: dict[str, Any] = hass.data.setdefault(
            LOCK_KEY, {"until": None, "fails": 0, "lock_until": None}
        )

    # ------------------------------------------------------------------ setup
    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if not stored:
            stored = self._initial_data()
            await self._store.async_save(stored)
        stored.setdefault("kids", [])
        stored.setdefault("tasks", [])
        stored.setdefault("points", {})
        stored.setdefault("history", [])
        stored.setdefault("last_week", None)
        stored.setdefault("week_start", dt_util.now().date().isoformat())
        stored.setdefault("lifetime", {})
        for task in stored["tasks"]:
            task.setdefault("kids", [])
        for kid in stored["kids"]:
            stored["points"].setdefault(kid["id"], self.weekly_points)
        self.data = stored
        self._schedule_reset()

    def _initial_data(self) -> dict[str, Any]:
        names = self.entry.data.get(CONF_KIDS) or []
        kids = []
        for idx, name in enumerate(names):
            kids.append(
                {
                    "id": _new_id("k"),
                    "name": name,
                    "avatar": DEFAULT_AVATARS[idx % len(DEFAULT_AVATARS)],
                    "color": DEFAULT_COLORS[idx % len(DEFAULT_COLORS)],
                }
            )
        language = self.entry.data.get(CONF_PRESET) or self.hass.config.language
        return {
            "kids": kids,
            "tasks": preset_tasks(language),
            "points": {kid["id"]: self.weekly_points for kid in kids},
            "history": [],
            "last_week": None,
            "week_start": dt_util.now().date().isoformat(),
            "lifetime": {},
        }

    @callback
    def async_unload(self) -> None:
        if self._unsub_reset:
            self._unsub_reset()
            self._unsub_reset = None

    def _schedule_reset(self) -> None:
        if self._unsub_reset:
            self._unsub_reset()
        try:
            hour, minute, second = (int(x) for x in self.reset_time.split(":")[:3])
        except ValueError:
            hour, minute, second = 0, 1, 0

        @callback
        def _maybe_reset(now: datetime) -> None:
            if now.weekday() == self.reset_weekday:
                self.hass.async_create_task(self.async_reset_week())

        self._unsub_reset = async_track_time_change(
            self.hass, _maybe_reset, hour=hour, minute=minute, second=second
        )

    # --------------------------------------------------------------- options
    @property
    def options(self) -> dict[str, Any]:
        return self.entry.options

    @property
    def weekly_points(self) -> int:
        return int(self.options.get(CONF_WEEKLY_POINTS, DEFAULT_WEEKLY_POINTS))

    @property
    def reward_goal(self) -> int:
        return int(self.options.get(CONF_REWARD_GOAL, DEFAULT_REWARD_GOAL))

    @property
    def reset_weekday(self) -> int:
        return int(self.options.get(CONF_RESET_WEEKDAY, DEFAULT_RESET_WEEKDAY))

    @property
    def reset_time(self) -> str:
        return str(self.options.get(CONF_RESET_TIME, DEFAULT_RESET_TIME))

    @property
    def pin(self) -> str:
        return str(self.options.get(CONF_PIN) or "")

    @property
    def unlock_minutes(self) -> float:
        return float(self.options.get(CONF_UNLOCK_MINUTES, DEFAULT_UNLOCK_MINUTES))

    @property
    def parent_users(self) -> list[str]:
        return list(self.options.get(CONF_PARENT_USERS) or [])

    @callback
    def _changed(self, save_now: bool = False) -> None:
        if save_now:
            self.hass.async_create_task(self._store.async_save(self.data))
        else:
            self._store.async_delay_save(lambda: self.data, 1)
        async_dispatcher_send(self.hass, SIGNAL_UPDATE)

    # ----------------------------------------------------------------- query
    def kid(self, kid_id: str) -> dict[str, Any] | None:
        return next((k for k in self.data["kids"] if k["id"] == kid_id), None)

    def task(self, task_id: str) -> dict[str, Any] | None:
        return next((t for t in self.data["tasks"] if t["id"] == task_id), None)

    def points(self, kid_id: str) -> int:
        return int(self.data["points"].get(kid_id, 0))

    def as_dict(self) -> dict[str, Any]:
        """Snapshot sent to the card."""
        now = dt_util.utcnow()
        unlocked_left = 0
        if self._lock["until"] and self._lock["until"] > now:
            unlocked_left = int((self._lock["until"] - now).total_seconds())
        return {
            "kids": self.data["kids"],
            "tasks": self.data["tasks"],
            "points": self.data["points"],
            "history": self.data["history"],
            "last_week": self.data["last_week"],
            "week_start": self.data["week_start"],
            "lifetime": self.data["lifetime"],
            "badges": [{"stars": s, "id": b} for s, b in BADGES],
            "settings": {
                "weekly_points": self.weekly_points,
                "reward_goal": self.reward_goal,
                "reset_weekday": self.reset_weekday,
                "has_pin": bool(self.pin),
                "parent_users": self.parent_users,
                "unlocked_seconds": unlocked_left,
            },
        }

    # ------------------------------------------------------------ permission
    async def _async_is_parent(self, user_id: str | None) -> bool:
        """Parents skip the PIN. No user = automation/script = trusted.

        If no parent list is configured, Home Assistant admins count as parents.
        """
        if not user_id:
            return True
        if self.parent_users:
            return user_id in self.parent_users
        user = await self.hass.auth.async_get_user(user_id)
        return bool(user and user.is_admin)

    async def async_check_access(self, user_id: str | None, pin: str | None) -> str | None:
        """Return None if allowed, otherwise an error code."""
        if not self.pin:
            return None
        if await self._async_is_parent(user_id):
            return None
        now = dt_util.utcnow()
        if self._lock["until"] and self._lock["until"] > now:
            self._lock["until"] = now + timedelta(minutes=self.unlock_minutes)
            return None
        if not pin:
            return ERR_LOCKED
        return self._try_pin(pin)

    def _try_pin(self, pin: str) -> str | None:
        now = dt_util.utcnow()
        if self._lock["lock_until"] and self._lock["lock_until"] > now:
            return ERR_LOCKED_OUT
        if hmac.compare_digest(str(pin), self.pin):
            self._lock["fails"] = 0
            self._lock["until"] = now + timedelta(minutes=self.unlock_minutes)
            return None
        self._lock["fails"] += 1
        if self._lock["fails"] >= MAX_PIN_ATTEMPTS:
            self._lock["fails"] = 0
            self._lock["lock_until"] = now + timedelta(seconds=PIN_LOCKOUT_SECONDS)
            return ERR_LOCKED_OUT
        return ERR_WRONG_PIN

    async def async_unlock(self, user_id: str | None, pin: str) -> str | None:
        if not self.pin or await self._async_is_parent(user_id):
            self._lock["until"] = dt_util.utcnow() + timedelta(minutes=self.unlock_minutes)
            self._changed()
            return None
        err = self._try_pin(pin)
        self._changed()
        return err

    @callback
    def lock(self) -> None:
        self._lock["until"] = None
        self._changed()

    # --------------------------------------------------------------- actions
    async def async_apply(
        self,
        kid_id: str,
        *,
        task_id: str | None = None,
        points: int | None = None,
        reason: str | None = None,
        user_id: str | None = None,
        pin: str | None = None,
    ) -> dict[str, Any]:
        kid = self.kid(kid_id)
        if kid is None:
            return {"success": False, "error": ERR_UNKNOWN_KID}
        if task_id:
            task = self.task(task_id)
            if task is None:
                return {"success": False, "error": ERR_UNKNOWN_TASK}
            if task.get("kids") and kid_id not in task["kids"]:
                return {"success": False, "error": ERR_UNKNOWN_TASK}
            cat = task["category"]
            amount = abs(int(task["points"]))
            delta = amount if cat == CAT_EARN else -amount
            name = task["name"]
            icon = task.get("icon")
        else:
            delta = int(points or 0)
            cat = CAT_EARN if delta >= 0 else "lose"
            name = reason or ""
            icon = None

        err = await self.async_check_access(user_id, pin)
        if err:
            return {"success": False, "error": err}

        before = self.points(kid_id)
        if cat == CAT_SPEND and before < abs(delta):
            return {"success": False, "error": ERR_NOT_ENOUGH, "balance": before}
        after = max(0, before + delta)
        applied = after - before
        self.data["points"][kid_id] = after
        if applied > 0:
            self.data["lifetime"][kid_id] = int(self.data["lifetime"].get(kid_id, 0)) + applied

        entry = {
            "id": _new_id("h"),
            "kid": kid_id,
            "task": task_id,
            "name": name,
            "icon": icon,
            "cat": cat,
            "points": applied,
            "balance": after,
            "ts": dt_util.now().isoformat(timespec="seconds"),
            "user": user_id,
        }
        self.data["history"].append(entry)
        self.data["history"] = self.data["history"][-MAX_HISTORY:]
        self._changed()

        self.hass.bus.async_fire(
            EVENT_POINTS_CHANGED,
            {
                "kid_id": kid_id,
                "kid": kid["name"],
                "task": name,
                "category": cat,
                "points": applied,
                "balance": after,
                "by_parent": await self._async_is_parent(user_id),
            },
        )
        return {"success": True, "balance": after, "points": applied, "entry": entry}

    async def async_undo(self, user_id: str | None, pin: str | None) -> dict[str, Any]:
        if not self.data["history"]:
            return {"success": False, "error": ERR_NOTHING_TO_UNDO}
        err = await self.async_check_access(user_id, pin)
        if err:
            return {"success": False, "error": err}
        entry = self.data["history"].pop()
        kid_id = entry["kid"]
        self.data["points"][kid_id] = max(0, self.points(kid_id) - int(entry["points"]))
        if int(entry["points"]) > 0:
            self.data["lifetime"][kid_id] = max(
                0, int(self.data["lifetime"].get(kid_id, 0)) - int(entry["points"])
            )
        self._changed()
        return {"success": True, "balance": self.points(kid_id), "undone": entry}

    async def async_reset_week(self) -> None:
        today = dt_util.now().date()
        snapshot = {
            "start": self.data.get("week_start"),
            "end": today.isoformat(),
            "kids": deepcopy(self.data["kids"]),
            "scores": dict(self.data["points"]),
            "history": list(self.data["history"]),
            "reward_goal": self.reward_goal,
        }
        self.data["last_week"] = snapshot
        self.data["points"] = {k["id"]: self.weekly_points for k in self.data["kids"]}
        self.data["history"] = []
        self.data["week_start"] = today.isoformat()
        self._changed(save_now=True)
        self.hass.bus.async_fire(
            EVENT_WEEK_RESET,
            {
                "scores": {
                    k["name"]: snapshot["scores"].get(k["id"], 0) for k in snapshot["kids"]
                },
                "reward_goal": self.reward_goal,
            },
        )

    # ------------------------------------------------------- kids / tasks CRUD
    async def async_save_now(self) -> None:
        await self._store.async_save(self.data)

    async def async_add_kid(self, name: str, avatar: str, color: str) -> None:
        idx = len(self.data["kids"])
        kid = {
            "id": _new_id("k"),
            "name": name,
            "avatar": avatar or DEFAULT_AVATARS[idx % len(DEFAULT_AVATARS)],
            "color": color or DEFAULT_COLORS[idx % len(DEFAULT_COLORS)],
        }
        self.data["kids"].append(kid)
        self.data["points"][kid["id"]] = self.weekly_points
        await self.async_save_now()

    async def async_update_kid(self, kid_id: str, **changes: Any) -> None:
        kid = self.kid(kid_id)
        if kid:
            kid.update({k: v for k, v in changes.items() if v is not None})
            await self.async_save_now()

    async def async_remove_kid(self, kid_id: str) -> None:
        self.data["kids"] = [k for k in self.data["kids"] if k["id"] != kid_id]
        self.data["points"].pop(kid_id, None)
        await self.async_save_now()

    async def async_set_points(self, kid_id: str, value: int) -> None:
        if self.kid(kid_id):
            self.data["points"][kid_id] = max(0, int(value))
            self._changed(save_now=True)

    async def async_add_task(self, **task: Any) -> None:
        task["id"] = _new_id("t")
        task["points"] = abs(int(task.get("points", 1)))
        self.data["tasks"].append(task)
        await self.async_save_now()

    async def async_update_task(self, task_id: str, **changes: Any) -> None:
        task = self.task(task_id)
        if task:
            if "points" in changes and changes["points"] is not None:
                changes["points"] = abs(int(changes["points"]))
            task.update({k: v for k, v in changes.items() if v is not None})
            await self.async_save_now()

    async def async_remove_task(self, task_id: str) -> None:
        self.data["tasks"] = [t for t in self.data["tasks"] if t["id"] != task_id]
        await self.async_save_now()

    async def async_move_task(self, task_id: str, direction: int) -> None:
        tasks = self.data["tasks"]
        idx = next((i for i, t in enumerate(tasks) if t["id"] == task_id), None)
        if idx is None:
            return
        new = max(0, min(len(tasks) - 1, idx + direction))
        tasks.insert(new, tasks.pop(idx))
        await self.async_save_now()

    # ----------------------------------------------------- card editor helpers
    async def async_save_kid(self, item: dict[str, Any]) -> tuple[str, bool]:
        """Create or update a kid. Returns (id, created)."""
        fields = {k: item[k] for k in ("name", "avatar", "color", "photo", "person") if k in item}
        if item.get("id") and self.kid(item["id"]):
            self.kid(item["id"]).update(fields)
            await self.async_save_now()
            self._changed()
            return item["id"], False
        idx = len(self.data["kids"])
        kid = {
            "id": _new_id("k"),
            "avatar": DEFAULT_AVATARS[idx % len(DEFAULT_AVATARS)],
            "color": DEFAULT_COLORS[idx % len(DEFAULT_COLORS)],
            **fields,
        }
        self.data["kids"].append(kid)
        self.data["points"][kid["id"]] = self.weekly_points
        await self.async_save_now()
        self._changed()
        return kid["id"], True

    async def async_save_task(self, item: dict[str, Any]) -> str:
        fields = {
            k: item[k] for k in ("name", "category", "points", "icon", "color", "kids", "image") if k in item
        }
        if "points" in fields:
            fields["points"] = abs(int(fields["points"]))
        if item.get("id") and self.task(item["id"]):
            self.task(item["id"]).update(fields)
            task_id = item["id"]
        else:
            task_id = _new_id("t")
            self.data["tasks"].append({"id": task_id, "kids": [], "icon": "mdi:star", **fields})
        await self.async_save_now()
        self._changed()
        return task_id

    async def async_delete(self, kind: str, item_id: str) -> None:
        if kind == "kid":
            await self.async_remove_kid(item_id)
            for task in self.data["tasks"]:
                if item_id in task.get("kids", []):
                    task["kids"].remove(item_id)
        else:
            await self.async_remove_task(item_id)
        await self.async_save_now()
        self._changed()

    async def async_reorder(self, kind: str, order: list[str]) -> None:
        key = "kids" if kind == "kid" else "tasks"
        pos = {item_id: i for i, item_id in enumerate(order)}
        self.data[key].sort(key=lambda x: pos.get(x["id"], len(pos)))
        await self.async_save_now()
        self._changed()

    def is_unlocked(self) -> bool:
        until = self._lock["until"]
        return bool(until and until > dt_util.utcnow())

    async def async_is_parent(self, user_id: str | None) -> bool:
        return await self._async_is_parent(user_id)

    async def async_reset_lifetime(self, kid_id: str | None = None) -> None:
        """Reset lifetime stars (badges) for one kid, or for everyone."""
        if kid_id:
            self.data["lifetime"].pop(kid_id, None)
        else:
            self.data["lifetime"] = {}
        await self.async_save_now()
        self._changed()

    async def async_reset_all(self) -> None:
        """Fresh start: empty history and recap, everyone back to the weekly stars."""
        self.data["history"] = []
        self.data["last_week"] = None
        self.data["points"] = {k["id"]: self.weekly_points for k in self.data["kids"]}
        self.data["week_start"] = dt_util.now().date().isoformat()
        await self.async_save_now()
        self._changed()
