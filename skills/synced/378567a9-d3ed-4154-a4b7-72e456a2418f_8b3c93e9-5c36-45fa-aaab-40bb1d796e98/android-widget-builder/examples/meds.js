// EXAMPLE, level 1. Build: a few things to tick off each day, by the clock. The request: "make me a widget: medication reminder: levothyroxine 7am, vitamin D with lunch, magnesium 10pm, check each off daily. keep it light"
// Level 1, calm: the time of the next dose as the hero under a quiet label, then each dose a white box of its own with a tick, the due ones solid accent, a taken one checked and soft. Learn: the box IS the checkbox; small = the next dose + ONE pill; large adds the week as 7 dots.
// widget.json: "updates": [{"kind": "clock", "origin": "inferred", "every": 300}]
// look: {"level":1,"idea":"What is due, and what is taken","hero":"The time of the next dose","verdict":"Due now / All taken","archetype":"tiles","palette":"stone: warm grey ground, white boxes, ONE deep green","type":"default, time bold, names semibold"}
const MEDS = [{ name: "Levothyroxine", hour: 7 }, { name: "Vitamin D", hour: 12, says: "with lunch" }, { name: "Magnesium", hour: 22 }];
const P = ColorProvider, { Medium, SemiBold } = FontWeight, middle = Alignment.CenterVertically, gap = Arrangement.spacedBy;
const K = { ground: P("#EEEFEA", "#252722"), ink: P("#171815", "#F3F4F0"), soft: P("#5C5D59", "#B7B8B4"), box: P("#FFFFFF", "#393A36"), accent: P("#0B6B4B", "#8FE0BC"), onAccent: P("#EEEFEA", "#252722"), track: P("#C9CAC6", "#484A45") };
// SYSTEM. K: the colors. E = edge(ctx).
const M = Modifier;
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const label = (K, text, icon, m = M) => Row(m, { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(6) }, icon ? Icon(icon, M.size(20), { tint: K.ink }) : null, say(text, 15, FontWeight.Normal, K.soft));
const heroSize = (value, room, most = 34) => [48, 34, 28].find(s => s <= most && [...String(value)].reduce((w, c) => w + (/[a-z .,:]/.test(c) ? 0.52 : c > '\u2E7F' ? 1 : 0.6), 0) * s <= room * 0.92) ?? 20;
const hero = (K, value, room, m = M, most = 34) => say(value, heroSize(value, room, most), FontWeight.Bold, K.ink, m, { maxLines: 2 });
const pill = (text, onClick, fill, ink, m = M, high = 40, icon, enabled = true) => Button(m.height(high), { onClick, enabled, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: fill, contentColor: ink }), contentPadding: PaddingValues({ start: icon ? 12 : 14, end: icon ? 16 : 14 }) }, icon ? [Icon(icon, M.size(20), { bold: true }), Spacer(M.width(6))] : null, say(text, 15, FontWeight.SemiBold));
const tick = (done, ring, fill, mark, says) => Box((done ? M.size(22).background(fill, CircleShape) : M.size(22).border(2, ring, CircleShape)).semantics({ contentDescription: says }), { contentAlignment: Alignment.Center }, done ? Icon("check", M.size(14), { tint: mark, bold: true }) : null);   // in a toggleable row
const key = (ms, tz) => new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(new Date(ms));
const doneOf = ctx => (ctx.state.day === key(ctx.now, ctx.timeZone) ? ctx.state.done : []);
widget = {
  initialState: { day: "", done: [], log: {} }, refreshMinutes: 60,   // the look moves on with each reload. With no refreshMinutes the widget would stand still after the last entry of timeline
  actions: {
    flip(ctx, a) {
      const s = ctx.state, k = key(ctx.now, ctx.timeZone);
      if (s.day !== k) { s.day = k; s.done = []; }   // a new day starts empty
      s.done = s.done.includes(a.i) ? s.done.filter(i => i !== a.i) : [...s.done, a.i];
      s.log = Object.fromEntries([...Object.entries(s.log).filter(([d]) => d !== k).slice(-27), [k, s.done.length]]);
    },
  },
  timeline(ctx) { const d = new Date(ctx.now), at = h => new Date(d.getFullYear(), d.getMonth(), d.getDate() + (d.getHours() >= h ? 1 : 0), h).getTime() + 1000; return [0, ...MEDS.map(m => m.hour)].map(h => ({ at: at(h), state: {} })).sort((a, b) => a.at - b.at); },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.size, E = edge(ctx), done = doneOf(ctx), n = done.length, now = new Date(ctx.now), hour = now.getHours() + now.getMinutes() / 60;
    const h12 = ctx.units.hours === 12, clock = h => (h12 ? (h % 12 || 12) + (h < 12 ? " AM" : " PM") : h + ":00"), when = m => (m.says ? "Lunch" : clock(m.hour));
    const i = MEDS.findIndex((_, k) => !done.includes(k)), next = MEDS[i], all = i < 0, due = !all && hour >= next.hour;
    const state = all ? "All taken" : due ? "Due now" : "Next dose", back = "Back at " + clock(MEDS[0].hour);
    // The hero: the time of the next dose. All taken: the count.
    const value = all ? n + " of 3" : when(next);
    const take = m => pill(all ? "Undo" : "Taken", action("flip", { i: all ? done[n - 1] : i }), K.accent, K.onAccent, m, 44);
    const root = (m, ...parts) => Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize().padding(m), parts));
    const head = (room, sub, m = M) => Column(f === "small" ? m : m.height((sub ? 94 : 68) * ctx.fontScale), { verticalArrangement: gap(4) }, label(K, state), hero(K, value, room), sub ? say(all ? back : next.name, 15, Medium, K.soft) : null);
    if (f !== "small" && (H < 160 || W < 300 && f === "wide")) return root({ horizontal: E }, Row(M.fillMaxSize(), { horizontalArrangement: gap(12), verticalAlignment: middle }, Column(M.weight(1), { verticalArrangement: gap(4) }, label(K, all ? state : (due ? "Due" : "Next") + " · " + when(next)), say(all ? back : next.name, 15, SemiBold, K.ink)), take(M.width(88))));
    if (f === "small") return root({ horizontal: E - 4, top: E, bottom: E - 4 }, Column(M.weight(1).padding({ horizontal: 4 }), head(W - 2 * E, true)), take(M.fillMaxWidth()));
    // A dose: a box of its own that is its checkbox. Due = solid accent, taken = a check and soft words, later = white. Narrow: the name on a line of its own.
    const inBox = (f === "wide" ? W - Math.min(W * 0.38, 150) - 16 : W) - 2 * (E - 4) - 28, line = inBox - 95, narrow = line < 13 * 0.6 * 13, size = line >= 15 * 0.6 * 13 ? 15 : 13;
    const dose = (m, k) => { const on = done.includes(k), lit = !on && (k === i || hour >= m.hour), ink = lit ? K.onAccent : on ? K.soft : K.ink, mark = tick(on, ink, K.accent, K.onAccent, m.name), time = say(when(m), size, Medium, lit ? ink : K.soft), name = say(m.name, size, SemiBold, ink, narrow ? M : M.weight(1));
      return Box(M.weight(1).fillMaxWidth().clip(RoundedCornerShape(16)).background(lit ? K.accent : K.box).toggleable(on, action("flip", { i: k })).padding({ horizontal: narrow ? 10 : 14 }), { contentAlignment: Alignment.CenterStart },
        narrow ? Column({ verticalArrangement: gap(6) }, Row({ horizontalArrangement: gap(8), verticalAlignment: middle }, mark, time), name) : Row({ horizontalArrangement: gap(12), verticalAlignment: middle }, mark, name, time)); };
    const doses = m => Column(m, { verticalArrangement: gap(8) }, MEDS.map(dose));
    if (f === "wide") return root({ horizontal: E - 4, vertical: 16 }, Row(M.fillMaxSize(), { horizontalArrangement: gap(16) }, head(Math.min(W * 0.38, 150) - 4, H >= 180, M.width(Math.min(W * 0.38, 150)).padding({ start: 4, top: 4 })), doses(M.weight(1).fillMaxHeight())));
    // Large adds the week: 7 dots, a full day in ink, today in the accent.
    const days = Array.from({ length: 7 }, (_, d) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + d, 12)), full = days.filter((d, at) => (at === 6 ? n : ctx.state.log[key(d.getTime(), ctx.timeZone)]) === 3).length;
    const week = f === "tall" || H < 360 ? null : Row(M.fillMaxWidth().height(24).padding({ horizontal: 4 }).semantics({ contentDescription: full + " full days this week" }), { verticalAlignment: middle, horizontalArrangement: gap(8) }, say("This week", 13, Medium, K.soft, M.weight(1)),
      days.map((d, at) => Box(M.size(10).background(at === 6 ? K.accent : ctx.state.log[key(d.getTime(), ctx.timeZone)] === 3 ? K.ink : K.track, CircleShape))));
    return root({ horizontal: E - 4, top: E, bottom: 16 }, head(W - 2 * E, H >= 360, M.padding({ horizontal: 4, bottom: 16 })), doses(M.weight(1).fillMaxWidth()), week ? Spacer(M.height(12)) : null, week);
  },
};
