/* Kids Stars card – https://github.com/crazyhome-labs/kids-stars
 * A playful star chart for kids. Data comes from the kids_stars integration
 * through the `kids_stars/subscribe` websocket command; parent edits go
 * through `kids_stars/edit` (parent account or parent PIN required).
 */
const KS_VERSION = "1.11";

const I18N = {
  en: {
    title: "The star race", recap_today: "Recap day! 🎬", recap_in: "Recap in {n} day(s)",
    open_recap: "🎬 Weekly recap", earn: "Earn stars", lose: "Lose stars", spend: "Spend stars",
    touch_me: "👆 Tap me", its_you: "✅ That's you!", champion: "👑 SUPER CHAMPION!",
    reward_now: "🏆 Reward won… for now!", more_for_reward: "💪 {n} more ⭐ for the reward",
    careful: "😬 Careful, it's dropping…", red_zone: "🚨 Red zone!",
    pin_for: "Parent code for: {kid} · {task}", pin_title: "Parent code", wrong_pin: "❌ Wrong code",
    locked_out: "⏳ Too many tries, wait a minute", not_enough: "🚫 {kid} only has {n} ⭐",
    pick_kid: "👆 Pick a kid first", undo: "Undo", undone: "↩️ Cancelled",
    hello: "✨ Earn stars by helping at home!", no_setup: "Kids Stars is not set up yet.",
    recap_title: "🎬 Your week in stars", recap_dates: "{a} – {b} · {n} moments",
    earned: "<b>+{n}</b> stars earned in <b>{c}</b> good deeds", top_task: "Your #1: <b>{t}</b> ×{c}",
    no_task: "No good deed yet", best_day: "Best day: <b>{d}</b> (+{n})", mischief: "<b>{n}</b> slip-up(s) (−{p})",
    spent: "<b>{n}</b> reward(s) · {p} stars spent", reward_won: "🏆 REWARD WON!", reward_missed: "😢 No reward this time",
    title_of: "🏅 Champion of: {t}", title_none: "🌱 Next week will be yours!",
    duel: "⚔️ The family duel", most_helpful: "🦸 Most helpful: <b>{k}</b>", wisest: "😇 Best behaved: <b>{k}</b>",
    tie: "🤝 It's a tie, well done everyone!", family: "🏠 Together: <b>{n}</b> good deeds this week!",
    by_day: "🗓️ Day by day", close: "Close", locked: "🔒", unlocked: "🔓 Unlocked",
  },
  fr: {
    title: "La course aux étoiles", recap_today: "C'est le jour du récap ! 🎬", recap_in: "Récap dans {n} jour(s)",
    open_recap: "🎬 Récap de la semaine", earn: "Gagner des étoiles", lose: "Perdre des étoiles", spend: "Dépenser ses étoiles",
    touch_me: "👆 Touche-moi", its_you: "✅ C'est à toi !", champion: "👑 SUPER CHAMPION !",
    reward_now: "🏆 Récompense gagnée… pour l'instant !", more_for_reward: "💪 Plus que {n} ⭐ pour la récompense",
    careful: "😬 Attention, ça baisse…", red_zone: "🚨 Zone rouge !",
    pin_for: "Code parent pour : {kid} · {task}", pin_title: "Code parent", wrong_pin: "❌ Mauvais code",
    locked_out: "⏳ Trop d'essais, attends une minute", not_enough: "🚫 {kid} n'a que {n} ⭐",
    pick_kid: "👆 Choisis d'abord un enfant", undo: "Annuler", undone: "↩️ Annulé",
    hello: "✨ Gagne des étoiles en aidant à la maison !", no_setup: "Kids Stars n'est pas encore configuré.",
    recap_title: "🎬 Ta semaine en étoiles", recap_dates: "{a} – {b} · {n} moments",
    earned: "<b>+{n}</b> étoiles gagnées en <b>{c}</b> coups de main", top_task: "Ta tâche n°1 : <b>{t}</b> ×{c}",
    no_task: "Pas encore de coup de main", best_day: "Ton meilleur jour : <b>{d}</b> (+{n})", mischief: "<b>{n}</b> bêtise(s) (−{p})",
    spent: "<b>{n}</b> récompense(s) · {p} étoiles dépensées", reward_won: "🏆 RÉCOMPENSE GAGNÉE !", reward_missed: "😢 Pas de récompense cette fois",
    title_of: "🏅 Champion de : {t}", title_none: "🌱 La semaine prochaine sera la bonne !",
    duel: "⚔️ Le duel de la famille", most_helpful: "🦸 Le plus serviable : <b>{k}</b>", wisest: "😇 Le plus sage : <b>{k}</b>",
    tie: "🤝 Égalité, bravo à tous !", family: "🏠 En famille : <b>{n}</b> coups de main cette semaine !",
    by_day: "🗓️ La semaine jour par jour", close: "Fermer", locked: "🔒", unlocked: "🔓 Débloqué",
  },
  de: {
    title: "Das Sternenrennen", recap_today: "Rückblick-Tag! 🎬", recap_in: "Rückblick in {n} Tag(en)",
    open_recap: "🎬 Wochenrückblick", earn: "Sterne verdienen", lose: "Sterne verlieren", spend: "Sterne ausgeben",
    touch_me: "👆 Tipp mich", its_you: "✅ Du bist dran!", champion: "👑 SUPER-CHAMPION!",
    reward_now: "🏆 Belohnung geschafft… vorerst!", more_for_reward: "💪 Noch {n} ⭐ bis zur Belohnung",
    careful: "😬 Achtung, es wird weniger…", red_zone: "🚨 Rote Zone!",
    pin_for: "Eltern-Code für: {kid} · {task}", pin_title: "Eltern-Code", wrong_pin: "❌ Falscher Code",
    locked_out: "⏳ Zu viele Versuche, kurz warten", not_enough: "🚫 {kid} hat nur {n} ⭐",
    pick_kid: "👆 Wähle zuerst ein Kind", undo: "Rückgängig", undone: "↩️ Rückgängig gemacht",
    hello: "✨ Verdiene Sterne, indem du zu Hause hilfst!", no_setup: "Kids Stars ist noch nicht eingerichtet.",
    recap_title: "🎬 Deine Woche in Sternen", recap_dates: "{a} – {b} · {n} Momente",
    earned: "<b>+{n}</b> Sterne mit <b>{c}</b> guten Taten", top_task: "Deine Nr. 1: <b>{t}</b> ×{c}",
    no_task: "Noch keine gute Tat", best_day: "Bester Tag: <b>{d}</b> (+{n})", mischief: "<b>{n}</b> Ausrutscher (−{p})",
    spent: "<b>{n}</b> Belohnung(en) · {p} Sterne ausgegeben", reward_won: "🏆 BELOHNUNG GESCHAFFT!", reward_missed: "😢 Diesmal keine Belohnung",
    title_of: "🏅 Champion bei: {t}", title_none: "🌱 Nächste Woche klappt's!",
    duel: "⚔️ Das Familienduell", most_helpful: "🦸 Am hilfsbereitesten: <b>{k}</b>", wisest: "😇 Am bravsten: <b>{k}</b>",
    tie: "🤝 Unentschieden, super gemacht!", family: "🏠 Zusammen: <b>{n}</b> gute Taten diese Woche!",
    by_day: "🗓️ Tag für Tag", close: "Schließen", locked: "🔒", unlocked: "🔓 Entsperrt",
  },
  es: {
    title: "La carrera de estrellas", recap_today: "¡Día del resumen! 🎬", recap_in: "Resumen en {n} día(s)",
    open_recap: "🎬 Resumen semanal", earn: "Ganar estrellas", lose: "Perder estrellas", spend: "Gastar estrellas",
    touch_me: "👆 Tócame", its_you: "✅ ¡Te toca!", champion: "👑 ¡SÚPER CAMPEÓN!",
    reward_now: "🏆 Premio conseguido… ¡por ahora!", more_for_reward: "💪 Faltan {n} ⭐ para el premio",
    careful: "😬 Cuidado, está bajando…", red_zone: "🚨 ¡Zona roja!",
    pin_for: "Código de padres para: {kid} · {task}", pin_title: "Código de padres", wrong_pin: "❌ Código incorrecto",
    locked_out: "⏳ Demasiados intentos, espera un minuto", not_enough: "🚫 {kid} solo tiene {n} ⭐",
    pick_kid: "👆 Elige primero un niño", undo: "Deshacer", undone: "↩️ Anulado",
    hello: "✨ ¡Gana estrellas ayudando en casa!", no_setup: "Kids Stars aún no está configurado.",
    recap_title: "🎬 Tu semana en estrellas", recap_dates: "{a} – {b} · {n} momentos",
    earned: "<b>+{n}</b> estrellas en <b>{c}</b> buenas acciones", top_task: "Tu nº 1: <b>{t}</b> ×{c}",
    no_task: "Aún no hay buenas acciones", best_day: "Mejor día: <b>{d}</b> (+{n})", mischief: "<b>{n}</b> travesura(s) (−{p})",
    spent: "<b>{n}</b> premio(s) · {p} estrellas gastadas", reward_won: "🏆 ¡PREMIO CONSEGUIDO!", reward_missed: "😢 Esta vez no hay premio",
    title_of: "🏅 Campeón de: {t}", title_none: "🌱 ¡La próxima semana será la tuya!",
    duel: "⚔️ El duelo familiar", most_helpful: "🦸 El más servicial: <b>{k}</b>", wisest: "😇 El que mejor se portó: <b>{k}</b>",
    tie: "🤝 ¡Empate, bravo a todos!", family: "🏠 En familia: <b>{n}</b> buenas acciones esta semana",
    by_day: "🗓️ Día a día", close: "Cerrar", locked: "🔒", unlocked: "🔓 Desbloqueado",
  },
};

