# ⭐ Kids Stars

**Un tableau d'étoiles ludique pour les enfants, directement dans Home Assistant.**

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Validate](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml/badge.svg)](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml)
[![Downloads](https://img.shields.io/github/downloads/crazyhome-labs/kids-stars/total?label=downloads&color=7c5cff)](https://github.com/crazyhome-labs/kids-stars/releases)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-☕-FFDD00)](https://www.buymeacoffee.com/crazyhomelabs)

Donnez des étoiles pour les tâches, retirez-en pour les bêtises, laissez les enfants les dépenser dans une boutique de récompenses — et chaque semaine, profitez d'un récap façon *Spotify Wrapped*.

![La carte sur une tablette murale (enfants de test)](docs/screenshot.png)

> 💛 **Kids Stars est gratuit et open source.** S'il vous aide à la maison, un café fait vivre le projet : nouvelles fonctions, traductions et corrections.
>
> <a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## ✨ Fonctionnalités

- 👧👦 **Autant d'enfants que vous voulez** – prénom, emoji, **photo** ou photo de la personne Home Assistant, et une couleur chacun.
- 🟢🔴 **Boutons 100 % personnalisables** – bonnes actions qui rapportent, bêtises qui coûtent. Chaque bouton peut être pour **tout le monde ou certains enfants seulement**. 29 tâches prêtes en français, anglais, allemand et espagnol.
- 🎁 **Boutique de récompenses** – récompenses avec image et prix ; l'enfant voit ce qu'il peut s'offrir et combien d'étoiles il lui manque.
- 🏅 **Badges** – bronze, argent, or, diamant, fusée et couronne, débloqués avec toutes les étoiles gagnées depuis le début.
- ⚙️ **Mode parent dans la carte** – ajouter, modifier, réordonner, supprimer enfants, tâches et récompenses, envoyer des photos — protégé par le code parent.
- 🔐 **Code pensé pour les tablettes murales partagées** – les enfants voient tout mais ne peuvent pas se donner d'étoiles. Pavé intégré (pas de clavier Android), les comptes parents n'ont pas de code, reste débloqué quelques minutes.
- 🎉 **Fait pour les enfants** – animations, confettis, 6 thèmes (espace, dinosaures, princesse, foot, océan…), sons et félicitations vocales en option.
- 🎬 **Récap de la semaine** – stats par enfant, titre « champion de », meilleur jour, badges, duel de la famille et frise jour par jour.
- 🔄 **Remise à zéro automatique**, un **capteur par enfant**, services et événements pour vos automatisations. **100 % local.**

## 📦 Installation

### HACS (recommandé)
1. HACS → ⋮ → **Dépôts personnalisés** → ajoutez `https://github.com/crazyhome-labs/kids-stars` en type **Intégration**.
2. Cherchez **Kids Stars**, téléchargez-la, puis **redémarrez Home Assistant**.
3. **Paramètres → Appareils et services → Ajouter une intégration → Kids Stars** : tapez les prénoms des enfants et un code parent.

### Manuelle
Copiez `custom_components/kids_stars` dans `config/custom_components` et redémarrez Home Assistant.

## 🧩 Ajouter la carte

La carte s'installe toute seule. Créez une vue de type **Panneau** (idéal sur tablette), ajoutez une carte et cherchez **Kids Stars** – tout se règle dans l'éditeur visuel :

```yaml
type: custom:kids-stars-card
theme: space
sounds: true
voice: false
```

| Option | Description |
|---|---|
| `title` | Titre personnalisé |
| `theme` | `default`, `space`, `dino`, `princess`, `football`, `ocean` |
| `mode` | `full` (tableau) ou `recap` (récap seul) |
| `sounds` | Effets sonores (`true`/`false`) |
| `voice` | Félicitations vocales (`true`/`false`) |
| `demo` | Mode démo : enfants fictifs et semaine d'exemple, rien n'est enregistré (pour essayer ou faire des captures) |

**Ouvrir le récap automatiquement :** ajoutez `#kids-stars-recap` à l'adresse du tableau de bord (par ex. avec *Load URL* de Fully Kiosk).

## ⚙️ Personnaliser

Touchez **⚙️ Parents** sur la carte (code demandé sur la tablette) pour gérer les enfants, les tâches et la boutique. Les règles (code, étoiles de la semaine, objectif, jour/heure de remise à zéro, durée de déverrouillage, comptes parents) sont dans **Paramètres → Appareils et services → Kids Stars → Configurer**.

> 💡 **Astuce tablette murale :** donnez à la tablette son propre compte Home Assistant **non administrateur** et cochez vos comptes comme *comptes parents*.

## 🤖 Services et événements

| Service | |
|---|---|
| `kids_stars.apply_task` | `kid`, `task_id`, optional `pin` |
| `kids_stars.adjust_points` | `kid`, `points` (+/-), `reason` |
| `kids_stars.undo` | |
| `kids_stars.unlock` / `kids_stars.lock` | |
| `kids_stars.reset_week` | |

Events: `kids_stars_points_changed` (`kid`, `task`, `points`, `balance`, `by_parent`) · `kids_stars_week_reset` (`scores`).

Exemple – notification sur le téléphone quand des étoiles sont données depuis la tablette :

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

## 🌍 Traductions

English, Français, Deutsch, Español – les contributions pour d'autres langues sont les bienvenues !

## ☕ Soutenir

Kids Stars est développé sur mon temps libre. Si votre famille l'apprécie, un café est la meilleure façon de dire merci et de soutenir les prochaines nouveautés. 💛

<a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## 📄 License

MIT
