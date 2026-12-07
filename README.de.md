# ⭐ Kids Stars

**Eine verspielte Sternentafel für Kinder, direkt in Home Assistant.**

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Validate](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml/badge.svg)](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml)
[![Downloads](https://img.shields.io/github/downloads/crazyhome-labs/kids-stars/total?label=downloads&color=7c5cff)](https://github.com/crazyhome-labs/kids-stars/releases)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-☕-FFDD00)](https://www.buymeacoffee.com/crazyhomelabs)

Sterne für Aufgaben vergeben, bei Unfug abziehen, im Belohnungsshop ausgeben lassen — und jede Woche ein Rückblick im *Spotify-Wrapped*-Stil.

![Die Karte auf einem Wandtablet (Testkinder)](docs/screenshot.png)

> 💛 **Kids Stars ist kostenlos und Open Source.** Wenn es euch zu Hause hilft, hält ein Kaffee das Projekt am Leben: neue Funktionen, Übersetzungen und Korrekturen.
>
> <a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## ✨ Funktionen

- 👧👦 **Beliebig viele Kinder** – Name, Emoji, **Foto** oder Bild der Home-Assistant-Person und eine Farbe.
- 🟢🔴 **Frei anpassbare Tasten** – gute Taten bringen Sterne, Unfug kostet Sterne. Jede Taste gilt für **alle oder nur einige Kinder**. 29 fertige Aufgaben auf Deutsch, Englisch, Französisch und Spanisch.
- 🎁 **Belohnungsshop** – Belohnungen mit Bild und Preis; Kinder sehen, was sie sich leisten können.
- 🏅 **Abzeichen** – Bronze, Silber, Gold, Diamant, Rakete und Krone für alle jemals verdienten Sterne.
- ⚙️ **Elternmodus in der Karte** – Kinder, Aufgaben und Belohnungen anlegen, bearbeiten, sortieren, löschen, Fotos hochladen — geschützt durch die Eltern-PIN.
- 🔐 **PIN für gemeinsame Wandtablets** – Kinder sehen alles, können sich aber keine Sterne geben. Eingebautes Tastenfeld, Eltern-Konten ohne PIN, bleibt einige Minuten entsperrt.
- 🎉 **Für Kinder gemacht** – Animationen, Konfetti, 6 Themen, Töne und optional gesprochenes Lob.
- 🎬 **Wochenrückblick** – Statistiken, "Champion bei"-Titel, bester Tag, Abzeichen, Familienduell und Zeitleiste.
- 🔄 **Automatischer Wochenneustart**, ein **Sensor pro Kind**, Dienste und Ereignisse. **100 % lokal.**

## 📦 Installation

### HACS (empfohlen)
1. HACS → ⋮ → **Benutzerdefinierte Repositories** → `https://github.com/crazyhome-labs/kids-stars` als **Integration** hinzufügen.
2. **Kids Stars** suchen, herunterladen und **Home Assistant neu starten**.
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Kids Stars**: Namen der Kinder und eine Eltern-PIN eingeben.

### Manuell
`custom_components/kids_stars` nach `config/custom_components` kopieren und Home Assistant neu starten.

## 🧩 Karte hinzufügen

Die Karte wird automatisch registriert. Eine Ansicht vom Typ **Panel** anlegen, Karte hinzufügen und **Kids Stars** suchen – alles im visuellen Editor:

```yaml
type: custom:kids-stars-card
theme: space
sounds: true
voice: false
```

| Option | Beschreibung |
|---|---|
| `title` | Eigener Titel |
| `theme` | `default`, `space`, `dino`, `princess`, `football`, `ocean` |
| `mode` | `full` (Tafel) oder `recap` (nur Rückblick) |
| `sounds` | Soundeffekte (`true`/`false`) |
| `voice` | Gesprochenes Lob (`true`/`false`) |
| `demo` | Demomodus: erfundene Kinder und Beispielwoche, nichts wird gespeichert |

**Rückblick automatisch öffnen:** `#kids-stars-recap` an die Dashboard-URL anhängen.

## ⚙️ Anpassen

Auf der Karte **⚙️ Eltern** tippen (PIN auf dem Tablet), um Kinder, Aufgaben und Shop zu verwalten. Regeln unter **Einstellungen → Geräte & Dienste → Kids Stars → Konfigurieren**.

> 💡 **Tipp:** dem Tablet ein eigenes Home-Assistant-Konto **ohne Adminrechte** geben und die eigenen Konten als *Eltern-Konten* wählen.

## 🤖 Dienste & Ereignisse

| Service | |
|---|---|
| `kids_stars.apply_task` | `kid`, `task_id`, optional `pin` |
| `kids_stars.adjust_points` | `kid`, `points` (+/-), `reason` |
| `kids_stars.undo` | |
| `kids_stars.unlock` / `kids_stars.lock` | |
| `kids_stars.reset_week` | |

Events: `kids_stars_points_changed` (`kid`, `task`, `points`, `balance`, `by_parent`) · `kids_stars_week_reset` (`scores`).

Beispiel – Handy-Benachrichtigung, wenn Sterne vom Tablet vergeben werden:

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

## 🌍 Übersetzungen

English, Français, Deutsch, Español – weitere Sprachen sind willkommen!

## ☕ Unterstützen

Kids Stars entsteht in meiner Freizeit. Wenn es eurer Familie gefällt, ist ein Kaffee der schönste Dank und unterstützt neue Funktionen. 💛

<a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## 📄 License

MIT