const I18N_V2 = {
  en: {
    free_btn: "✏️ Bonus / malus", free_title: "Bonus / malus for {kid}", free_reason: "Reason (shown in the recap)", free_ph: "e.g. Helped grandma", free_give: "Give", free_take: "Take", free_ok: "Validate", free_need: "Write a reason",
    reset_all: "Start fresh (history, recap, stars)", reset_all_confirm: "Tap again: erase history and recap?", all_reset: "Fresh start ✅",
    b_bronze: "Bronze", b_silver: "Silver", b_gold: "Gold", b_diamond: "Diamond", b_rocket: "Rocket", b_crown: "Crown", reset_badges: "Reset badges", badges_reset: "Badges reset ✅", reset_badges_confirm: "Tap again to reset all badges",
    crop_hint: "Drag to move, pinch or slide to zoom: put the face in the circle.", crop_ok: "Use this photo",
    parent: "⚙️ Parents", kids_tab: "👧 Kids", tasks_tab: "🟢🔴 Tasks", shop_tab: "🎁 Shop",
    add: "＋ Add", save: "Save", cancel: "Cancel", del: "Delete", confirm_del: "Sure?",
    name: "Name", avatar: "Avatar", emoji: "Emoji", photo: "Photo", person: "HA person", color: "Colour",
    type: "Type", stars: "Stars", icon: "Icon", for_kids: "For", all_kids: "Everyone", image: "Picture",
    upload: "📷 Choose a picture", uploading: "Uploading…", remove_img: "Remove picture",
    shop: "Rewards shop", need_more: "🔒 {n} more", badge_next: "Next {b} in {n} ⭐", badge_max: "Top badge reached!",
    voice_earn: "Well done {name}! Plus {n} stars", voice_lose: "Oh no {name}, minus {n}", voice_spend: "Enjoy {name}!",
    saved: "✅ Saved", error: "⚠️ Error: {e}", pin_parent: "Parent mode",
    cat_earn: "Earn", cat_lose: "Lose", cat_spend: "Reward",
    ed_title: "Title (optional)", ed_theme: "Theme", ed_mode: "Display", ed_sounds: "Sounds", ed_voice: "Voice congratulations", ed_demo: "Demo mode (fictional kids, nothing saved)", ed_reduce_motion: "Follow the device \"reduce motion\" setting",
    th_default: "Default", th_space: "Space", th_dino: "Dinosaurs", th_princess: "Princess", th_football: "Football", th_ocean: "Ocean",
    mode_full: "Star chart", mode_recap: "Weekly recap only", empty_list: "Nothing here yet.",
  },
  fr: {
    free_btn: "✏️ Bonus / malus", free_title: "Bonus / malus pour {kid}", free_reason: "Motif (visible dans le récap)", free_ph: "ex. A aidé mamie", free_give: "Donner", free_take: "Retirer", free_ok: "Valider", free_need: "Écris un motif",
    reset_all: "Tout recommencer (historique, récap, étoiles)", reset_all_confirm: "Touche encore : effacer historique et récap ?", all_reset: "Tout est remis à zéro ✅",
    b_bronze: "Bronze", b_silver: "Argent", b_gold: "Or", b_diamond: "Diamant", b_rocket: "Fusée", b_crown: "Couronne", reset_badges: "Remettre les badges à zéro", badges_reset: "Badges remis à zéro ✅", reset_badges_confirm: "Touche encore pour tout remettre à zéro",
    crop_hint: "Glisse pour déplacer, pince ou utilise le curseur pour zoomer : mets le visage dans le cercle.", crop_ok: "Utiliser cette photo",
    parent: "⚙️ Parents", kids_tab: "👧 Enfants", tasks_tab: "🟢🔴 Cases", shop_tab: "🎁 Boutique",
    add: "＋ Ajouter", save: "Enregistrer", cancel: "Annuler", del: "Supprimer", confirm_del: "Sûr ?",
    name: "Nom", avatar: "Avatar", emoji: "Emoji", photo: "Photo", person: "Personne HA", color: "Couleur",
    type: "Type", stars: "Étoiles", icon: "Icône", for_kids: "Pour", all_kids: "Tout le monde", image: "Image",
    upload: "📷 Choisir une image", uploading: "Envoi…", remove_img: "Retirer l'image",
    shop: "Boutique de récompenses", need_more: "🔒 encore {n}", badge_next: "Prochain {b} dans {n} ⭐", badge_max: "Badge maximum atteint !",
    voice_earn: "Bravo {name} ! Plus {n} étoiles", voice_lose: "Oh non {name}, moins {n}", voice_spend: "Profite bien {name} !",
    saved: "✅ Enregistré", error: "⚠️ Erreur : {e}", pin_parent: "Mode parent",
    cat_earn: "Gagner", cat_lose: "Perdre", cat_spend: "Récompense",
    ed_title: "Titre (facultatif)", ed_theme: "Thème", ed_mode: "Affichage", ed_sounds: "Sons", ed_voice: "Félicitations vocales", ed_demo: "Mode démo (enfants fictifs, rien n'est enregistré)", ed_reduce_motion: "Respecter le réglage « réduire les animations » de l'appareil",
    th_default: "Par défaut", th_space: "Espace", th_dino: "Dinosaures", th_princess: "Princesse", th_football: "Foot", th_ocean: "Océan",
    mode_full: "Tableau d'étoiles", mode_recap: "Récap de la semaine seul", empty_list: "Rien pour l'instant.",
  },
  de: {
    free_btn: "✏️ Bonus / Malus", free_title: "Bonus / Malus für {kid}", free_reason: "Grund (im Rückblick sichtbar)", free_ph: "z. B. Oma geholfen", free_give: "Geben", free_take: "Abziehen", free_ok: "Bestätigen", free_need: "Gib einen Grund ein",
    reset_all: "Neu starten (Verlauf, Rückblick, Sterne)", reset_all_confirm: "Nochmal tippen: Verlauf und Rückblick löschen?", all_reset: "Alles zurückgesetzt ✅",
    b_bronze: "Bronze", b_silver: "Silber", b_gold: "Gold", b_diamond: "Diamant", b_rocket: "Rakete", b_crown: "Krone", reset_badges: "Abzeichen zurücksetzen", badges_reset: "Abzeichen zurückgesetzt ✅", reset_badges_confirm: "Nochmal tippen zum Zurücksetzen",
    crop_hint: "Ziehen zum Verschieben, Finger oder Regler zum Zoomen: Gesicht in den Kreis.", crop_ok: "Dieses Foto verwenden",
    parent: "⚙️ Eltern", kids_tab: "👧 Kinder", tasks_tab: "🟢🔴 Aufgaben", shop_tab: "🎁 Shop",
    add: "＋ Hinzufügen", save: "Speichern", cancel: "Abbrechen", del: "Löschen", confirm_del: "Sicher?",
    name: "Name", avatar: "Avatar", emoji: "Emoji", photo: "Foto", person: "HA-Person", color: "Farbe",
    type: "Art", stars: "Sterne", icon: "Symbol", for_kids: "Für", all_kids: "Alle", image: "Bild",
    upload: "📷 Bild wählen", uploading: "Wird hochgeladen…", remove_img: "Bild entfernen",
    shop: "Belohnungsshop", need_more: "🔒 noch {n}", badge_next: "Nächstes {b} in {n} ⭐", badge_max: "Höchstes Abzeichen erreicht!",
    voice_earn: "Super {name}! Plus {n} Sterne", voice_lose: "Oh nein {name}, minus {n}", voice_spend: "Viel Spaß {name}!",
    saved: "✅ Gespeichert", error: "⚠️ Fehler: {e}", pin_parent: "Elternmodus",
    cat_earn: "Verdienen", cat_lose: "Verlieren", cat_spend: "Belohnung",
    ed_title: "Titel (optional)", ed_theme: "Thema", ed_mode: "Anzeige", ed_sounds: "Töne", ed_voice: "Gesprochenes Lob", ed_demo: "Demomodus (erfundene Kinder, nichts wird gespeichert)", ed_reduce_motion: "Geräteeinstellung „Bewegung reduzieren“ beachten",
    th_default: "Standard", th_space: "Weltraum", th_dino: "Dinosaurier", th_princess: "Prinzessin", th_football: "Fußball", th_ocean: "Ozean",
    mode_full: "Sternentafel", mode_recap: "Nur Wochenrückblick", empty_list: "Noch nichts da.",
  },
  es: {
    free_btn: "✏️ Bonus / castigo", free_title: "Bonus / castigo para {kid}", free_reason: "Motivo (visible en el resumen)", free_ph: "ej. Ayudó a la abuela", free_give: "Dar", free_take: "Quitar", free_ok: "Validar", free_need: "Escribe un motivo",
    reset_all: "Empezar de cero (historial, resumen, estrellas)", reset_all_confirm: "Toca otra vez: ¿borrar historial y resumen?", all_reset: "Todo reiniciado ✅",
    b_bronze: "Bronce", b_silver: "Plata", b_gold: "Oro", b_diamond: "Diamante", b_rocket: "Cohete", b_crown: "Corona", reset_badges: "Reiniciar insignias", badges_reset: "Insignias reiniciadas ✅", reset_badges_confirm: "Toca otra vez para reiniciar todo",
    crop_hint: "Arrastra para mover, pellizca o usa el control para hacer zoom: pon la cara en el círculo.", crop_ok: "Usar esta foto",
    parent: "⚙️ Padres", kids_tab: "👧 Niños", tasks_tab: "🟢🔴 Tareas", shop_tab: "🎁 Tienda",
    add: "＋ Añadir", save: "Guardar", cancel: "Cancelar", del: "Eliminar", confirm_del: "¿Seguro?",
    name: "Nombre", avatar: "Avatar", emoji: "Emoji", photo: "Foto", person: "Persona HA", color: "Color",
    type: "Tipo", stars: "Estrellas", icon: "Icono", for_kids: "Para", all_kids: "Todos", image: "Imagen",
    upload: "📷 Elegir una imagen", uploading: "Subiendo…", remove_img: "Quitar imagen",
    shop: "Tienda de premios", need_more: "🔒 faltan {n}", badge_next: "Siguiente {b} en {n} ⭐", badge_max: "¡Insignia máxima conseguida!",
    voice_earn: "¡Bravo {name}! Más {n} estrellas", voice_lose: "Oh no {name}, menos {n}", voice_spend: "¡Disfruta {name}!",
    saved: "✅ Guardado", error: "⚠️ Error: {e}", pin_parent: "Modo padres",
    cat_earn: "Ganar", cat_lose: "Perder", cat_spend: "Premio",
    ed_title: "Título (opcional)", ed_theme: "Tema", ed_mode: "Vista", ed_sounds: "Sonidos", ed_voice: "Felicitaciones por voz", ed_demo: "Modo demo (niños ficticios, no se guarda nada)", ed_reduce_motion: "Respetar el ajuste «reducir movimiento» del dispositivo",
    th_default: "Por defecto", th_space: "Espacio", th_dino: "Dinosaurios", th_princess: "Princesa", th_football: "Fútbol", th_ocean: "Océano",
    mode_full: "Tabla de estrellas", mode_recap: "Solo resumen semanal", empty_list: "Aún no hay nada.",
  },
};
for (const l of Object.keys(I18N_V2)) Object.assign(I18N[l], I18N_V2[l]);

const THEMES = {
  default: { deco: "", bg: "none", head: "var(--ha-card-background,var(--card-background-color))" },
  space: { deco: "🚀 🪐 ⭐ 🌙 ☄️", bg: "radial-gradient(circle at 20% 10%,#2a1b5c 0%,#0b0b26 60%,#05050f 100%)", head: "rgba(255,255,255,.07)" },
  dino: { deco: "🦖 🌋 🌿 🦕 🥚", bg: "linear-gradient(160deg,#1b3a1a 0%,#2e5a1f 45%,#5b3a1a 100%)", head: "rgba(0,0,0,.25)" },
  princess: { deco: "👑 🦄 🌸 ✨ 🏰", bg: "linear-gradient(160deg,#5a1e5c 0%,#a33a8f 50%,#f48fb1 100%)", head: "rgba(255,255,255,.12)" },
  football: { deco: "⚽ 🏆 🥅 🎽 📣", bg: "repeating-linear-gradient(90deg,#1e6b2f 0 60px,#237a36 60px 120px)", head: "rgba(0,0,0,.28)" },
  ocean: { deco: "🐠 🐳 🌊 🐙 🐚", bg: "linear-gradient(180deg,#00334d 0%,#006080 50%,#0a8fa3 100%)", head: "rgba(255,255,255,.08)" },
};

const EMOJI_PICK = [
  "🦁","🐯","🐻","🐼","🐨","🐵","🦊","🐶","🐱","🐰","🐸","🐷","🐮","🐔","🐧","🦄",
  "🐲","🦖","🦕","🐙","🦈","🐬","🐳","🐢","🦋","🐝","🐞","🦉","🦅","🐺","🦒","🐘",
  "🚀","🛸","🚗","🏎️","🚒","🚂","✈️","🚁","⚽","🏀","🏓","🎾","🏈","🛹","🎮","🎸",
  "👑","🦸","🧙","🧚","🤖","👽","🥷","🧜","🌟","🌈","🔥","💎","🍕","🍦","🍩","🎂",
];

const BADGE_EMOJI = { bronze: "🥉", silver: "🥈", gold: "🥇", diamond: "💎", rocket: "🚀", crown: "👑" };


