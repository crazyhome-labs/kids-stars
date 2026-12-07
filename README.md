# ⭐ Kids Stars

**A playful star chart for kids, right inside Home Assistant.**

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Validate](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml/badge.svg)](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml)
[![Downloads](https://img.shields.io/github/downloads/crazyhome-labs/kids-stars/total?label=downloads&color=7c5cff)](https://github.com/crazyhome-labs/kids-stars/releases)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-☕-FFDD00)](https://www.buymeacoffee.com/crazyhomelabs)

Give stars for chores, take some away for misbehaviour, let kids spend them in a rewards shop — and every week, enjoy a *Spotify Wrapped*-style recap.

![The card on a wall tablet (test kids)](docs/screenshot.png)

> 💛 **Kids Stars is free and open source.** If it helps at home, a coffee keeps the project alive: new features, translations and fixes.
>
> <a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## ✨ Features

- 👧👦 **Any number of kids** – name, emoji, **photo** or Home Assistant person picture, and a colour each.
- 🟢🔴 **Fully custom buttons** – good deeds that earn stars, behaviours that cost stars. Each button can be for **everyone or only some kids**. 29 ready-made tasks in English, French, German and Spanish.
- 🎁 **Rewards shop** – rewards with a picture and a price; kids see what they can afford and how many stars are missing.
- 🏅 **Badges** – bronze, silver, gold, diamond, rocket and crown, unlocked with all the stars ever earned.
- ⚙️ **Parent mode inside the card** – add, edit, reorder and delete kids, tasks and rewards, upload photos — protected by the parent PIN.
- 🔐 **PIN made for shared wall tablets** – kids see everything but can't give themselves stars. Built-in keypad (no Android keyboard), parent accounts skip the PIN, stays unlocked for a few minutes.
- 🎉 **Made for kids** – animations, confetti, 6 themes (space, dinosaurs, princess, football, ocean…), sounds and optional voice congratulations.
- 🎬 **Weekly recap** – per-kid stats, "champion of" title, best day, badges, family duel and a day-by-day timeline.
- 🔄 **Automatic weekly reset**, one **sensor per kid**, services and events for your automations. **100 % local.**

## 📦 Installation

### HACS (recommended)
1. HACS → ⋮ → **Custom repositories** → add `https://github.com/crazyhome-labs/kids-stars` as **Integration**.
2. Search **Kids Stars**, download it, then **restart Home Assistant**.
3. **Settings → Devices & services → Add integration → Kids Stars**: enter your kids' names and a parent PIN.

### Manual
Copy `custom_components/kids_stars` into `config/custom_components` and restart Home Assistant.

## 🧩 Add the card

The card is registered automatically. Create a view of type **Panel** (best on a tablet), add a card and search **Kids Stars** – everything is set in the visual editor:

```yaml
type: custom:kids-stars-card
theme: space
sounds: true
voice: false
```

| Option | Description |
|---|---|
| `title` | Custom title |
| `theme` | `default`, `space`, `dino`, `princess`, `football`, `ocean` |
| `mode` | `full` (chart) or `recap` (recap only) |
| `sounds` | Sound effects (`true`/`false`) |
| `voice` | Spoken congratulations (`true`/`false`) |
| `demo` | Demo mode: fictional kids and a sample week, nothing saved (great to try or for screenshots) |

**Open the recap automatically:** add `#kids-stars-recap` to the dashboard URL (e.g. with Fully Kiosk *Load URL*).

## ⚙️ Customise

Tap **⚙️ Parents** on the card (PIN asked on the tablet) to manage kids, tasks and the shop. Rules (PIN, weekly stars, reward goal, reset day/time, unlock duration, parent accounts) are in **Settings → Devices & services → Kids Stars → Configure**.

> 💡 **Wall tablet tip:** give the tablet its own **non-admin** Home Assistant user and tick your own accounts as *parent accounts*.

## 🤖 Services & events

| Service | |
|---|---|
| `kids_stars.apply_task` | `kid`, `task_id`, optional `pin` |
| `kids_stars.adjust_points` | `kid`, `points` (+/-), `reason` |
| `kids_stars.undo` | |
| `kids_stars.unlock` / `kids_stars.lock` | |
| `kids_stars.reset_week` | |

Events: `kids_stars_points_changed` (`kid`, `task`, `points`, `balance`, `by_parent`) · `kids_stars_week_reset` (`scores`).

Example – phone notification when stars are given from the tablet:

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

English, Français, Deutsch, Español – pull requests for more languages are welcome!

## ☕ Support

Kids Stars is developed on my free time. If your family enjoys it, a coffee is the best way to say thanks and to support new features. 💛

<a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## 📄 License

MIT
