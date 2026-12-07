"""Constants for Kids Stars."""

from __future__ import annotations

DOMAIN = "kids_stars"
VERSION = "0.2.2"

STORAGE_VERSION = 1
STORAGE_KEY = "kids_stars.data"

CARD_URL = "/kids_stars/kids-stars-card.js"

# Options
CONF_PIN = "pin"
CONF_WEEKLY_POINTS = "weekly_points"
CONF_REWARD_GOAL = "reward_goal"
CONF_RESET_WEEKDAY = "reset_weekday"  # 0 = Monday ... 6 = Sunday
CONF_RESET_TIME = "reset_time"  # "HH:MM:SS"
CONF_UNLOCK_MINUTES = "unlock_minutes"
CONF_PARENT_USERS = "parent_users"

# Initial setup data
CONF_KIDS = "kids"
CONF_PRESET = "preset"

DEFAULT_WEEKLY_POINTS = 20
DEFAULT_REWARD_GOAL = 15
DEFAULT_RESET_WEEKDAY = 0
DEFAULT_RESET_TIME = "00:01:00"
DEFAULT_UNLOCK_MINUTES = 2

MAX_HISTORY = 500
MAX_PIN_ATTEMPTS = 5
PIN_LOCKOUT_SECONDS = 60

CAT_EARN = "earn"
CAT_LOSE = "lose"
CAT_SPEND = "spend"
CATEGORIES = [CAT_EARN, CAT_LOSE, CAT_SPEND]

DEFAULT_AVATARS = ["🦁", "🦖", "🚀", "🦄", "🐼", "🐙", "🦊", "🐸"]
DEFAULT_COLORS = ["#2f8cff", "#ff8a1f", "#e040fb", "#00c2a8", "#ffd600", "#ef5350", "#7c4dff", "#8bc34a"]

# Events (usable in automations, e.g. notifications)
EVENT_POINTS_CHANGED = "kids_stars_points_changed"
EVENT_WEEK_RESET = "kids_stars_week_reset"

# Service names
SERVICE_APPLY_TASK = "apply_task"
SERVICE_ADJUST = "adjust_points"
SERVICE_UNDO = "undo"
SERVICE_UNLOCK = "unlock"
SERVICE_LOCK = "lock"
SERVICE_RESET_WEEK = "reset_week"

# Error codes returned to the card
ERR_LOCKED = "locked"
ERR_WRONG_PIN = "wrong_pin"
ERR_LOCKED_OUT = "locked_out"
ERR_NOT_ENOUGH = "not_enough"
ERR_UNKNOWN_KID = "unknown_kid"
ERR_UNKNOWN_TASK = "unknown_task"
ERR_NOTHING_TO_UNDO = "nothing_to_undo"

SIGNAL_UPDATE = "kids_stars_update"

MEDIA_URL = "/kids_stars_media"
MEDIA_DIR = "kids_stars_media"
MAX_UPLOAD_BYTES = 3 * 1024 * 1024
LOCK_KEY = "kids_stars_lock"

# Lifetime badges: (stars earned in total, badge id)
BADGES = [(10, "bronze"), (50, "silver"), (100, "gold"), (250, "diamond"), (500, "rocket"), (1000, "crown")]