// ------------------------------------------------------------ demo mode
function ksDemoData(lang) {
  const fr = lang === "fr";
  const T = (en, f) => (fr ? f : en);
  const tasks = [
    ["t1", T("Set the table", "Mettre la table"), 1, "earn", "mdi:silverware-fork-knife", "#ff9800"],
    ["t2", T("Tidy your room", "Ranger sa chambre"), 2, "earn", "mdi:bed-king", "#42a5f5"],
    ["t3", T("Do your homework", "Faire ses devoirs"), 1, "earn", "mdi:book-open-page-variant", "#26a69a"],
    ["t4", T("Brush your teeth", "Se brosser les dents"), 1, "earn", "mdi:tooth", "#29b6f6"],
    ["t5", T("Be kind", "Être gentil"), 1, "earn", "mdi:heart", "#ec407a"],
    ["t6", T("Help cook", "Aider à cuisiner"), 2, "earn", "mdi:chef-hat", "#ef5350"],
    ["t7", T("Super helper", "Super coup de main"), 3, "earn", "mdi:star-shooting", "#ffd600"],
    ["t8", T("Disobey", "Désobéir"), 2, "lose", "mdi:ear-hearing-off", "#ef5350"],
    ["t9", T("Fight", "Se disputer"), 3, "lose", "mdi:hand-back-left-off", "#e53935"],
    ["t10", T("Shout", "Crier"), 1, "lose", "mdi:bullhorn", "#e57373"],
    ["t11", T("Video games 30 min", "Console 30 min"), 5, "spend", "mdi:controller", "#7c4dff"],
    ["t12", T("Pick the movie", "Choisir le film"), 4, "spend", "mdi:movie-open-star", "#e040fb"],
    ["t13", T("Pick dinner", "Choisir le repas"), 6, "spend", "mdi:pizza", "#ff6e40"],
  ].map(([id, name, points, category, icon, color]) => ({ id, name, points, category, icon, color, kids: [] }));
  const kids = [
    { id: "k1", name: "Emma", avatar: "🦄", color: "#e040fb" },
    { id: "k2", name: "Leo", avatar: "🦖", color: "#00c2a8" },
    { id: "k3", name: "Mia", avatar: "🚀", color: "#2f8cff" },
  ];
  // Sample week spread over the last 7 days, so the demo always looks lived-in.
  const now = new Date();
  const plan = [["k1", "t1", 6], ["k2", "t2", 6], ["k3", "t4", 6], ["k1", "t3", 5], ["k2", "t9", 5], ["k3", "t6", 5],
    ["k1", "t7", 4], ["k2", "t5", 4], ["k1", "t11", 3], ["k3", "t2", 3], ["k2", "t3", 2], ["k3", "t10", 2],
    ["k3", "t9", 2], ["k1", "t2", 1], ["k2", "t12", 1], ["k2", "t8", 1], ["k3", "t7", 0], ["k1", "t5", 0], ["k1", "t6", 0]];
  const points = { k1: 14, k2: 16, k3: 12 };
  const history = [];
  for (const [kid, tid, ago] of plan) {
    const t = tasks.find((x) => x.id === tid);
    const d = new Date(now); d.setDate(now.getDate() - ago); d.setHours(Math.min(now.getHours(), 18) - (history.length % 3), 0, 0, 0);
    const delta = t.category === "earn" ? t.points : -t.points;
    points[kid] = Math.max(0, points[kid] + delta);
    history.push({ id: `h${history.length}`, kid, task: tid, name: t.name, icon: t.icon, cat: t.category, points: delta, balance: points[kid], ts: d.toISOString() });
  }
  const monday = new Date(now); monday.setDate(now.getDate() - 6);
  return {
    kids, tasks, points, history, last_week: null, week_start: monday.toISOString().slice(0, 10),
    lifetime: { k1: 64, k2: 27, k3: 112 },
    badges: [{ stars: 10, id: "bronze" }, { stars: 50, id: "silver" }, { stars: 100, id: "gold" }, { stars: 250, id: "diamond" }, { stars: 500, id: "rocket" }, { stars: 1000, id: "crown" }],
    settings: { weekly_points: 20, reward_goal: 15, reset_weekday: 0, has_pin: false, parent_users: [], unlocked_seconds: 0 },
  };
}

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeColor = (c) => (/^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "#2f8cff");
const safeUrl = (u) => (/^\/kids_stars_media\/[0-9a-f]{32}\.(jpg|png|webp)$/.test(u || "") || /^\/api\/image\/serve\//.test(u || "") || /^https:\/\//.test(u || "") ? u : "");

class KidsStarsCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._data = null;
    this._sel = null;
    this._pad = null;      // { label, run(pin) -> Promise<response>, pin, msg, shake }
    this._recap = false;
    this._toast = null;
    this._editor = null;   // { tab, form, confirm }
    this._lastHistLen = null;
    try { this._sel = localStorage.getItem("kids-stars-sel"); } catch (e) { /* ignore */ }
  }

  static getStubConfig() { return { theme: "default", sounds: true }; }
  static getConfigElement() { return document.createElement("kids-stars-card-editor"); }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  setConfig(config) {
    this._config = { mode: "full", theme: "default", sounds: true, voice: false, ...config };
    this._skeleton();
    if (this._config.demo) this._subscribe();
    this._renderAll();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first || !this._unsub) this._subscribe();
  }

  connectedCallback() {
    if (this._hass && !this._unsub) this._subscribe();
    this._onHash = () => { if (location.hash === "#kids-stars-recap") { this._recap = true; this._renderOverlay(); } };
    window.addEventListener("hashchange", this._onHash);
    this._onHash();
  }

  disconnectedCallback() {
    window.removeEventListener("hashchange", this._onHash);
    if (this._unsub) { this._unsub.then((u) => u && u()).catch(() => {}); this._unsub = null; }
  }

  _subscribe() {
    if (this._config?.demo) {
      if (!this._data) { this._data = ksDemoData(this._lang); this._sel = "k1"; this._lastHistLen = this._data.history.length; this._renderAll(); }
      return;
    }
    if (!this._hass || this._unsub) return;
    this._unsub = this._hass.connection
      .subscribeMessage((data) => this._onData(data), { type: "kids_stars/subscribe" })
      .catch((err) => { this._error = err; this._unsub = null; this._renderMain(); });
  }

  _onData(data) {
    const len = data.history.length;
    if (this._lastHistLen !== null && len > this._lastHistLen) {
      const last = data.history[len - 1];
      this._popKid = last.kid;
      if (last.points > 0) this._confettiKid = last.kid;
    }
    this._lastHistLen = len;
    this._data = data;
    if (!this._sel || !data.kids.find((k) => k.id === this._sel)) this._sel = data.kids[0]?.id || null;
    this._renderMain();
    if (this._recap) this._renderOverlay();
    if (this._editor && !this._editor.form) this._renderEditor();
  }

  // ------------------------------------------------------------- helpers
  get _lang() {
    const l = (this._hass?.locale?.language || this._hass?.language || "en").split("-")[0];
    return I18N[l] ? l : "en";
  }
  _t(key, vars = {}) {
    const s = I18N[this._lang][key] ?? I18N.en[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
  }
  _kid(id) { return this._data?.kids.find((k) => k.id === id); }
  _pts(id) { return parseInt(this._data?.points[id] ?? 0, 10) || 0; }
  _theme() { return THEMES[this._config.theme] || THEMES.default; }

  _avatar(k, cls = "") {
    let src = safeUrl(k.photo);
    if (!src && k.person) src = safeUrl(this._hass?.states?.[k.person]?.attributes?.entity_picture || "");
    if (src) return `<img class="avimg ${cls}" src="${esc(src)}" alt="">`;
    return esc(k.avatar || "⭐");
  }

  _badge(kidId) {
    const total = parseInt(this._data?.lifetime?.[kidId] ?? 0, 10) || 0;
    const list = this._data?.badges || [];
    let cur = null; let next = null;
    for (const b of list) { if (total >= b.stars) cur = b; else { next = b; break; } }
    return { total, cur, next };
  }

  _demoService(service, data) {
    const d = this._data;
    if (service === "apply_task") {
      const t = d.tasks.find((x) => x.id === data.task_id);
      const before = d.points[data.kid] || 0;
      if (t.category === "spend" && before < t.points) return { success: false, error: "not_enough", balance: before };
      const after = Math.max(0, before + (t.category === "earn" ? t.points : -t.points));
      const applied = after - before;
      d.points[data.kid] = after;
      if (applied > 0) d.lifetime[data.kid] = (d.lifetime[data.kid] || 0) + applied;
      d.history.push({ id: `h${Date.now()}`, kid: data.kid, task: t.id, name: t.name, icon: t.icon, cat: t.category, points: applied, balance: after, ts: new Date().toISOString() });
      setTimeout(() => this._onData({ ...d }), 0);
      return { success: true, points: applied, balance: after };
    }
    if (service === "adjust_points") {
      const before = d.points[data.kid] || 0;
      const after = Math.max(0, before + data.points);
      d.points[data.kid] = after;
      d.history.push({ id: `h${Date.now()}`, kid: data.kid, task: null, name: data.reason, icon: null, cat: data.points >= 0 ? "earn" : "lose", points: after - before, balance: after, ts: new Date().toISOString() });
      setTimeout(() => this._onData({ ...d }), 0);
      return { success: true, points: after - before, balance: after };
    }
    if (service === "undo") {
      const e = d.history.pop();
      if (e) d.points[e.kid] = Math.max(0, d.points[e.kid] - e.points);
      this._lastHistLen = d.history.length;
      setTimeout(() => this._onData({ ...d }), 0);
      return { success: !!e };
    }
    return { success: true };
  }

  async _service(service, data) {
    if (this._config?.demo) return this._demoService(service, data);
    const res = await this._hass.connection.sendMessagePromise({
      type: "call_service", domain: "kids_stars", service, service_data: data, return_response: true,
    });
    return res?.response || { success: false, error: "no_response" };
  }

  _edit(msg) {
    if (this._config?.demo) return Promise.resolve(msg.action === "unlock" ? { success: true } : { success: false, error: "demo" });
    return this._hass.connection.sendMessagePromise({ type: "kids_stars/edit", ...msg });
  }

  /** Run an action; if the server says "locked", show the PIN pad and retry with the PIN. */
  async _guarded(label, run, onSuccess) {
    let r;
    try { r = await run(undefined); } catch (e) { this._showToast(this._t("error", { e: e.message || e.code || e })); return; }
    if (r.success) { onSuccess && onSuccess(r); return; }
    if (r.error === "locked") {
      this._pad = { label, pin: "", msg: "", run: async (pin) => {
        const rr = await run(pin);
        if (rr.success) { this._pad = null; this._renderOverlay(); onSuccess && onSuccess(rr); }
        else if (rr.error === "wrong_pin" || rr.error === "locked_out") { Object.assign(this._pad, { pin: "", msg: this._t(rr.error), shake: true }); this._renderOverlay(); }
        else { this._pad = null; this._renderOverlay(); this._failure(rr); }
      } };
      this._renderOverlay();
      return;
    }
    this._failure(r);
  }

  _failure(r) {
    if (r.error === "not_enough") return; // handled by caller toast
    if (r.error === "locked_out") this._showToast(this._t("locked_out"));
    else this._showToast(this._t("error", { e: r.error }));
  }

  _showToast(text, undo = false) {
    this._toast = { text, undo };
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { this._toast = null; this._renderBanner(); }, 4500);
    this._renderBanner();
  }

  // --------------------------------------------------------- sound & voice
  _sound(kind) {
    if (!this._config.sounds) return;
    try {
      this._ac = this._ac || new (window.AudioContext || window.webkitAudioContext)();
      const ac = this._ac; ac.resume && ac.resume();
      const seq = { earn: [[523, 0], [659, 0.09], [784, 0.18], [1047, 0.27]], lose: [[330, 0], [247, 0.15]], spend: [[988, 0], [1319, 0.08]] }[kind] || [];
      const type = kind === "lose" ? "sawtooth" : kind === "spend" ? "square" : "triangle";
      for (const [f, t] of seq) {
        const o = ac.createOscillator(); const g = ac.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, ac.currentTime + t);
        g.gain.exponentialRampToValueAtTime(kind === "lose" ? 0.08 : 0.15, ac.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + 0.25);
        o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.3);
      }
    } catch (e) { /* audio not available */ }
  }

  _say(text) {
    if (!this._config.voice || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = this._hass?.locale?.language || this._lang;
      u.rate = 1.05; u.pitch = 1.2;
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  // ------------------------------------------------------------- actions
  _runTask(taskId) {
    const kid = this._kid(this._sel);
    const task = this._data.tasks.find((t) => t.id === taskId);
    if (!kid || !task) { this._showToast(this._t("pick_kid")); return; }
    this._guarded(
      `${kid.avatar || ""} ${kid.name} · ${task.name}`,
      async (pin) => {
        const r = await this._service("apply_task", { kid: kid.id, task_id: taskId, ...(pin ? { pin } : {}) });
        if (r.error === "not_enough") this._showToast(this._t("not_enough", { kid: kid.name, n: r.balance }));
        return r;
      },
      (r) => {
        const kind = task.category === "spend" ? "spend" : r.points > 0 ? "earn" : "lose";
        this._sound(kind);
        this._say(this._t(`voice_${kind}`, { name: kid.name, n: Math.abs(r.points) }));
        const emoji = kind === "earn" ? "🎉" : kind === "spend" ? "🎁" : "😕";
        this._showToast(`${emoji} ${kid.name} · ${task.name} ${r.points > 0 ? "+" : ""}${r.points}`, true);
      },
    );
  }

  _runUndo() {
    this._guarded(this._t("undo"), (pin) => this._service("undo", pin ? { pin } : {}), () => this._showToast(this._t("undone")));
  }

  _openEditor() {
    this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: "unlock", ...(pin ? { pin } : {}) }), () => {
      this._editor = { tab: "kids", form: null, confirm: null };
      this._renderEditor();
    });
  }

  _padKey(k) {
    const p = this._pad;
    if (!p) return;
    if (k === "x") { this._pad = null; this._renderOverlay(); return; }
    if (k === "del") { p.pin = p.pin.slice(0, -1); p.shake = false; this._renderOverlay(); return; }
    if (k === "ok") { if (p.pin.length >= 4) p.run(p.pin); return; }
    if (p.pin.length < 8) { p.pin += k; p.msg = ""; p.shake = false; this._renderOverlay(); }
  }

  // -------------------------------------------------------------- layout
  _skeleton() {
    if (this._built) return;
    this._built = true;
    this.shadowRoot.innerHTML = `<style>${CSS}${CSS_V2}</style><div id="root"><ha-card class="bare"><div id="main"></div></ha-card><div id="editor"></div><div id="overlay"></div></div>`;
    this._$root = this.shadowRoot.getElementById("root");
    this._$main = this.shadowRoot.getElementById("main");
    this._$editor = this.shadowRoot.getElementById("editor");
    this._$overlay = this.shadowRoot.getElementById("overlay");
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    this.shadowRoot.addEventListener("input", (ev) => this._onInput(ev));
    this.shadowRoot.addEventListener("change", (ev) => this._onInput(ev));
  }

  _renderAll() {
    // Animations always play unless the card option asks to follow the OS "reduce motion" setting.
    if (this._$root) {
      this._$root.className = this._config.reduce_motion ? "rm" : "";
      this._$root.lang = this._hass?.locale?.language || this._lang;
    }
    this._renderMain(); this._renderOverlay(); this._renderEditor();
  }

  // -------------------------------------------------------------- render
  _rank(p) {
    const s = this._data.settings;
    if (p >= s.weekly_points && s.weekly_points > 0) return this._t("champion");
    if (p >= s.reward_goal) return this._t("reward_now");
    if (p >= s.reward_goal - 5) return this._t("more_for_reward", { n: s.reward_goal - p });
    if (p >= Math.ceil(s.reward_goal / 3)) return this._t("careful");
    return this._t("red_zone");
  }

  _stars(p) {
    const base = this._data.settings.weekly_points || 20;
    const total = Math.min(Math.max(base, p), 40);
    let h = "";
    for (let i = 0; i < total; i++) {
      const on = i < p;
      h += `<span class="st ${on ? "on" : ""}" style="animation-delay:${(i * 0.12).toFixed(2)}s">${on ? (i >= base ? "🌟" : "⭐") : "☆"}</span>`;
      if (i % 10 === 9) h += "<br>";
    }
    return h;
  }

  _kidTile(k) {
    const p = this._pts(k.id);
    const sel = k.id === this._sel;
    const c = safeColor(k.color);
    const b = this._badge(k.id);
    const pop = this._popKid === k.id ? "pop" : "";
    return `<button class="kid ${sel ? "sel" : ""} ${pop}" data-kid="${esc(k.id)}" style="--c:${c}">
      <div class="tag">${sel ? this._t("its_you") : this._t("touch_me")}</div>
      ${b.cur ? `<div class="bdg"><span class="bi">${BADGE_EMOJI[b.cur.id] || "🏅"}</span><span class="bl">${esc(this._t(`b_${b.cur.id}`))}<br>${b.total} ⭐</span></div>` : ""}
      <div class="av">${this._avatar(k)}</div>
      <div class="kn">${esc(k.name)}</div>
      <div class="sc">${p} <small>⭐</small></div>
      <div class="stars">${this._stars(p)}</div>
      <div class="rk">${this._rank(p)}</div>
      ${this._confettiKid === k.id ? `<div class="confetti">${Array.from({ length: 22 }, (_, i) =>
        `<i style="--x:${Math.round(Math.cos(i) * 160)}px;--y:${Math.round(-60 - Math.random() * 140)}px;--r:${Math.round(Math.random() * 720)}deg;background:hsl(${i * 33},90%,60%)"></i>`).join("")}</div>` : ""}
    </button>`;
  }

  _taskBtn(t, i) {
    const c = safeColor(t.color);
    const sign = t.category === "earn" ? "+" : "−";
    return `<button class="task" data-task="${esc(t.id)}" style="--c:${c};--d:${((i * 0.37) % 4).toFixed(2)}s">
      <ha-icon icon="${esc(t.icon || "mdi:star")}"></ha-icon>
      <span class="tn">${esc(t.name)}</span>
      <span class="tp">${sign}${esc(t.points)}</span>
    </button>`;
  }

  _shopItem(t, i) {
    const c = safeColor(t.color);
    const p = this._pts(this._sel);
    const missing = Math.max(0, t.points - p);
    const img = safeUrl(t.image);
    return `<button class="task shopi ${missing ? "poor" : ""}" data-task="${esc(t.id)}" style="--c:${c};--d:${((i * 0.37) % 4).toFixed(2)}s">
      ${img ? `<img class="sthumb" src="${esc(img)}" alt="">` : `<ha-icon icon="${esc(t.icon || "mdi:gift")}"></ha-icon>`}
      <span class="tn">${esc(t.name)}${missing ? `<small class="need">${this._t("need_more", { n: missing })}</small>` : ""}</span>
      <span class="tp">−${esc(t.points)}</span>
    </button>`;
  }

  _header() {
    const s = this._data.settings;
    const today = new Date().getDay();
    const n = (s.reset_weekday % 7 - today + 7) % 7;
    const lock = s.has_pin && s.unlocked_seconds > 0 ? `<button class="lockb" data-act="lock">${this._t("unlocked")}</button>` : "";
    const deco = this._theme().deco;
    return `<div class="head">
      ${deco ? `<div class="deco">${deco.split(" ").map((d, i) => `<span style="--i:${i}">${d}</span>`).join("")}</div>` : ""}
      <div class="ht">🏆 ${esc(this._config.title || this._t("title"))} 🏆</div>
      <div class="hs">${n === 0 ? this._t("recap_today") : this._t("recap_in", { n })}</div>
      <div class="hb"><button class="recapb" data-act="recap">${this._t("open_recap")}</button>
        <button class="parb" data-act="free">${this._t("free_btn")}</button>
        <button class="parb" data-act="parent">${this._t("parent")}</button>${lock}</div>
    </div>`;
  }

  _bannerHtml() {
    return this._toast
      ? `<div class="banner pop">${esc(this._toast.text)}${this._toast.undo ? ` <button class="undo" data-act="undo">↩️ ${this._t("undo")}</button>` : ""}</div>`
      : `<div class="banner">${this._t("hello")}</div>`;
  }

  _renderBanner() {
    const el = this.shadowRoot?.getElementById("banner");
    if (el) el.innerHTML = this._bannerHtml();
  }

  _renderMain() {
    if (!this._$main || !this._config) return;
    if (!this._data) {
      this._$main.innerHTML = `<div class="empty">${this._error ? esc(this._t("no_setup")) : "⭐…"}</div>`;
      return;
    }
    if (this._config.mode === "recap") { this._$main.innerHTML = this._recapHtml(true); return; }
    const vis = this._data.tasks.filter((t) => !t.kids?.length || t.kids.includes(this._sel));
    const earn = vis.filter((t) => t.category === "earn");
    const lose = vis.filter((t) => t.category === "lose");
    const spend = vis.filter((t) => t.category === "spend");
    const th = this._theme();
    // The rewards shop goes under the shorter column (usually "earn") to keep both sides balanced.
    const shopHtml = spend.length ? `<div class="ch spend">🎁 ${this._t("shop")}</div><div class="shop">${spend.map((t, i) => this._shopItem(t, i)).join("")}</div>` : "";
    const shopLeft = earn.length <= lose.length;
    this._$main.innerHTML = `<div class="wrap ${th.bg !== "none" ? "themed" : ""}" style="--ks-bg:${th.bg};--ks-head:${th.head}">
      <div class="col left"><div class="ch earn">🟢 ${this._t("earn")}</div><div class="grid">${earn.map((t, i) => this._taskBtn(t, i)).join("")}</div>${shopLeft ? shopHtml : ""}</div>
      <div class="col mid">${this._header()}<div class="kids n${Math.min(this._data.kids.length, 4)}">${this._data.kids.map((k) => this._kidTile(k)).join("")}</div><div id="banner">${this._bannerHtml()}</div></div>
      <div class="col right"><div class="ch lose">🔴 ${this._t("lose")}</div><div class="grid">${lose.map((t, i) => this._taskBtn(t, i)).join("")}</div>${shopLeft ? "" : shopHtml}</div>
    </div>`;
    this._popKid = null;
    this._confettiKid = null;
  }

  _renderOverlay() {
    if (!this._$overlay) return;
    let h = "";
    if (this._recap && this._data && this._config.mode !== "recap") h += this._recapHtml(false);
    if (this._free) h += this._freeHtml();
    if (this._pad) h += this._padHtml();
    this._$overlay.innerHTML = h;
  }

  _freeHtml() {
    const f = this._free;
    const kid = this._kid(this._sel) || {};
    const nums = [1, 2, 3, 5, 10].map((n) => `<button class="seg ${f.n === n ? "on" : ""}" data-freen="${n}">${n}</button>`).join("");
    return `<div class="ov freeov"><div class="pad free">
      <button class="px" data-act="free-close">✖</button>
      <div class="pt">${esc(this._t("free_title", { kid: `${kid.avatar && !kid.photo ? kid.avatar + " " : ""}${kid.name || ""}` }))}</div>
      <div class="segs fsign"><button class="seg give ${f.sign > 0 ? "on" : ""}" data-freesign="1">➕ ${this._t("free_give")}</button>
        <button class="seg take ${f.sign < 0 ? "on" : ""}" data-freesign="-1">➖ ${this._t("free_take")}</button></div>
      <div class="segs fnum">${nums}</div>
      <div class="fbig ${f.sign > 0 ? "plus" : "minus"}">${f.sign > 0 ? "+" : "−"}${f.n} ⭐</div>
      <div class="ef"><span>${this._t("free_reason")}</span><input class="freer" maxlength="60" placeholder="${esc(this._t("free_ph"))}" value="${esc(f.reason)}"></div>
      <div class="pm">${esc(f.msg || "")}</div>
      <div class="fbtn"><button class="primary" data-act="free-ok">${this._t("free_ok")}</button></div>
    </div></div>`;
  }

  _freeSubmit() {
    const f = this._free;
    const kid = this._kid(this._sel);
    const input = this._$overlay.querySelector(".freer");
    if (input) f.reason = input.value.trim();
    if (!kid) { this._showToast(this._t("pick_kid")); return; }
    if (!f.reason) { f.msg = this._t("free_need"); this._renderOverlay(); return; }
    const points = f.sign * f.n;
    this._guarded(`${kid.name} · ${f.reason} ${points > 0 ? "+" : ""}${points}`,
      (pin) => this._service("adjust_points", { kid: kid.id, points, reason: f.reason, ...(pin ? { pin } : {}) }),
      (r) => {
        this._free = null; this._renderOverlay();
        const kind = r.points > 0 ? "earn" : "lose";
        this._sound(kind);
        this._say(this._t(`voice_${kind}`, { name: kid.name, n: Math.abs(r.points) }));
        this._showToast(`${kind === "earn" ? "🎉" : "😕"} ${kid.name} · ${f.reason} ${r.points > 0 ? "+" : ""}${r.points}`, true);
      });
  }

  _padHtml() {
    const p = this._pad;
    const dots = Array.from({ length: Math.max(4, p.pin.length) }, (_, i) => (i < p.pin.length ? "●" : "○")).join(" ");
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"];
    const label = { del: "⌫", ok: "✔" };
    return `<div class="ov padov"><div class="pad ${p.shake ? "shake" : ""}">
      <button class="px" data-key="x">✖</button>
      <div class="pt">🔒 ${this._t("pin_title")}</div>
      <div class="pl">${esc(p.label)}</div>
      <div class="dots">${dots}</div>
      <div class="pm">${esc(p.msg || "")}</div>
      <div class="keys">${keys.map((k) => `<button class="key k-${k}" data-key="${k}">${label[k] || k}</button>`).join("")}</div>
    </div></div>`;
  }

  // ---------------------------------------------------------------- recap
  _recapSource() {
    const d = this._data;
    const recapDay = d.settings.reset_weekday % 7;
    const live = new Date().getDay() === recapDay || !d.last_week;
    if (live) return { live, kids: d.kids, scores: d.points, history: d.history, start: d.week_start, end: null, goal: d.settings.reward_goal };
    const w = d.last_week;
    return { live, kids: w.kids, scores: w.scores, history: w.history, start: w.start, end: w.end, goal: w.reward_goal ?? d.settings.reward_goal };
  }

  _recapHtml(inline = false) {
    const src = this._recapSource();
    const lang = this._hass?.locale?.language || this._lang;
    const fmt = (iso) => (iso ? new Date(iso + (iso.length === 10 ? "T12:00:00" : "")).toLocaleDateString(lang, { day: "numeric", month: "long" }) : "");
    const dayName = (i) => new Date(2024, 0, 7 + i).toLocaleDateString(lang, { weekday: "long" }); // 2024-01-07 is a Sunday
    const dayShort = (i) => new Date(2024, 0, 7 + i).toLocaleDateString(lang, { weekday: "short" });
    const H = src.history;
    const end = src.end ? fmt(src.end) : new Date().toLocaleDateString(lang, { day: "numeric", month: "long" });

    const kidCard = (k, idx) => {
      const mine = H.filter((e) => e.kid === k.id);
      const gain = mine.filter((e) => e.points > 0);
      const bad = mine.filter((e) => e.points < 0 && e.cat !== "spend");
      const buy = mine.filter((e) => e.cat === "spend");
      const sum = (a) => a.reduce((s, e) => s + Math.abs(e.points), 0);
      const cnt = {}; gain.forEach((e) => { cnt[e.name] = (cnt[e.name] || 0) + 1; });
      const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
      const days = {}; gain.forEach((e) => { const dd = new Date(e.ts).getDay(); days[dd] = (days[dd] || 0) + e.points; });
      const best = Object.entries(days).sort((a, b) => b[1] - a[1])[0];
      const p = parseInt(src.scores[k.id] ?? 0, 10) || 0;
      const ok = p >= src.goal;
      const row = (ic, html, d) => `<div class="row" style="animation-delay:${d}s"><span>${ic}</span><span>${html}</span></div>`;
      const c = safeColor(k.color);
      return `<div class="rc kidr" style="--c:${c};animation-delay:${idx * 0.2}s">
        <div class="rav">${this._avatar(k, "big")}</div><div class="rkn">${esc(k.name)}</div>
        <div class="rsc">${p} ⭐</div>
        <div class="rti">${top ? this._t("title_of", { t: esc(top[0]) }) : this._t("title_none")}</div>
        ${row("🟢", this._t("earned", { n: sum(gain), c: gain.length }), 0.3)}
        ${row("🏅", top ? this._t("top_task", { t: esc(top[0]), c: top[1] }) : this._t("no_task"), 0.6)}
        ${row("📅", best ? this._t("best_day", { d: dayName(+best[0]), n: best[1] }) : "—", 0.9)}
        ${row("🔴", this._t("mischief", { n: bad.length, p: sum(bad) }), 1.2)}
        ${row("🎁", this._t("spent", { n: buy.length, p: sum(buy) }), 1.5)}
        ${(() => { const bd = this._badge(k.id); return row(bd.cur ? BADGE_EMOJI[bd.cur.id] : "🏅", bd.next ? this._t("badge_next", { b: BADGE_EMOJI[bd.next.id], n: bd.next.stars - bd.total }) : this._t("badge_max"), 1.65); })()}
        <div class="rw ${ok ? "yes" : "no"}">${ok ? this._t("reward_won") : this._t("reward_missed")}</div>
      </div>`;
    };

    const gains = src.kids.map((k) => ({ k, g: H.filter((e) => e.kid === k.id && e.points > 0).reduce((s, e) => s + e.points, 0), b: H.filter((e) => e.kid === k.id && e.points < 0 && e.cat !== "spend").length }));
    const mx = Math.max(1, ...gains.map((x) => x.g));
    let duel = "";
    if (src.kids.length > 1) {
      const sortedG = [...gains].sort((a, b) => b.g - a.g);
      const sortedB = [...gains].sort((a, b) => a.b - b.b);
      duel = `<div class="rc duel"><div class="rh">${this._t("duel")}</div>
        ${gains.map((x) => `<div class="bar"><span>${esc(x.k.avatar || "")} ${esc(x.k.name)}</span><div class="tr"><div class="fl" style="width:${Math.round((x.g / mx) * 100)}%;background:${safeColor(x.k.color)}"></div></div><b>+${x.g}</b></div>`).join("")}
        <div class="fact">${sortedG[0].g === sortedG[1].g ? this._t("tie") : this._t("most_helpful", { k: esc(sortedG[0].k.name) })}</div>
        <div class="fact">${sortedB[0].b === sortedB[1].b ? this._t("tie") : this._t("wisest", { k: esc(sortedB[0].k.name) })}</div>
        <div class="fact">${this._t("family", { n: H.filter((e) => e.points > 0).length })}</div></div>`;
    }

    const order = [1, 2, 3, 4, 5, 6, 0];
    const kidById = Object.fromEntries(src.kids.map((k) => [k.id, k]));
    // One lane per kid, one column per day: who got what, each day.
    const dayOf = (e) => new Date(e.ts).getDay();
    const cell = (k, d) => {
      const evs = H.filter((e) => e.kid === k.id && dayOf(e) === d);
      if (!evs.length) return '<div class="tcell empty">·</div>';
      const tot = evs.reduce((s, e) => s + e.points, 0);
      return `<div class="tcell"><div class="ttot ${tot >= 0 ? "pos" : "neg"}">${tot > 0 ? "+" : ""}${tot}</div>${evs.map((e) => {
        const col = e.cat === "spend" ? "#7c4dff" : e.points > 0 ? "#43a047" : "#e53935";
        return `<div class="chip" style="--cc:${col}"><b>${e.points > 0 ? "+" : ""}${e.points}</b> <small>${esc(e.name)}</small></div>`;
      }).join("")}</div>`;
    };
    const timeline = `<div class="rc tl"><div class="rh">${this._t("by_day")}</div><div class="tscroll"><div class="tgrid" style="--n:${order.length}">
      <div class="thead"></div>${order.map((d) => `<div class="thead">${esc(dayShort(d))}</div>`).join("")}
      ${src.kids.map((k, i) => `<div class="tkid" style="--c:${safeColor(k.color)};animation-delay:${i * 0.15}s"><span class="tav">${this._avatar(k)}</span><span>${esc(k.name)}</span></div>
        ${order.map((d) => cell(k, d)).join("")}`).join("")}
    </div></div></div>`;

    return `<div class="${inline ? "recap inline" : "ov recapov"}"><div class="recap-in">
      ${inline ? "" : `<button class="px rx" data-act="close-recap">✖</button>`}
      <div class="rc hero"><div class="h1">${this._t("recap_title")}</div>
        <div class="h2">${this._t("recap_dates", { a: fmt(src.start), b: end, n: H.length })}</div></div>
      <div class="kidsr">${src.kids.map(kidCard).join("")}</div>
      ${duel}${timeline}
    </div></div>`;
  }


  // ------------------------------------------------------- parent editor
  _renderEditor() {
    if (!this._$editor) return;
    const e = this._editor;
    if (!e || !this._data) { this._$editor.innerHTML = ""; return; }
    const tabs = ["kids", "tasks", "shop"].map((t) =>
      `<button class="etab ${e.tab === t ? "on" : ""}" data-etab="${t}">${this._t(`${t}_tab`)}</button>`).join("");
    const body = e.crop ? this._cropHtml() : e.form ? (e.form.kind === "kid" ? this._kidForm(e.form) : this._taskForm(e.form)) : this._list(e.tab);
    this._$editor.innerHTML = `<div class="ov edov"><div class="ed">
      <button class="px" data-act="close-editor">✖</button>
      <div class="edh">${this._t("parent")}</div>
      <div class="etabs">${tabs}</div>
      <div class="edb">${body}</div>
    </div></div>`;
    if (e.crop) this._wireCrop();
    // Wire the HA icon picker (a real HA element) when present.
    const picker = this._$editor.querySelector("ha-icon-picker");
    if (picker) {
      picker.hass = this._hass;
      picker.value = e.form.icon || "mdi:star";
      picker.addEventListener("value-changed", (ev) => { e.form.icon = ev.detail.value; });
    }
  }

  _list(tab) {
    const d = this._data;
    const rowBtns = (kind, id) => `<span class="rb">
      <button data-move="${kind}:${esc(id)}:-1">⬆️</button><button data-move="${kind}:${esc(id)}:1">⬇️</button>
      <button data-editit="${kind}:${esc(id)}">✏️</button>
      <button class="${this._editor.confirm === id ? "danger" : ""}" data-delit="${kind}:${esc(id)}">${this._editor.confirm === id ? this._t("confirm_del") : "🗑️"}</button></span>`;
    let rows = "";
    if (tab === "kids") {
      rows = d.kids.map((k) => `<div class="erow" style="--c:${safeColor(k.color)}"><span class="eav">${this._avatar(k)}</span>
        <span class="en">${esc(k.name)}</span><span class="ep">${this._pts(k.id)} ⭐</span>${rowBtns("kid", k.id)}</div>`).join("");
    } else {
      const cats = tab === "shop" ? ["spend"] : ["earn", "lose"];
      const list = d.tasks.filter((t) => cats.includes(t.category));
      rows = list.map((t) => {
        const who = t.kids?.length ? t.kids.map((id) => this._kid(id)?.name).filter(Boolean).join(", ") : this._t("all_kids");
        const img = safeUrl(t.image);
        return `<div class="erow" style="--c:${safeColor(t.color)}"><span class="eav">${img ? `<img class="avimg" src="${esc(img)}" alt="">` : `<ha-icon icon="${esc(t.icon || "mdi:star")}"></ha-icon>`}</span>
          <span class="en">${esc(t.name)}<small>${esc(who)}</small></span>
          <span class="ep">${t.category === "earn" ? "+" : "−"}${esc(t.points)}</span>${rowBtns("task", t.id)}</div>`;
      }).join("");
    }
    const reset = tab === "kids" && d.kids.length
      ? `<button class="ereset ${this._editor.confirm === "__badges" ? "danger" : ""}" data-act="reset-badges">🏅 ${this._editor.confirm === "__badges" ? this._t("reset_badges_confirm") : this._t("reset_badges")}</button>` : "";
    const resetAll = tab === "kids" && d.kids.length
      ? `<button class="ereset ${this._editor.confirm === "__all" ? "danger" : ""}" data-act="reset-all">🔄 ${this._editor.confirm === "__all" ? this._t("reset_all_confirm") : this._t("reset_all")}</button>` : "";
    return `${rows || `<div class="eempty">${this._t("empty_list")}</div>`}<button class="eadd" data-add="${tab}">${this._t("add")}</button>${reset}${resetAll}`;
  }

  _field(label, inner) { return `<div class="ef"><span>${label}</span>${inner}</div>`; }

  _kidForm(f) {
    const persons = Object.keys(this._hass?.states || {}).filter((id) => id.startsWith("person."));
    const modes = ["emoji", "photo", "person"].map((m) => `<button class="seg ${f.mode === m ? "on" : ""}" data-kmode="${m}">${this._t(m)}</button>`).join("");
    let av = "";
    if (f.mode === "emoji") av = `<div class="emosel"><span class="emocur">${esc(f.avatar)}</span>
      <input data-f="avatar" value="${esc(f.avatar)}" maxlength="8" class="emo" aria-label="emoji"></div>
      <div class="emogrid">${EMOJI_PICK.map((e) => `<button class="emob ${f.avatar === e ? "on" : ""}" data-emoji="${e}">${e}</button>`).join("")}</div>`;
    if (f.mode === "photo") av = `${safeUrl(f.photo) ? `<img class="prev" src="${esc(f.photo)}" alt="">` : ""}
      <label class="upl">${f.uploading ? this._t("uploading") : this._t("upload")}<input type="file" accept="image/*" data-upload="photo" hidden></label>`;
    if (f.mode === "person") av = `<select data-f="person"><option value="">—</option>${persons.map((p) =>
      `<option value="${esc(p)}" ${f.person === p ? "selected" : ""}>${esc(this._hass.states[p].attributes.friendly_name || p)}</option>`).join("")}</select>`;
    return `<div class="form">
      ${this._field(this._t("name"), `<input data-f="name" value="${esc(f.name)}" maxlength="40">`)}
      ${this._field(this._t("avatar"), `<div class="segs">${modes}</div>${av}`)}
      ${this._field(this._t("color"), `<input type="color" data-f="color" value="${esc(safeColor(f.color))}">`)}
      <div class="fbtn"><button class="ghost" data-act="form-cancel">${this._t("cancel")}</button><button class="primary" data-act="form-save">${this._t("save")}</button></div>
    </div>`;
  }

  _taskForm(f) {
    const cats = (f.category === "spend" && this._editor.tab === "shop") ? ["spend"] : ["earn", "lose", "spend"];
    const seg = cats.map((c) => `<button class="seg ${f.category === c ? "on" : ""}" data-cat="${c}">${this._t(`cat_${c}`)}</button>`).join("");
    const kids = this._data.kids.map((k) => `<label class="chk"><input type="checkbox" data-kidchk="${esc(k.id)}" ${f.kids.includes(k.id) ? "checked" : ""}> ${esc(k.avatar || "")} ${esc(k.name)}</label>`).join("");
    const iconField = customElements.get("ha-icon-picker")
      ? `<ha-icon-picker></ha-icon-picker>`
      : `<input data-f="icon" value="${esc(f.icon)}" placeholder="mdi:star">`;
    return `<div class="form">
      ${this._field(this._t("name"), `<input data-f="name" value="${esc(f.name)}" maxlength="60">`)}
      ${this._field(this._t("type"), `<div class="segs">${seg}</div>`)}
      ${this._field(this._t("stars"), `<input type="number" min="1" max="1000" data-f="points" value="${esc(f.points)}" inputmode="numeric">`)}
      ${this._field(this._t("icon"), iconField)}
      ${this._field(this._t("color"), `<input type="color" data-f="color" value="${esc(safeColor(f.color))}">`)}
      ${this._field(`${this._t("for_kids")} <small>(${this._t("all_kids")} = ∅)</small>`, `<div class="chks">${kids}</div>`)}
      ${this._field(this._t("image"), `${safeUrl(f.image) ? `<img class="prev" src="${esc(f.image)}" alt=""><button class="ghost sm" data-act="rm-img">${this._t("remove_img")}</button>` : ""}
        <label class="upl">${f.uploading ? this._t("uploading") : this._t("upload")}<input type="file" accept="image/*" data-upload="image" hidden></label>`)}
      <div class="fbtn"><button class="ghost" data-act="form-cancel">${this._t("cancel")}</button><button class="primary" data-act="form-save">${this._t("save")}</button></div>
    </div>`;
  }

  _startForm(kind, id, tab) {
    if (kind === "kid") {
      const k = id ? this._kid(id) : { name: "", avatar: "⭐", color: "#2f8cff", photo: "", person: "" };
      this._editor.form = { kind, id, name: k.name, avatar: k.avatar || "⭐", color: k.color, photo: k.photo || "", person: k.person || "",
        mode: k.photo ? "photo" : k.person ? "person" : "emoji" };
    } else {
      const t = id ? this._data.tasks.find((x) => x.id === id) : { name: "", category: tab === "shop" ? "spend" : "earn", points: tab === "shop" ? 5 : 1, icon: tab === "shop" ? "mdi:gift" : "mdi:star", color: "#ffd600", kids: [], image: "" };
      this._editor.form = { kind, id, name: t.name, category: t.category, points: t.points, icon: t.icon, color: t.color, kids: [...(t.kids || [])], image: t.image || "" };
    }
    this._renderEditor();
  }

  async _saveForm() {
    const f = this._editor.form;
    if (!f.name.trim()) { this._showToast(this._t("error", { e: this._t("name") })); return; }
    const item = f.kind === "kid"
      ? { id: f.id, name: f.name, color: f.color, avatar: f.avatar, photo: f.mode === "photo" ? f.photo : "", person: f.mode === "person" ? f.person : "" }
      : { id: f.id, name: f.name, category: f.category, points: parseInt(f.points, 10) || 1, icon: f.icon, color: f.color, kids: f.kids, image: f.image };
    this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: f.kind === "kid" ? "save_kid" : "save_task", item, ...(pin ? { pin } : {}) }), () => {
      this._editor.form = null;
      this._renderEditor();
      this._showToast(this._t("saved"));
    });
  }

  async _upload(field, file) {
    const f = this._editor.form;
    if (!file) return;
    if (field === "photo") { this._startCrop(file); return; }
    f.uploading = true; this._renderEditor();
    try {
      const dataUrl = await this._resize(file, 512);
      this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: "upload", data: dataUrl, ...(pin ? { pin } : {}) }), (r) => {
        f[field] = r.url; f.uploading = false; this._renderEditor();
      });
    } catch (e) {
      f.uploading = false; this._renderEditor(); this._showToast(this._t("error", { e: e.message || e }));
    }
  }

  // ------------------------------------------------- round photo cropper
  _startCrop(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const V = 280;
        const base = Math.max(V / img.width, V / img.height);
        this._editor.crop = { img, V, base, zoom: 1, x: (V - img.width * base) / 2, y: (V - img.height * base) / 2 };
        this._renderEditor();
      };
      img.onerror = () => this._showToast(this._t("error", { e: "image" }));
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  _cropHtml() {
    const c = this._editor.crop;
    return `<div class="crop">
      <div class="chint">${this._t("crop_hint")}</div>
      <div class="cbox" style="width:${c.V}px;height:${c.V}px"><img class="cimg" src="${esc(c.img.src)}" alt="" draggable="false"><div class="cmask"></div></div>
      <div class="czoom">🔍<input type="range" min="1" max="4" step="0.01" value="${c.zoom}" class="czr"></div>
      <div class="fbtn"><button class="ghost" data-act="crop-cancel">${this._t("cancel")}</button><button class="primary" data-act="crop-ok">${this._t("crop_ok")}</button></div>
    </div>`;
  }

  _cropApply() {
    const c = this._editor.crop;
    const s = c.base * c.zoom;
    const w = c.img.width * s; const h = c.img.height * s;
    c.x = Math.min(0, Math.max(c.V - w, c.x));
    c.y = Math.min(0, Math.max(c.V - h, c.y));
    const el = this._$editor.querySelector(".cimg");
    if (el) { el.style.width = `${w}px`; el.style.height = `${h}px`; el.style.transform = `translate(${c.x}px,${c.y}px)`; }
  }

  _wireCrop() {
    const c = this._editor.crop;
    const box = this._$editor.querySelector(".cbox");
    const range = this._$editor.querySelector(".czr");
    if (!box) return;
    const pts = new Map();
    let last = null; let pinch = null;
    const zoomTo = (z, cx = c.V / 2, cy = c.V / 2) => {
      const old = c.base * c.zoom;
      c.zoom = Math.min(4, Math.max(1, z));
      const nw = c.base * c.zoom;
      // keep the point under the fingers in place
      c.x = cx - ((cx - c.x) * nw) / old;
      c.y = cy - ((cy - c.y) * nw) / old;
      if (range) range.value = c.zoom;
      this._cropApply();
    };
    box.addEventListener("pointerdown", (ev) => { box.setPointerCapture(ev.pointerId); pts.set(ev.pointerId, [ev.clientX, ev.clientY]); last = [ev.clientX, ev.clientY]; });
    box.addEventListener("pointermove", (ev) => {
      if (!pts.has(ev.pointerId)) return;
      pts.set(ev.pointerId, [ev.clientX, ev.clientY]);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        const r = box.getBoundingClientRect();
        if (pinch) zoomTo(c.zoom * (d / pinch), (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
        pinch = d;
        return;
      }
      if (last) { c.x += ev.clientX - last[0]; c.y += ev.clientY - last[1]; this._cropApply(); }
      last = [ev.clientX, ev.clientY];
    });
    const end = (ev) => { pts.delete(ev.pointerId); pinch = null; last = pts.size ? [...pts.values()][0] : null; };
    box.addEventListener("pointerup", end);
    box.addEventListener("pointercancel", end);
    box.addEventListener("wheel", (ev) => { ev.preventDefault(); const r = box.getBoundingClientRect(); zoomTo(c.zoom * (ev.deltaY < 0 ? 1.08 : 0.92), ev.clientX - r.left, ev.clientY - r.top); }, { passive: false });
    if (range) range.addEventListener("input", () => zoomTo(parseFloat(range.value)));
    this._cropApply();
  }

  _cropDone() {
    const c = this._editor.crop;
    const OUT = 512; const k = OUT / c.V; const s = c.base * c.zoom;
    const cv = document.createElement("canvas");
    cv.width = OUT; cv.height = OUT;
    cv.getContext("2d").drawImage(c.img, c.x * k, c.y * k, c.img.width * s * k, c.img.height * s * k);
    const dataUrl = cv.toDataURL("image/jpeg", 0.88);
    const f = this._editor.form;
    this._editor.crop = null;
    f.uploading = true; this._renderEditor();
    this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: "upload", data: dataUrl, ...(pin ? { pin } : {}) }), (r) => {
      f.photo = r.url; f.uploading = false; this._renderEditor();
    });
  }

  _resize(file, max) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("read"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("image"));
        img.onload = () => {
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", 0.85));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  _move(kind, id, dir) {
    const list = kind === "kid" ? this._data.kids.map((k) => k.id) : this._data.tasks.map((t) => t.id);
    const i = list.indexOf(id);
    if (kind === "task") {
      // move within the same visible group only
      const task = this._data.tasks[i];
      let j = i + dir;
      while (j >= 0 && j < list.length) {
        const other = this._data.tasks[j];
        const same = this._editor.tab === "shop" ? other.category === "spend" : other.category !== "spend";
        if (same && (this._editor.tab === "shop" || other.category === task.category)) break;
        j += dir;
      }
      if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
    } else {
      const j = i + dir;
      if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
    }
    this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: kind === "kid" ? "order_kids" : "order_tasks", order: list, ...(pin ? { pin } : {}) }));
  }

  _delete(kind, id) {
    if (this._editor.confirm !== id) { this._editor.confirm = id; this._renderEditor(); return; }
    this._editor.confirm = null;
    this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: kind === "kid" ? "delete_kid" : "delete_task", item_id: id, ...(pin ? { pin } : {}) }));
  }

  // ------------------------------------------------------------- events
  _onClick(ev) {
    const el = ev.target.closest("button, [data-kid]");
    if (!el || !this.shadowRoot.contains(el)) return;
    const d = el.dataset;
    if (d.key) { ev.stopPropagation(); this._padKey(d.key); return; }
    if (d.kid) {
      this._sel = d.kid;
      try { localStorage.setItem("kids-stars-sel", this._sel); } catch (e) { /* ignore */ }
      this._renderMain();
      return;
    }
    if (d.task) { this._runTask(d.task); return; }
    if (d.etab) { this._editor = { tab: d.etab, form: null, confirm: null }; this._renderEditor(); return; }
    if (d.add) { this._startForm(d.add === "kids" ? "kid" : "task", null, d.add); return; }
    if (d.editit) { const [k, id] = d.editit.split(":"); this._startForm(k, id, this._editor.tab); return; }
    if (d.delit) { const [k, id] = d.delit.split(":"); this._delete(k, id); return; }
    if (d.move) { const [k, id, dir] = d.move.split(":"); this._move(k, id, parseInt(dir, 10)); return; }
    if (d.freen) { const i = this._$overlay.querySelector(".freer"); if (i) this._free.reason = i.value; this._free.n = parseInt(d.freen, 10); this._renderOverlay(); return; }
    if (d.freesign) { const i = this._$overlay.querySelector(".freer"); if (i) this._free.reason = i.value; this._free.sign = parseInt(d.freesign, 10); this._renderOverlay(); return; }
    if (d.emoji) { this._editor.form.avatar = d.emoji; this._renderEditor(); return; }
    if (d.kmode) { this._editor.form.mode = d.kmode; this._renderEditor(); return; }
    if (d.cat) { this._editor.form.category = d.cat; this._renderEditor(); return; }
    switch (d.act) {
      case "recap": this._recap = true; this._renderOverlay(); break;
      case "close-recap":
        this._recap = false;
        if (location.hash === "#kids-stars-recap") history.replaceState(null, "", location.pathname + location.search);
        this._renderOverlay(); break;
      case "undo": this._toast = null; this._runUndo(); break;
      case "lock": this._service("lock", {}).catch(() => {}); break;
      case "parent": this._openEditor(); break;
      case "free": this._free = { sign: 1, n: 1, reason: "", msg: "" }; this._renderOverlay(); setTimeout(() => this._$overlay.querySelector(".freer")?.focus(), 50); break;
      case "free-close": this._free = null; this._renderOverlay(); break;
      case "free-ok": this._freeSubmit(); break;
      case "close-editor": this._editor = null; this._renderEditor(); break;
      case "form-cancel": this._editor.form = null; this._renderEditor(); break;
      case "form-save": this._saveForm(); break;
      case "crop-ok": this._cropDone(); break;
      case "crop-cancel": this._editor.crop = null; this._renderEditor(); break;
      case "reset-all":
        if (this._editor.confirm !== "__all") { this._editor.confirm = "__all"; this._renderEditor(); break; }
        this._editor.confirm = null;
        this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: "reset_all", ...(pin ? { pin } : {}) }), () => { this._lastHistLen = 0; this._showToast(this._t("all_reset")); });
        break;
      case "reset-badges":
        if (this._editor.confirm !== "__badges") { this._editor.confirm = "__badges"; this._renderEditor(); break; }
        this._editor.confirm = null;
        this._guarded(this._t("pin_parent"), (pin) => this._edit({ action: "reset_badges", ...(pin ? { pin } : {}) }), () => this._showToast(this._t("badges_reset")));
        break;
      case "rm-img": this._editor.form.image = ""; this._renderEditor(); break;
      default: break;
    }
  }

  _onInput(ev) {
    const t = ev.target;
    const f = this._editor?.form;
    if (!f) return;
    if (t.dataset.f) f[t.dataset.f] = t.value;
    if (t.dataset.kidchk) {
      const id = t.dataset.kidchk;
      f.kids = t.checked ? [...new Set([...f.kids, id])] : f.kids.filter((x) => x !== id);
    }
    if (t.dataset.upload && ev.type === "change") this._upload(t.dataset.upload, t.files?.[0]);
  }
}

