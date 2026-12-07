# ⭐ Kids Stars

**A playful star chart for kids, right inside Home Assistant.**
Give stars for chores, take some away for misbehaviour, let kids spend them on rewards — and every Sunday, enjoy a *Spotify Wrapped*-style recap of the week.

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Validate](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml/badge.svg)](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-☕-FFDD00)](https://www.buymeacoffee.com/crazyhomelabs)

> 📸 _Screenshots coming soon._

## ✨ Features

- 👧👦 **Any number of kids** – name, emoji avatar and colour for each.
- 🟢🔴🎁 **Fully custom buttons** – tasks that earn stars, behaviours that cost stars, and rewards kids can buy (video games, picking the movie…). 29 ready-made tasks included in **English, French, German and Spanish**.
- 🔐 **Parent PIN made for shared wall tablets** – kids can see everything but can't give themselves stars. The built-in keypad never opens the Android keyboard. Parent accounts skip the PIN; the tablet stays unlocked for a few minutes after the code.
- 🎉 **Made for kids** – animated avatars, twinkling stars, confetti, glowing selected kid, ranks (*Super champion*, *Red zone*…).
- 🎬 **Weekly recap** – per-kid stats, "champion of" title, best day, family duel and a day-by-day timeline.
- 🔄 **Automatic weekly reset** – every kid starts again with the same number of stars on the day and time you choose.
- 📈 **One sensor per kid** for history, statistics and your own automations.
- 🏠 **100 % local** – no cloud, no account, everything stays in your Home Assistant.

## 📦 Installation

### HACS (recommended)
1. HACS → ⋮ → **Custom repositories** → add `https://github.com/crazyhome-labs/kids-stars` as **Integration**.
2. Search **Kids Stars**, download it, then **restart Home Assistant**.
3. **Settings → Devices & services → Add integration → Kids Stars**.

### Manual
Copy `custom_components/kids_stars` into your `config/custom_components` folder and restart Home Assistant.

## 🧩 Add the card

The card is registered automatically. Add a **manual card** (works best in a *Panel* or *Sections* view, full width):

```yaml
type: custom:kids-stars-card
```

Options:

| Option  | Default            | Description                                   |
|---------|--------------------|-----------------------------------------------|
| `title` | translated         | Custom title in the header                    |
| `mode`  | `full`             | `full` (chart) or `recap` (recap only)        |

**Open the recap automatically:** add `#kids-stars-recap` to the dashboard URL (handy with Fully Kiosk's *Load URL*).

## ⚙️ Configuration

Everything is done from **Settings → Devices & services → Kids Stars → Configure**:

- **Kids** – add, edit (name, avatar, colour, current stars) or remove.
- **Tasks** – add, edit, reorder or remove buttons (name, type, stars, icon, colour).
- **Settings** – parent PIN, weekly stars, reward goal, reset day & time, unlock duration, parent accounts.

> 💡 **Tip for wall tablets:** create a dedicated non-admin Home Assistant user for the tablet and select your own accounts as *parent accounts*.

## 🤖 Services & events

| Service | What it does |
|---|---|
| `kids_stars.apply_task` | Apply a task to a kid (`kid`, `task_id`, optional `pin`) |
| `kids_stars.adjust_points` | Add/remove stars with a free reason |
| `kids_stars.undo` | Cancel the last change |
| `kids_stars.unlock` / `kids_stars.lock` | Unlock / lock the buttons |
| `kids_stars.reset_week` | Start a new week now |

Events: `kids_stars_points_changed` (every change, with `by_parent`) and `kids_stars_week_reset` (with final scores).

Example – get a phone notification when stars are given from the tablet:

```yaml
triggers:
  - trigger: event
    event_type: kids_stars_points_changed
    event_data:
      by_parent: false
actions:
  - action: notify.mobile_app_my_phone
    data:
      title: "⭐ {{ trigger.event.data.kid }}"
      message: "{{ trigger.event.data.task }} ({{ trigger.event.data.points }}) → {{ trigger.event.data.balance }} ⭐"
```

## 🌍 Translations

English, Français, Deutsch, Español. Pull requests for more languages are very welcome!

## ☕ Support

If Kids Stars makes your evenings a bit calmer, you can [buy me a coffee](https://www.buymeacoffee.com/crazyhomelabs). Thank you! 💛

## 📄 License

MIT
