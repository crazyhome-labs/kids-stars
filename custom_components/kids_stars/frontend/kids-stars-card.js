/* Kids Stars card – https://github.com/crazyhome-labs/kids-stars
 * A playful star chart for kids. Data comes from the kids_stars integration
 * through the `kids_stars/subscribe` websocket command.
 */
const KS_VERSION = "0.1.0";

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

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeColor = (c) => (/^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "#2f8cff");

class KidsStarsCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._data = null;
    this._sel = null;
    this._pad = null; // {pending, pin}
    this._recap = false;
    this._toast = null;
    this._lastHistLen = null;
    this._popKid = null;
    try { this._sel = localStorage.getItem("kids-stars-sel"); } catch (e) { /* ignore */ }
  }

  static getStubConfig() { return {}; }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  setConfig(config) {
    this._config = { mode: "full", ...config };
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first || !this._unsub) this._subscribe();
  }

  connectedCallback() {
    if (this._hass && !this._unsub) this._subscribe();
    this._onHash = () => { if (location.hash === "#kids-stars-recap") { this._recap = true; this._render(); } };
    window.addEventListener("hashchange", this._onHash);
    this._onHash();
  }

  disconnectedCallback() {
    window.removeEventListener("hashchange", this._onHash);
    if (this._unsub) { this._unsub.then((u) => u && u()).catch(() => {}); this._unsub = null; }
  }

  _subscribe() {
    if (!this._hass || this._unsub) return;
    this._unsub = this._hass.connection
      .subscribeMessage((data) => this._onData(data), { type: "kids_stars/subscribe" })
      .catch((err) => { this._error = err; this._unsub = null; this._render(); });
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
    this._render();
  }

  // ------------------------------------------------------------- helpers
  get _lang() {
    const l = (this._hass?.locale?.language || this._hass?.language || "en").split("-")[0];
    return I18N[l] ? l : "en";
  }
  _t(key, vars = {}) {
    const s = (I18N[this._lang][key] ?? I18N.en[key] ?? key);
    return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
  }
  _kid(id) { return this._data?.kids.find((k) => k.id === id); }
  _pts(id) { return parseInt(this._data?.points[id] ?? 0, 10) || 0; }

  async _call(service, data) {
    const res = await this._hass.connection.sendMessagePromise({
      type: "call_service", domain: "kids_stars", service, service_data: data, return_response: true,
    });
    return res?.response || { success: false, error: "no_response" };
  }

  _showToast(text, undo = false) {
    this._toast = { text, undo };
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { this._toast = null; this._render(); }, 4500);
    this._render();
  }

  // ------------------------------------------------------------- actions
  async _runTask(taskId, pin) {
    const kid = this._kid(this._sel);
    const task = this._data.tasks.find((t) => t.id === taskId);
    if (!kid) { this._showToast(this._t("pick_kid")); return; }
    const r = await this._call("apply_task", { kid: kid.id, task_id: taskId, ...(pin ? { pin } : {}) });
    this._handleResult(r, { type: "task", taskId, label: `${kid.avatar || ""} ${kid.name} · ${task?.name || ""}` });
    if (r.success) {
      const sign = r.points > 0 ? "+" : "";
      this._showToast(`${r.points > 0 ? "🎉" : task?.category === "spend" ? "🎁" : "😕"} ${kid.name} · ${task?.name} ${sign}${r.points}`, true);
    } else if (r.error === "not_enough") {
      this._showToast(this._t("not_enough", { kid: kid.name, n: r.balance }));
    }
  }

  async _runUndo(pin) {
    const r = await this._call("undo", pin ? { pin } : {});
    this._handleResult(r, { type: "undo", label: this._t("undo") });
    if (r.success) this._showToast(this._t("undone"));
  }

  _handleResult(r, pending) {
    if (r.success) { this._pad = null; return; }
    if (r.error === "locked") { this._pad = { pending, pin: "", msg: "" }; this._render(); return; }
    if (r.error === "wrong_pin" || r.error === "locked_out") {
      this._pad = { pending, pin: "", msg: this._t(r.error), shake: true };
      this._render();
      return;
    }
    this._pad = null; // any other error (e.g. not enough stars): close the pad
    this._render();
  }

  _padKey(k) {
    const p = this._pad;
    if (!p) return;
    if (k === "x") { this._pad = null; this._render(); return; }
    if (k === "del") { p.pin = p.pin.slice(0, -1); p.shake = false; this._render(); return; }
    if (k === "ok") {
      if (p.pin.length < 4) return;
      const pin = p.pin;
      if (p.pending.type === "task") this._runTask(p.pending.taskId, pin);
      else this._runUndo(pin);
      return;
    }
    if (p.pin.length < 8) { p.pin += k; p.msg = ""; p.shake = false; this._render(); }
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
    const pop = this._popKid === k.id ? "pop" : "";
    return `<button class="kid ${sel ? "sel" : ""} ${pop}" data-kid="${esc(k.id)}" style="--c:${c}">
      <div class="tag">${sel ? this._t("its_you") : this._t("touch_me")}</div>
      <div class="av">${esc(k.avatar || "⭐")}</div>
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

  _header() {
    const s = this._data.settings;
    const today = new Date().getDay();
    const recapDay = s.reset_weekday % 7; // JS weekday of the eve of the reset
    const n = (recapDay - today + 7) % 7;
    const lock = s.has_pin && s.unlocked_seconds > 0 ? `<button class="lockb" data-act="lock">${this._t("unlocked")}</button>` : "";
    return `<div class="head">
      <div class="ht">🏆 ${esc(this._config.title || this._t("title"))} 🏆</div>
      <div class="hs">${n === 0 ? this._t("recap_today") : this._t("recap_in", { n })}</div>
      <div class="hb"><button class="recapb" data-act="recap">${this._t("open_recap")}</button>${lock}</div>
    </div>`;
  }

  _padHtml() {
    const p = this._pad;
    if (!p) return "";
    const dots = Array.from({ length: Math.max(4, p.pin.length) }, (_, i) => (i < p.pin.length ? "●" : "○")).join(" ");
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"];
    const label = { del: "⌫", ok: "✔" };
    return `<div class="ov"><div class="pad ${p.shake ? "shake" : ""}">
      <button class="px" data-key="x">✖</button>
      <div class="pt">🔒 ${this._t("pin_title")}</div>
      <div class="pl">${esc(p.pending.label)}</div>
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
        <div class="rav">${esc(k.avatar || "⭐")}</div><div class="rkn">${esc(k.name)}</div>
        <div class="rsc">${p} ⭐</div>
        <div class="rti">${top ? this._t("title_of", { t: esc(top[0]) }) : this._t("title_none")}</div>
        ${row("🟢", this._t("earned", { n: sum(gain), c: gain.length }), 0.3)}
        ${row("🏅", top ? this._t("top_task", { t: esc(top[0]), c: top[1] }) : this._t("no_task"), 0.6)}
        ${row("📅", best ? this._t("best_day", { d: dayName(+best[0]), n: best[1] }) : "—", 0.9)}
        ${row("🔴", this._t("mischief", { n: bad.length, p: sum(bad) }), 1.2)}
        ${row("🎁", this._t("spent", { n: buy.length, p: sum(buy) }), 1.5)}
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
    const timeline = `<div class="rc tl"><div class="rh">${this._t("by_day")}</div><div class="days">${order.map((d, i) => {
      const evs = H.filter((e) => new Date(e.ts).getDay() === d);
      return `<div class="day" style="animation-delay:${i * 0.12}s"><div class="dn">${esc(dayShort(d))}</div>${evs.map((e) => {
        const k = kidById[e.kid] || {};
        const col = e.cat === "spend" ? "#7c4dff" : e.points > 0 ? "#43a047" : "#e53935";
        return `<div class="chip" style="--cc:${col}">${esc(k.avatar || "❔")} <b>${e.points > 0 ? "+" : ""}${e.points}</b><small>${esc(e.name)}</small></div>`;
      }).join("") || '<div class="none">·</div>'}</div>`;
    }).join("")}</div></div>`;

    return `<div class="${inline ? "recap inline" : "ov recapov"}"><div class="recap-in">
      ${inline ? "" : `<button class="px rx" data-act="close-recap">✖</button>`}
      <div class="rc hero"><div class="h1">${this._t("recap_title")}</div>
        <div class="h2">${this._t("recap_dates", { a: fmt(src.start), b: end, n: H.length })}</div></div>
      <div class="kidsr">${src.kids.map(kidCard).join("")}</div>
      ${duel}${timeline}
    </div></div>`;
  }

  _render() {
    if (!this.shadowRoot || !this._config) return;
    if (!this._data) {
      this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card><div class="empty">${this._error ? esc(this._t("no_setup")) : "⭐…"}</div></ha-card>`;
      return;
    }
    if (this._config.mode === "recap") {
      this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card class="bare">${this._recapHtml(true)}</ha-card>`;
      this._bind();
      return;
    }
    const tasks = this._data.tasks;
    const earn = tasks.filter((t) => t.category === "earn");
    const lose = tasks.filter((t) => t.category === "lose");
    const spend = tasks.filter((t) => t.category === "spend");
    const banner = this._toast
      ? `<div class="banner pop">${esc(this._toast.text)}${this._toast.undo ? ` <button class="undo" data-act="undo">↩️ ${this._t("undo")}</button>` : ""}</div>`
      : `<div class="banner">${this._t("hello")}</div>`;
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card class="bare"><div class="wrap">
      <div class="col left"><div class="ch earn">🟢 ${this._t("earn")}</div><div class="grid">${earn.map((t, i) => this._taskBtn(t, i)).join("")}</div></div>
      <div class="col mid">${this._header()}<div class="kids n${Math.min(this._data.kids.length, 4)}">${this._data.kids.map((k) => this._kidTile(k)).join("")}</div>${banner}</div>
      <div class="col right"><div class="ch lose">🔴 ${this._t("lose")}</div><div class="grid">${lose.map((t, i) => this._taskBtn(t, i)).join("")}</div>
        <div class="ch spend">🎁 ${this._t("spend")}</div><div class="grid">${spend.map((t, i) => this._taskBtn(t, i)).join("")}</div></div>
    </div>${this._padHtml()}${this._recap ? this._recapHtml() : ""}</ha-card>`;
    this._popKid = null;
    this._confettiKid = null;
    this._bind();
  }

  _bind() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-kid]").forEach((el) => el.addEventListener("click", () => {
      this._sel = el.dataset.kid;
      try { localStorage.setItem("kids-stars-sel", this._sel); } catch (e) { /* ignore */ }
      this._render();
    }));
    root.querySelectorAll("[data-task]").forEach((el) => el.addEventListener("click", () => this._runTask(el.dataset.task)));
    root.querySelectorAll("[data-key]").forEach((el) => el.addEventListener("click", (ev) => { ev.stopPropagation(); this._padKey(el.dataset.key); }));
    root.querySelectorAll("[data-act]").forEach((el) => el.addEventListener("click", () => {
      const a = el.dataset.act;
      if (a === "recap") { this._recap = true; this._render(); }
      if (a === "close-recap") { this._recap = false; if (location.hash === "#kids-stars-recap") history.replaceState(null, "", location.pathname + location.search); this._render(); }
      if (a === "undo") { this._toast = null; this._runUndo(); }
      if (a === "lock") this._call("lock", {}).catch(() => {});
    }));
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
@media (max-width:1200px) and (min-width:901px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.task{position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);align-items:center;gap:6px;min-height:64px;padding:6px 26px 6px 8px;border-radius:16px;
  background:linear-gradient(135deg,color-mix(in srgb,var(--c) 22%,transparent),color-mix(in srgb,var(--c) 6%,transparent));border:2px solid color-mix(in srgb,var(--c) 45%,transparent);text-align:left;transition:transform .12s}
.task:active{transform:scale(.94)}
.task ha-icon{color:var(--c);--mdc-icon-size:26px;animation:wob 4s ease-in-out infinite;animation-delay:var(--d)}
.tn{font-size:12.5px;font-weight:700;line-height:1.15;overflow-wrap:anywhere}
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
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.row,.rw,.fact,.day{opacity:1}}
`;

if (!customElements.get("kids-stars-card")) {
  customElements.define("kids-stars-card", KidsStarsCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "kids-stars-card",
    name: "Kids Stars",
    description: "Playful star chart for kids: chores, rewards, parent PIN and weekly recap.",
    preview: false,
    documentationURL: "https://github.com/crazyhome-labs/kids-stars",
  });
  console.info(`%c KIDS-STARS %c ${KS_VERSION} `, "background:#7c4dff;color:#fff;border-radius:4px 0 0 4px", "background:#ffd600;color:#000;border-radius:0 4px 4px 0");
}