// --------------------------------------------------------- visual editor
class KidsStarsCardEditor extends HTMLElement {
  setConfig(config) { this._config = { ...config }; this._render(); }
  set hass(hass) { this._hass = hass; if (this._form) this._form.hass = hass; else this._render(); }
  _t(k) {
    const l = (this._hass?.locale?.language || "en").split("-")[0];
    return (I18N[l] || I18N.en)[k] ?? I18N.en[k] ?? k;
  }
  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        this._config = { ...this._config, ...ev.detail.value };
        Object.keys(this._config).forEach((k) => { if (this._config[k] === "" || this._config[k] === undefined) delete this._config[k]; });
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = { theme: "default", mode: "full", sounds: true, voice: false, ...this._config };
    this._form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "theme", selector: { select: { mode: "dropdown", options: Object.keys(THEMES).map((v) => ({ value: v, label: this._t(`th_${v}`) })) } } },
      { name: "mode", selector: { select: { mode: "dropdown", options: [{ value: "full", label: this._t("mode_full") }, { value: "recap", label: this._t("mode_recap") }] } } },
      { name: "sounds", selector: { boolean: {} } },
      { name: "voice", selector: { boolean: {} } },
      { name: "reduce_motion", selector: { boolean: {} } },
      { name: "demo", selector: { boolean: {} } },
    ];
    this._form.computeLabel = (s) => this._t(`ed_${s.name}`);
  }
}

