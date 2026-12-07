"""One star sensor per kid (usable in automations, history and statistics)."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import KidsStarsConfigEntry
from .const import DOMAIN, SIGNAL_UPDATE, VERSION
from .manager import KidsStarsManager


async def async_setup_entry(
    hass: HomeAssistant, entry: KidsStarsConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    mgr = entry.runtime_data
    async_add_entities(KidStarsSensor(mgr, kid["id"]) for kid in mgr.data["kids"])


class KidStarsSensor(SensorEntity):
    """Current number of stars of a kid."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_native_unit_of_measurement = "★"
    _attr_icon = "mdi:star-circle"
    _attr_translation_key = "stars"

    def __init__(self, mgr: KidsStarsManager, kid_id: str) -> None:
        self._mgr = mgr
        self._kid_id = kid_id
        kid = mgr.kid(kid_id) or {}
        self._attr_unique_id = f"{mgr.entry.entry_id}_{kid_id}_stars"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, f"{mgr.entry.entry_id}_{kid_id}")},
            name=kid.get("name", kid_id),
            manufacturer="Kids Stars",
            model="Star chart",
            sw_version=VERSION,
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_UPDATE, self._handle_update)
        )

    @callback
    def _handle_update(self) -> None:
        if self._mgr.kid(self._kid_id) is not None:
            self.async_write_ha_state()

    @property
    def native_value(self) -> int:
        return self._mgr.points(self._kid_id)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        kid = self._mgr.kid(self._kid_id) or {}
        return {
            "kid_id": self._kid_id,
            "avatar": kid.get("avatar"),
            "color": kid.get("color"),
            "reward_goal": self._mgr.reward_goal,
            "weekly_points": self._mgr.weekly_points,
            "reward_reached": self._mgr.points(self._kid_id) >= self._mgr.reward_goal,
        }
