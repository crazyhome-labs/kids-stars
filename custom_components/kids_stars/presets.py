"""Default task presets, one list per language.

Each entry: (name, points, category, icon, color)
"""

from __future__ import annotations

from .const import CAT_EARN, CAT_LOSE, CAT_SPEND

PRESET_LANGUAGES = ["en", "fr", "de", "es"]

_ICONS = [
    # earn
    ("mdi:silverware-fork-knife", "#ff9800", 1, CAT_EARN),
    ("mdi:bed-king", "#42a5f5", 2, CAT_EARN),
    ("mdi:tshirt-crew", "#ab47bc", 2, CAT_EARN),
    ("mdi:chef-hat", "#ef5350", 2, CAT_EARN),
    ("mdi:delete-variant", "#a1887f", 1, CAT_EARN),
    ("mdi:book-open-page-variant", "#26a69a", 1, CAT_EARN),
    ("mdi:heart", "#ec407a", 1, CAT_EARN),
    ("mdi:alarm-check", "#ffca28", 1, CAT_EARN),
    ("mdi:tooth", "#29b6f6", 1, CAT_EARN),
    ("mdi:broom", "#9ccc65", 2, CAT_EARN),
    ("mdi:bag-personal", "#7986cb", 1, CAT_EARN),
    ("mdi:sleep", "#9575cd", 1, CAT_EARN),
    ("mdi:star-shooting", "#ffd600", 3, CAT_EARN),
    # lose
    ("mdi:ear-hearing-off", "#ef5350", -2, CAT_LOSE),
    ("mdi:emoticon-confused", "#ff7043", -3, CAT_LOSE),
    ("mdi:hand-back-left-off", "#e53935", -3, CAT_LOSE),
    ("mdi:comment-alert", "#ff8a65", -1, CAT_LOSE),
    ("mdi:emoticon-angry", "#f4511e", -2, CAT_LOSE),
    ("mdi:hand-back-right-off", "#ef6c00", -2, CAT_LOSE),
    ("mdi:toy-brick-remove", "#ffa726", -1, CAT_LOSE),
    ("mdi:food-off", "#ff7043", -1, CAT_LOSE),
    ("mdi:bullhorn", "#e57373", -1, CAT_LOSE),
    ("mdi:television-off", "#d32f2f", -3, CAT_LOSE),
    # spend
    ("mdi:controller", "#7c4dff", -5, CAT_SPEND),
    ("mdi:tablet", "#536dfe", -4, CAT_SPEND),
    ("mdi:movie-open-star", "#e040fb", -4, CAT_SPEND),
    ("mdi:dice-multiple", "#00bcd4", -3, CAT_SPEND),
    ("mdi:pizza", "#ff6e40", -6, CAT_SPEND),
    ("mdi:weather-night", "#5c6bc0", -4, CAT_SPEND),
]

_NAMES = {
    "en": [
        "Set the table", "Tidy your room", "Put laundry away", "Help cook",
        "Take out the trash", "Do your homework", "Be kind", "Ready on time",
        "Brush your teeth", "Sweep the floor", "Pack your school bag",
        "Go to bed nicely", "Super helper",
        "Disobey", "Lie", "Fight / hit", "Say a bad word", "Tantrum",
        "Refuse to help", "Leave things lying around", "Play at the table",
        "Shout", "Screen without asking",
        "Video games 30 min", "Tablet / TV 30 min", "Pick the movie",
        "Game with mum or dad", "Pick dinner", "Bedtime 15 min later",
    ],
    "fr": [
        "Mettre la table", "Ranger sa chambre", "Ranger le linge", "Aider à cuisiner",
        "Sortir les poubelles", "Faire ses devoirs", "Être gentil", "Être prêt à l'heure",
        "Se brosser les dents", "Passer le balai", "Préparer son cartable",
        "Se coucher sage", "Super coup de main",
        "Désobéir", "Mentir", "Se disputer / taper", "Dire un gros mot", "Faire une colère",
        "Refuser d'aider", "Ne pas ranger", "Jouer à table",
        "Crier", "Écran sans permission",
        "Console 30 min", "Tablette / TV 30 min", "Choisir le film",
        "Jeu avec papa / maman", "Choisir le repas", "Coucher 15 min plus tard",
    ],
    "de": [
        "Tisch decken", "Zimmer aufräumen", "Wäsche wegräumen", "Beim Kochen helfen",
        "Müll rausbringen", "Hausaufgaben machen", "Lieb sein", "Pünktlich fertig",
        "Zähne putzen", "Boden fegen", "Schulranzen packen",
        "Brav ins Bett", "Super-Helfer",
        "Nicht gehorchen", "Lügen", "Streiten / hauen", "Schimpfwort sagen", "Wutanfall",
        "Hilfe verweigern", "Sachen liegen lassen", "Am Tisch spielen",
        "Schreien", "Bildschirm ohne Erlaubnis",
        "Konsole 30 Min", "Tablet / TV 30 Min", "Film aussuchen",
        "Spiel mit Mama oder Papa", "Abendessen aussuchen", "15 Min später ins Bett",
    ],
    "es": [
        "Poner la mesa", "Ordenar tu cuarto", "Guardar la ropa", "Ayudar a cocinar",
        "Sacar la basura", "Hacer los deberes", "Ser amable", "Listo a tiempo",
        "Lavarse los dientes", "Barrer el suelo", "Preparar la mochila",
        "Acostarse bien", "Súper ayudante",
        "Desobedecer", "Mentir", "Pelear / pegar", "Decir una palabrota", "Rabieta",
        "Negarse a ayudar", "Dejar cosas tiradas", "Jugar en la mesa",
        "Gritar", "Pantalla sin permiso",
        "Videojuegos 30 min", "Tablet / TV 30 min", "Elegir la película",
        "Juego con mamá o papá", "Elegir la cena", "Acostarse 15 min más tarde",
    ],
}


def preset_tasks(language: str) -> list[dict]:
    """Return the default tasks for a language (falls back to English)."""
    names = _NAMES.get(language, _NAMES["en"])
    tasks = []
    for idx, ((icon, color, points, cat), name) in enumerate(zip(_ICONS, names)):
        tasks.append(
            {
                "id": f"t{idx + 1}",
                "name": name,
                "points": abs(points),
                "category": cat,
                "icon": icon,
                "color": color,
            }
        )
    return tasks