const CSS = `
:host{--gap:12px}
ha-card.bare{background:none;box-shadow:none;border:none;overflow:visible}
.empty{padding:24px;text-align:center}
button{font:inherit;color:inherit;cursor:pointer;border:none;background:none;-webkit-tap-highlight-color:transparent}
.wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start}
@media (max-width:900px){.wrap{grid-template-columns:minmax(0,1fr)}.mid{order:-1}}
.ch{font-weight:800;font-size:16px;margin:4px 2px 8px}
.ch.spend{margin-top:14px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}

.task{position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);align-items:center;gap:6px;min-height:64px;padding:6px 26px 6px 8px;border-radius:16px;
  background:linear-gradient(135deg,color-mix(in srgb,var(--c) 22%,transparent),color-mix(in srgb,var(--c) 6%,transparent));border:2px solid color-mix(in srgb,var(--c) 45%,transparent);text-align:left;transition:transform .12s}
.task:active{transform:scale(.94)}
.task ha-icon{color:var(--c);--mdc-icon-size:26px;animation:wob 4s ease-in-out infinite;animation-delay:var(--d)}
.tn{font-size:12.5px;font-weight:700;line-height:1.15;overflow-wrap:normal;word-break:normal;hyphens:auto;-webkit-hyphens:auto}
.tp{position:absolute;top:4px;right:5px;font-size:13px;font-weight:900;color:var(--c);background:color-mix(in srgb,var(--c) 18%,transparent);border-radius:9px;padding:1px 5px}
.head{text-align:center;padding:12px;border-radius:22px;background:var(--ha-card-background,var(--card-background-color));margin-bottom:12px}
.ht{font-size:clamp(20px,2.4vw,28px);font-weight:900;animation:breathe 3s ease-in-out infinite}
.hs{font-size:13px;opacity:.85;font-weight:600}
.hb{display:flex;gap:8px;justify-content:center;margin-top:8px;flex-wrap:wrap}
.recapb,.lockb{padding:6px 14px;border-radius:99px;font-weight:800;font-size:13px;min-height:36px}
.recapb{background:linear-gradient(90deg,#ff3d77,#7c4dff);color:#fff}
.lockb{background:rgba(76,175,80,.25);color:#81c784}
.kids{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}
.kids.n1{grid-template-columns:minmax(0,1fr)}
.kids.n3,.kids.n4{grid-template-columns:repeat(2,minmax(0,1fr))}
.kid{position:relative;padding:12px 8px;border-radius:24px;background:var(--ha-card-background,var(--card-background-color));border:2px solid rgba(127,127,127,.25);opacity:.75;transition:transform .2s,opacity .2s;text-align:center;overflow:visible}
.kid.sel{opacity:1;border:4px solid var(--c);background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--c) 40%,transparent),color-mix(in srgb,var(--c) 6%,transparent) 70%);animation:glow 2.2s ease-in-out infinite}
.kid.pop{animation:pop .9s ease}
.tag{font-size:12px;font-weight:700;opacity:.85}
.av{font-size:44px;line-height:1.1;animation:bounce 2.4s ease-in-out infinite}
.kn{font-size:clamp(20px,2.2vw,28px);font-weight:900;color:var(--c);line-height:1}
.sc{font-size:clamp(30px,3.4vw,42px);font-weight:900;line-height:1.1}
.sc small{font-size:.6em}
.stars{font-size:17px;line-height:1.3;margin:4px 0}
.st{display:inline-block;opacity:.35}.st.on{opacity:1;animation:tw 3s ease-in-out infinite}
.rk{font-size:13px;font-weight:800;margin-top:4px}
.banner{margin-top:12px;padding:14px;border-radius:20px;text-align:center;font-weight:800;font-size:17px;background:var(--ha-card-background,var(--card-background-color))}
.banner.pop{animation:pop .8s ease}
.undo{margin-left:8px;padding:4px 10px;border-radius:99px;background:rgba(255,193,7,.25);color:#ffd54f;font-weight:800;font-size:14px}
.confetti{position:absolute;left:50%;top:40%;pointer-events:none}
.confetti i{position:absolute;width:9px;height:14px;border-radius:2px;animation:conf 1.4s ease-out forwards}
.ov{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px)}
.pad{position:relative;width:min(380px,100%);padding:20px;border-radius:26px;background:#1f2430;color:#fff;border:3px solid #ffc107;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.pad.shake{animation:shake .4s}
.pt{font-size:20px;font-weight:900;text-align:center}
.pl{text-align:center;font-weight:700;opacity:.9;margin-top:4px}
.dots{text-align:center;font-size:30px;letter-spacing:6px;margin:12px 0 2px}
.pm{text-align:center;min-height:22px;color:#ff8a80;font-weight:800}
.keys{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:8px}
.key{height:64px;border-radius:18px;font-size:28px;font-weight:900;background:rgba(144,164,174,.2);border:2px solid rgba(144,164,174,.45)}
.key:active{transform:scale(.93)}
.k-del{color:#ffb300}.k-ok{color:#69f0ae;border-color:rgba(105,240,174,.6)}
.px{position:absolute;top:10px;right:12px;width:40px;height:40px;border-radius:50%;background:rgba(239,83,80,.25);color:#ff8a80;font-size:18px;font-weight:900}
.recapov{align-items:flex-start;overflow:auto}
.recap-in{position:relative;width:min(1100px,100%);display:grid;gap:14px;color:#fff}
.recap.inline .recap-in{width:100%}
.rx{position:fixed;top:16px;right:16px;z-index:2}
.rc{border-radius:24px;padding:16px;background-size:300% 300%;animation:bg 12s ease infinite,up .6s ease both}
.hero{background-image:linear-gradient(120deg,#ff3d77,#7c4dff,#2f8cff,#00c2a8);text-align:center}
.h1{font-size:clamp(24px,3.4vw,36px);font-weight:900;animation:breathe 3s ease-in-out infinite}
.h2{opacity:.9}
.kidsr{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.kidr{background-image:linear-gradient(135deg,color-mix(in srgb,var(--c) 70%,#000),var(--c),color-mix(in srgb,var(--c) 60%,#fff));text-align:center}
.rav{font-size:54px;animation:bounce 2.4s ease-in-out infinite}
.rkn{font-size:28px;font-weight:900}.rsc{font-size:42px;font-weight:900;line-height:1.1}
.rti{display:inline-block;margin:6px 0 8px;padding:4px 12px;border-radius:99px;background:rgba(255,255,255,.22);font-weight:800}
.row{display:flex;gap:10px;text-align:left;padding:7px 10px;margin:6px 0;border-radius:14px;background:rgba(0,0,0,.2);opacity:0;animation:up .6s ease forwards}
.rw{margin-top:10px;font-size:18px;font-weight:900;padding:10px;border-radius:16px;opacity:0;animation:up .6s ease forwards;animation-delay:1.8s}
.rw.yes{background:rgba(255,214,0,.35)}.rw.no{background:rgba(0,0,0,.25)}
.duel{background-image:linear-gradient(135deg,#311b92,#6a1b9a,#c2185b)}
.rh{font-size:22px;font-weight:900;margin-bottom:8px}
.bar{display:grid;grid-template-columns:120px minmax(0,1fr) 50px;gap:10px;align-items:center;margin:8px 0;font-weight:800}
.tr{height:18px;border-radius:99px;background:rgba(255,255,255,.18);overflow:hidden}
.fl{height:100%;border-radius:99px;animation:grow 1.4s ease-out}
.fact{margin-top:8px;font-size:16px;opacity:0;animation:up .6s ease forwards;animation-delay:.8s}
.tl{background-image:linear-gradient(135deg,#004d40,#00897b,#26a69a)}
.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
@media (max-width:700px){.days{grid-template-columns:repeat(2,minmax(0,1fr))}}
.day{background:rgba(0,0,0,.2);border-radius:14px;padding:6px;min-height:80px;opacity:0;animation:up .5s ease forwards}
.dn{text-align:center;font-weight:900;margin-bottom:4px;text-transform:capitalize}
.chip{border:2px solid var(--cc);background:color-mix(in srgb,var(--cc) 20%,transparent);border-radius:10px;padding:3px 5px;margin:4px 0;font-size:13px;line-height:1.15}
.chip small{display:block;font-size:10px;opacity:.85}
.none{text-align:center;opacity:.4}
@keyframes wob{0%,70%,100%{transform:rotate(0) scale(1)}76%{transform:rotate(-14deg) scale(1.15)}82%{transform:rotate(12deg) scale(1.15)}88%{transform:rotate(-6deg)}94%{transform:rotate(0)}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes glow{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 24px 4px color-mix(in srgb,var(--c) 70%,transparent)}}
@keyframes pop{0%{transform:scale(1)}30%{transform:scale(1.08) rotate(-1deg)}60%{transform:scale(.97) rotate(1deg)}100%{transform:scale(1)}}
@keyframes tw{0%,100%{transform:scale(1);filter:brightness(1)}50%{transform:scale(1.25);filter:brightness(1.4)}}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
@keyframes conf{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--x),calc(var(--y) + 220px)) rotate(var(--r));opacity:0}}
@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}
@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes bg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes grow{from{width:0}}
@media (prefers-reduced-motion:reduce){.rm *,.rm *::before,.rm *::after{animation:none!important;transition:none!important}.rm .row,.rm .rw,.rm .fact,.rm .day{opacity:1}}
ha-icon{display:inline-flex}
`;


const CSS_V2 = `
.wrap.themed{background:var(--ks-bg);padding:16px;border-radius:28px}
.wrap.themed .head,.wrap.themed .kid:not(.sel),.wrap.themed .banner{background:var(--ks-head);backdrop-filter:blur(2px)}
.wrap.themed .ch{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5)}
.head{position:relative;overflow:hidden}
.deco{position:absolute;inset:0;pointer-events:none;display:flex;justify-content:space-between;align-items:center;padding:0 10px;font-size:22px;opacity:.55}
.deco span{animation:float 4s ease-in-out infinite;animation-delay:calc(var(--i) * .6s)}
.parb{padding:6px 14px;border-radius:99px;font-weight:800;font-size:13px;min-height:36px;background:rgba(127,127,127,.2)}
.avimg{width:64px;height:64px;border-radius:50%;object-fit:cover;border:3px solid var(--c,#fff);vertical-align:middle}
.avimg.big{width:96px;height:96px}
.kid .bdg{position:absolute;top:8px;right:8px;display:flex;flex-direction:column;align-items:center;line-height:1}
.kid .bdg .bi{font-size:24px;animation:breathe 3s ease-in-out infinite}
.kid .bdg .bl{font-size:10px;font-weight:800;opacity:.85;margin-top:2px;text-align:center}
.shop{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}

.shopi.poor{opacity:.55;filter:saturate(.6)}
.sthumb{width:28px;height:28px;border-radius:8px;object-fit:cover}
.need{display:block;font-size:10.5px;font-weight:800;opacity:.85;margin-top:2px}
.padov{z-index:1002}
.edov{z-index:1001;align-items:flex-start;overflow:auto}
.ed{position:relative;width:min(760px,100%);margin-top:20px;padding:18px;border-radius:26px;background:var(--card-background-color,#1f2430);color:var(--primary-text-color,#fff);box-shadow:0 20px 60px rgba(0,0,0,.5)}
.edh{font-size:22px;font-weight:900;margin-bottom:10px}
.etabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.etab{padding:8px 14px;border-radius:99px;background:rgba(127,127,127,.15);font-weight:800;min-height:40px}
.etab.on{background:var(--primary-color,#03a9f4);color:#fff}
.erow{display:grid;grid-template-columns:52px minmax(0,1fr) auto auto;align-items:center;gap:8px;padding:8px;margin:6px 0;border-radius:16px;border-left:5px solid var(--c);background:rgba(127,127,127,.1)}
.eav{font-size:30px;text-align:center}.eav .avimg{width:44px;height:44px}.eav ha-icon{color:var(--c);--mdc-icon-size:30px}
.en{font-weight:800}.en small{display:block;font-weight:500;opacity:.7;font-size:12px}
.ep{font-weight:900}
.rb{display:flex;gap:2px}.rb button{min-width:38px;min-height:38px;border-radius:10px;font-size:16px}
.rb button.danger{background:#e53935;color:#fff;font-size:12px;font-weight:800;padding:0 8px}
.eadd{width:100%;margin-top:8px;min-height:48px;border-radius:16px;border:2px dashed rgba(127,127,127,.5);font-weight:900;font-size:16px}
.ereset{width:100%;margin-top:8px;min-height:44px;border-radius:14px;background:rgba(127,127,127,.12);font-weight:800}
.ereset.danger{background:#e53935;color:#fff}
.eempty{opacity:.7;padding:12px;text-align:center}
.form{display:grid;gap:12px}
.ef{display:grid;gap:6px;font-weight:800}
.ef input,.ef select{font:inherit;font-size:16px;min-height:44px;padding:0 12px;border-radius:12px;border:1px solid rgba(127,127,127,.4);background:rgba(127,127,127,.08);color:inherit}
.ef input[type=color]{padding:2px;width:80px}
.ef input.emo{font-size:28px;width:110px;text-align:center}
.segs{display:flex;gap:6px;flex-wrap:wrap}
.seg{padding:8px 14px;border-radius:99px;background:rgba(127,127,127,.15);font-weight:800;min-height:40px}
.seg.on{background:var(--primary-color,#03a9f4);color:#fff}
.chks{display:flex;flex-wrap:wrap;gap:8px}
.chk{display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:12px;background:rgba(127,127,127,.12);font-weight:700}
.chk input{width:20px;height:20px}
.upl{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:12px;background:rgba(127,127,127,.18);font-weight:800;cursor:pointer;width:max-content}
.prev{max-width:140px;max-height:140px;border-radius:14px;object-fit:cover}
.fbtn{display:flex;gap:10px;justify-content:flex-end;margin-top:6px}
.primary,.ghost{min-height:46px;padding:0 20px;border-radius:14px;font-weight:900}
.primary{background:var(--primary-color,#03a9f4);color:#fff}
.ghost{background:rgba(127,127,127,.18)}.ghost.sm{min-height:36px;font-size:13px}
.emosel{display:flex;align-items:center;gap:10px}
.emocur{font-size:44px}
.emogrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:4px;max-height:220px;overflow:auto;padding:4px;border-radius:12px;background:rgba(127,127,127,.08)}
.emob{font-size:26px;min-height:44px;border-radius:10px}
.emob.on{background:var(--primary-color,#03a9f4)}
.crop{display:grid;gap:12px;justify-items:center}
.chint{text-align:center;font-weight:700;opacity:.85}
.cbox{position:relative;overflow:hidden;border-radius:18px;touch-action:none;background:#000;cursor:grab;max-width:100%}
.cimg{position:absolute;left:0;top:0;max-width:none;user-select:none;-webkit-user-drag:none;transform-origin:0 0}
.cmask{position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 999px rgba(0,0,0,.6);border:3px solid #fff;pointer-events:none}
.czoom{display:flex;align-items:center;gap:10px;width:280px;max-width:100%;font-size:20px}
.czoom input{flex:1;height:32px}
.freeov{z-index:1001}
.pad.free{border-color:#7c5cff;display:grid;gap:12px}
.fsign,.fnum{justify-content:center}
.seg.give.on{background:#43a047}.seg.take.on{background:#e53935}
.fbig{text-align:center;font-size:40px;font-weight:900}.fbig.plus{color:#69f0ae}.fbig.minus{color:#ff8a80}
.free .ef input{width:100%}
.tscroll{overflow-x:auto}
.tgrid{display:grid;grid-template-columns:110px repeat(var(--n),minmax(88px,1fr));gap:6px;min-width:760px}
.thead{text-align:center;font-weight:900;text-transform:capitalize;padding:4px 0}
.tkid{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-weight:900;border-radius:14px;background:rgba(0,0,0,.25);border-left:5px solid var(--c);padding:6px;opacity:0;animation:up .5s ease forwards}
.tav{font-size:30px;line-height:1}.tav .avimg{width:40px;height:40px}
.tcell{background:rgba(0,0,0,.2);border-radius:12px;padding:5px;min-height:64px}
.tcell.empty{display:flex;align-items:center;justify-content:center;opacity:.35}
.ttot{font-weight:900;text-align:center;font-size:15px;margin-bottom:2px}.ttot.pos{color:#b9f6ca}.ttot.neg{color:#ffcdd2}
.tcell .chip{font-size:12px}
.col{container-type:inline-size}
@container (max-width:520px){.grid,.shop{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (max-width:300px){.grid,.shop{grid-template-columns:minmax(0,1fr)}}
.kid{container-type:inline-size}
.stars{font-size:clamp(10px,8cqw,17px);white-space:nowrap}
.recapb{background-color:#7c4dff;color:#fff!important}
@keyframes float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(8deg)}}
`;

if (!customElements.get("kids-stars-card-editor")) customElements.define("kids-stars-card-editor", KidsStarsCardEditor);
if (!customElements.get("kids-stars-card")) {
  customElements.define("kids-stars-card", KidsStarsCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "kids-stars-card",
    name: "Kids Stars",
    description: "Playful star chart for kids: chores, rewards shop, parent PIN and weekly recap.",
    preview: false,
    documentationURL: "https://github.com/crazyhome-labs/kids-stars",
  });
  console.info(`%c KIDS-STARS %c ${KS_VERSION} `, "background:#7c4dff;color:#fff;border-radius:4px 0 0 4px", "background:#ffd600;color:#000;border-radius:0 4px 4px 0");
}
