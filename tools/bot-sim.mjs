/* Bot-Simulation: misst je Stufe, wie gut die Bots schätzen und wie oft sie je Tipp-Phase aussteigen, erhöhen und bluffen.
   Die Bot-Logik wird nicht nachgebaut, sondern zur Laufzeit aus app.js ausgeschnitten (botGuess, botStrength,
   botAct, Setzrunden, act, settle ...). So misst man vorher und nachher mit derselben Simulation.
   Aufruf:  node tools/bot-sim.mjs [--hands 1000] [--seed 1] [--app app.js] [--probe tech-007] [--n 10000] [--lang de|en|all]
   --lang: Fragen der Tische (Standard de; all = alle 600 Fragen DE und EN).
   Abweichung in Prozent: Abstand zur Antwort in Prozent der richtigen Antwort; bei Jahresfragen in Prozent des Abstands
   bis heute (mindestens 10 Jahre), sonst wäre jede Jahreszahl ein „Volltreffer“. Volltreffer = unter 2 %.
   Getrennt gemessen: (a) vor dem ersten Tipp = dieselben Bots mit botGuess(lv, q, 0), also nur mit p (zeigt die Streuung je Stufe,
   wenn die Tipps nichts erzwingen; alte Stände ohne k: nicht messbar); (b) nach allen Tipps = echte Schätzung im Spiel, aufgeteilt
   danach, ob [L,U] nach allen Tipps ±10 % überhaupt zulässt. Dazu der Anteil der Fragen, bei denen das nicht geht.
   --app: andere app.js zum Vergleich (z. B. einen alten Stand als Datei). Ausgabe: Text auf stdout.
   --probe <id>: statt Händen nur Schätzungen zu einer Frage (DE und EN), --n je Stufe; Min/Max und Treffer außerhalb [L,U].
   [L,U] = p ∩ hb1 ∩ hb2 ∩ hb3 aus questions.json, hier unabhängig von app.js berechnet. „Außerhalb“ zählt auch Schätzungen,
   die eine Tipp-Bedingung verletzen (gerade, teilbar, endet auf, Quersumme). Schätzungen außerhalb: Exit 1.
   Tische: 3 oder 4 Bots, alle drei Stufen vertreten, 1000 Chips Start, Fragen aus questions/questions.json (DE). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : d; };
const HANDS = +arg("hands", 1000), SEED = +arg("seed", 1), APP = path.resolve(arg("app", path.join(root, "app.js")));
const PROBE = arg("probe", null), PN = +arg("n", 10000), LANG = arg("lang", "de");
const src = fs.readFileSync(APP, "utf8");

/* Teile aus app.js schneiden (von Marker bis vor Endmarker bzw. bis Zeilenende) */
function cut(a, b) {
  const i = src.indexOf(a); if (i < 0) throw new Error("Marker nicht gefunden: " + a);
  if (b == null) { const e = src.indexOf("\n", i); return src.slice(i, e < 0 ? undefined : e); }
  const j = src.indexOf(b, i); if (j < 0) throw new Error("Endmarker nicht gefunden: " + b);
  return src.slice(i, j);
}
const parts = [
  cut("const SB=()=>"), cut("const isBot=i"), cut("const isRemote=i"),
  cut("function numIn(", "function parseGuess("), cut("const dist=g"),
  cut("const seats=", "function roundDone("), cut("function settle(", "function finishHand("),
  cut("/* ---------- Bots ---------- */", "/* ---------- Spieltisch ---------- */"), cut("function raiseBounds("),
];

/* Erlaubter Bereich und bereichsbezogener Fehler, unabhängig von app.js (damit auch alte Stände messbar sind) */
function rangeOf(q) {
  if (!Array.isArray(q.p) || !Array.isArray(q.hb)) return null;
  let [L, U] = q.p;
  q.hb.forEach(h => { if (!h) return; if (h[0] != null) L = Math.max(L, h[0]); if (h[1] != null) U = Math.min(U, h[1]); });
  return { L, U, lg: L > 0 && U / L > 20, C: q.hb.map(h => h && h[2]).filter(Boolean) };
}
function relErr(g, R, a) { /* Abstand zur Antwort / Breite von [L,U], bei lg im Logarithmus */
  if (g == null || !R) return 1;
  const s = x => R.lg ? Math.log(Math.max(x, 1e-9)) : x, y = s(g), lo = s(a.lo), hi = s(a.hi), d = y < lo ? lo - y : y > hi ? y - hi : 0, w = s(R.U) - s(R.L);
  return w > 0 ? d / w : d > 0 ? 1 : 0;
}
/* Abweichung in Prozent (siehe Kopf), unabhängig von app.js; null = nicht messbar (Antwort 0) */
const YRQ = /^(In welchem Jahr|Welches Jahr|Wann|In which year|Which year|What year|When)/i, NOWY = new Date().getFullYear();
function pctErr(g, q, a, R) { /* room = größte Abweichung, die [L,U] überhaupt zulässt (Spielraum nach allen drei Tipps), ebenfalls in % */
  if (g == null || !a) return null;
  const d = g < a.lo ? a.lo - g : g > a.hi ? g - a.hi : 0;
  const yr = a.lo === a.hi && Number.isInteger(a.lo) && ((!a.unit && YRQ.test(q.q)) || /Chr\.|BC|AD/.test(a.unit));
  const base = yr ? Math.max(10, /v\. Chr\.|BC/.test(a.unit) ? a.lo + NOWY : NOWY - a.lo) : (a.lo + a.hi) / 2;
  return base > 0 ? { p: 100 * d / base, yr, room: R ? 100 * Math.max(a.lo - R.L, R.U - a.hi, 0) / base : Infinity } : null;
}
/* Tipp-Bedingung {m, r} / {q} (3. Element eines hb), unabhängig von app.js nachgerechnet */
const fits = (v, c) => { if (c.m) { const k = (v - (c.r || 0)) / c.m; if (Math.abs(k - Math.round(k)) > 1e-6) return false; } return c.q == null || (Number.isInteger(v) && [...String(Math.abs(v))].reduce((s, d) => s + +d, 0) === c.q); };
const outside = (g, R) => g == null || g < R.L - 1e-9 * Math.max(1, Math.abs(R.L)) || g > R.U + 1e-9 * Math.max(1, Math.abs(R.U)) || (R.C || []).some(c => !fits(g, c));

/* Der Treiber läuft im selben Scope wie die ausgeschnittenen Teile (er sieht H, G, phase, botAct ...) */
function driver(o) {
  const { hands, rng, qs, rangeOf, relErr, outside, pctErr } = o, recs = [], errs = { 1: [], 2: [], 3: [] }, pcs = { 1: [], 2: [], 3: [] }, pcs0 = { 1: [], 2: [], 3: [] }, k0 = botGuess.length >= 3, out = { n: 0, bad: 0, ex: [] },
    net = { 1: [0, 0], 2: [0, 0], 3: [0, 0] }, hs = { n: 0, showdown: 0, raises: 0, maxRaises: 0, dup: 0 };
  Q = qs; order = qs.map((_, i) => i); startChips = 1000;
  const newGame = () => {
    const k = 3 + Math.floor(rng() * 2); let lv;
    do { lv = [...Array(k)].map(() => 1 + Math.floor(rng() * 3)); } while (new Set(lv).size < 3);
    players = lv.map((b, i) => ({ n: "B" + i, b })); G = { stack: players.map(() => startChips) }; dealer = 0;
  };
  G = null;
  while (hs.n < hands) {
    if (!G || seats().length < 2) newGame();
    qi = Math.floor(rng() * Q.length); phase = 0; newHand();
    const q = Q[order[qi]], R = rangeOf(q), errOf = {}, s0 = [...G.stack];
    if (new Set(H.inHand.map(i => H.guess[i])).size < H.inHand.length) hs.dup++; /* mindestens zwei Bots mit derselben Zahl */
    H.inHand.forEach(i => {
      const g = H.guess[i];
      if (R) { out.n++; if (outside(g, R)) { out.bad++; if (out.ex.length < 5) out.ex.push(`${q.id} [${R.L}, ${R.U}] Stufe ${players[i].b}: ${g}`); } }
      errOf[i] = relErr(g, R, H.ans); errs[players[i].b].push(errOf[i]);
      const pe = pctErr(g, q, H.ans, R); if (pe) pcs[players[i].b].push(pe);
    });
    /* (a) dieselben Bots ohne Tipps (k = 0, nur p): zeigt die Streuung je Stufe, wenn die Tipps nichts erzwingen; nur neue app.js */
    if (k0 && R) H.inHand.forEach(i => { const pe = pctErr(botGuess(players[i].b, q, 0), q, H.ans, { L: q.p[0], U: q.p[1] }); if (pe) pcs0[players[i].b].push(pe); });
    let raises = 0, guard = 0;
    startRound(1);
    for (;;) {
      if (++guard > 5000) throw new Error("Endlosschleife in Hand " + hs.n);
      while (H.stage === "bet") {
        const i = H.turn, curB = H.cur, toCall = H.cur - H.bet[i], st = G.stack[i];
        if (++guard > 5000) throw new Error("Endlosschleife in Hand " + hs.n);
        botAct(i);
        const kind = H.folded[i] ? "fold" : H.cur > curB ? "raise" : "call";
        if (kind === "raise") raises++;
        recs.push({ lv: players[i].b, ph: phase, toCall, st, kind, rel: errOf[i] });
      }
      if (H.stage === "done") break;
      if (phase < 3) { phase++; startRound(phase + 1); continue; }
      if (H.inHand.filter(live).length > 1) hs.showdown++;
      H.won = settle(); break;
    }
    H.inHand.forEach(i => { const nn = net[players[i].b]; nn[0] += G.stack[i] - s0[i]; nn[1]++; });
    hs.n++; hs.raises += raises; hs.maxRaises = Math.max(hs.maxRaises, raises);
    dealer = nextSeat(dealer, i => G.stack[i] > 0);
  }
  return { recs, errs, pcs, pcs0, out, net, hs };
}

function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rng = mulberry32(SEED);
const body = `let players=[],G=null,H=null,phase=0,dealer=0,startChips=1000,Q=[],order=[],qi=0,raising=false;
const Math=Object.assign(Object.create(globalThis.Math),{random:rng});
const client=()=>false,haptic={tap(){}},startTimer=()=>{},renderPlay=()=>{};
function roundDone(){H.turn=-1;H.stage="reveal"}
function foldWin(){H.won=settle();H.stage="done"}
${parts.join("\n")}
return {driver:${driver.toString()},botGuess,parseAnswer};`;
const sim = new Function("rng", body)(rng);
const all = JSON.parse(fs.readFileSync(path.join(root, "questions", "questions.json"), "utf8"));
const LV = { 1: "Anfänger", 2: "Mittel", 3: "Profi" };

if (PROBE) { /* Einzelfrage: viele Schätzungen je Stufe und Sprache */
  const lines = [`Probe ${PROBE}  app=${path.relative(root, APP) || APP}  je Stufe und Sprache ${PN} Schätzungen  Seed=${SEED}`];
  let bad = 0;
  for (const q of all.filter(x => x.id === PROBE)) {
    const R = rangeOf(q);
    lines.push(`${q.lang}: ${q.q}  Antwort ${q.a}  [L,U] = [${R.L}, ${R.U}]`);
    for (const lv of [1, 2, 3]) {
      let mn = Infinity, mx = -Infinity, b = 0, fut = 0;
      for (let n = 0; n < PN; n++) { const g = sim.botGuess(lv, q); mn = Math.min(mn, g); mx = Math.max(mx, g); if (outside(g, R)) b++; if (g > new Date().getFullYear()) fut++; }
      bad += b; lines.push(`  ${LV[lv].padEnd(9)} Min ${mn}  Max ${mx}  außerhalb ${b}  in der Zukunft ${fut}`);
    }
  }
  console.log(lines.join("\n")); process.exit(bad ? 1 : 0);
}

const qs = LANG === "all" ? all : all.filter(q => q.lang === LANG);
const { recs, errs, pcs, pcs0, out: ov, net, hs } = sim.driver({ hands: HANDS, rng, qs, rangeOf, relErr, outside, pctErr });

/* Auswertung */
const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const avg = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);
const med_ = { 1: med(errs[1]), 2: med(errs[2]), 3: med(errs[3]) };
const bad = r => r.rel > med_[r.lv], weak = r => r.rel > .25; /* schwache Hand: mehr als ein Viertel der Breite von [L,U] daneben */
const pct = (a, b) => b ? (100 * a / b).toFixed(1).padStart(5) + "%" : "    – ";
const rate = (rs, f) => { const d = rs.filter(r => r.toCall > 0); return [d.filter(f).length, d.length]; };
const out = [];
out.push(`Bot-Simulation  app=${path.relative(root, APP) || APP}  Hände=${HANDS}  Seed=${SEED}  Fragen=${qs.length} (${LANG})  Entscheidungen=${recs.length}`);
out.push(`Schätzungen außerhalb [L,U] oder gegen eine Tipp-Bedingung: ${ov.bad} von ${ov.n}${ov.ex.length ? "  z. B. " + ov.ex.join(" | ") : ""}`);
out.push(`Fehler = Abstand zur Antwort / Breite von [L,U] (bereichsbezogen, 0 = getroffen).`);
out.push(`Stufe     Fehler Ø  Median  Chips Ø je Hand`);
for (const lv of [1, 2, 3]) out.push(`${LV[lv].padEnd(9)} ${avg(errs[lv]).toFixed(3).padStart(8)}  ${med_[lv].toFixed(3).padStart(6)}  ${(net[lv][0] / (net[lv][1] || 1)).toFixed(1).padStart(15)}`);
out.push(`\nAbweichung in Prozent der richtigen Antwort (Jahresfragen: in Prozent des Abstands bis heute, mind. 10 Jahre). Volltreffer = unter 2 %.`);
out.push(`Stufe     Abw. Ø  Median  Volltreffer  Schätzungen  | ohne Jahre: Ø  Median  Volltr.  | Jahre: Ø  Median  Volltr.`);
const pRow = a => { const v = a.map(x => x.p); return [avg(v).toFixed(1).padStart(5) + "%", (v.length ? med(v) : 0).toFixed(1).padStart(5) + "%", pct(v.filter(x => x < 2).length, v.length)]; };
for (const lv of [1, 2, 3]) {
  const [a, m, h] = pRow(pcs[lv]), [a1, m1, h1] = pRow(pcs[lv].filter(x => !x.yr)), [a2, m2, h2] = pRow(pcs[lv].filter(x => x.yr));
  out.push(`${LV[lv].padEnd(9)} ${a}  ${m}  ${h.padStart(11)}  ${String(pcs[lv].length).padStart(11)}  |      ${a1}  ${m1}   ${h1}  |   ${a2}  ${m2}   ${h2}`);
}
out.push(`Nach Spielraum: wie weit [L,U] nach allen drei Tipps überhaupt von der Antwort weg reicht (in %, wie oben).`);
out.push(`Stufe     Spielraum   Abw. Ø  Median  Volltreffer  Schätzungen`);
for (const lv of [1, 2, 3]) for (const [nm, f] of [["unter 10 %", x => x.room < 10], ["10–30 %", x => x.room >= 10 && x.room < 30], ["ab 30 %", x => x.room >= 30]]) {
  const s = pcs[lv].filter(f), [a, m, h] = pRow(s);
  out.push(`${LV[lv].padEnd(9)} ${nm.padEnd(10)}  ${a}  ${m}  ${h.padStart(11)}  ${String(s.length).padStart(11)}`);
}
/* Getrennt: (a) vor dem ersten Tipp = Schätzung ohne Tipps (k = 0); (b) nach allen Tipps = echte Schätzung, aufgeteilt danach, ob [L,U] ±10 % überhaupt zulässt */
out.push(`\nGetrennt: (a) vor dem ersten Tipp (Bot schätzt nur mit p, ohne Tipps), (b) nach allen Tipps (echte Schätzung im Spiel).`);
const qRoom = qs.map(q => { const a = sim.parseAnswer(q), R = rangeOf(q), pe = a && R && pctErr(a.lo, q, a, R); return pe ? pe.room : null; }).filter(x => x != null);
out.push(`Fragen mit erlaubtem Bereich nach allen Tipps enger als ±10 %: ${pct(qRoom.filter(x => x < 10).length, qRoom.length).trim()} (enger als ±2 %: ${pct(qRoom.filter(x => x < 2).length, qRoom.length).trim()}) von ${qRoom.length}.`);
out.push(`Stufe     Teil                          Abw. Ø  Median  Volltreffer  Schätzungen`);
for (const lv of [1, 2, 3]) for (const [nm, s] of [["(a) vor dem ersten Tipp", pcs0[lv]], ["(b) nach allen Tipps, gesamt", pcs[lv]], ["(b) Bereich lässt ±10 % zu", pcs[lv].filter(x => x.room >= 10)], ["(b) Bereich enger als ±10 %", pcs[lv].filter(x => x.room < 10)]]) {
  if (!s.length) { out.push(`${LV[lv].padEnd(9)} ${nm.padEnd(28)}  nicht messbar (alte app.js ohne k)`); continue; }
  const [a, m, h] = pRow(s); out.push(`${LV[lv].padEnd(9)} ${nm.padEnd(28)}  ${a}  ${m}  ${h.padStart(11)}  ${String(s.length).padStart(11)}`);
}
/* Enger Bereich: welcher Anteil des Spielraums genutzt wird (Abweichung / größte mögliche Abweichung), 1 = genau auf dem Rand */
out.push(`Enger Bereich (unter ±10 %): genutzter Anteil des Spielraums (Abweichung geteilt durch die größte erlaubte), Median / Anteil genau auf dem Rand.`);
for (const lv of [1, 2, 3]) {
  const sh = pcs[lv].filter(x => x.room < 10 && x.room > 0).map(x => x.p / x.room);
  out.push(`${LV[lv].padEnd(9)} ${(sh.length ? med(sh) : 0).toFixed(2).padStart(5)}  ${pct(sh.filter(x => x > .999).length, sh.length)}  (${sh.length})`);
}
out.push(`\nFold-Rate = Folds je Entscheidung mit Einsatz zum Mitgehen. Raise = Erhöhungen je Entscheidung (inkl. Check).`);
out.push(`gut/schlecht = bessere/schlechtere Hälfte der Schätzungen der Stufe nach Fehler. Bluff = Raise-Anteil bei schwacher Hand (Fehler > 0,25).`);
out.push(`Stufe     Phase  Entsch.(Einsatz)  Fold   Fold gut  Fold schlecht  Raise   Bluff`);
const fold = r => r.kind === "fold";
for (const lv of [1, 2, 3]) for (let ph = 0; ph < 4; ph++) {
  const rs = recs.filter(r => r.lv === lv && r.ph === ph), [fa, fn] = rate(rs, fold);
  const [ga, gn] = rate(rs.filter(r => !bad(r)), fold), [ba, bn] = rate(rs.filter(bad), fold);
  const w = rs.filter(weak);
  out.push(`${LV[lv].padEnd(9)} ${String(ph).padStart(5)}  ${String(fn).padStart(16)}  ${pct(fa, fn)} ${pct(ga, gn).padStart(9)} ${pct(ba, bn).padStart(14)} ${pct(rs.filter(r => r.kind === "raise").length, rs.length)} ${pct(w.filter(r => r.kind === "raise").length, w.length)}`);
}
out.push(`\nJe Stufe über alle Phasen:`);
out.push(`Stufe     Fold vor Tipp 1  Raise gesamt  Bluff gesamt  Bluff je Entsch.`);
for (const lv of [1, 2, 3]) {
  const rs = recs.filter(r => r.lv === lv), [fa, fn] = rate(rs.filter(r => r.ph === 0), fold), w = rs.filter(weak), wr = w.filter(r => r.kind === "raise").length;
  out.push(`${LV[lv].padEnd(9)} ${pct(fa, fn).padStart(15)}  ${pct(rs.filter(r => r.kind === "raise").length, rs.length).padStart(12)}  ${pct(wr, w.length).padStart(12)}  ${pct(wr, rs.length).padStart(16)}`);
}
out.push(`\nPhase 0 nach Einsatzhöhe (Mitgehen im Verhältnis zum eigenen Stack):`);
out.push(`Stufe     normal (<=15%)  Entsch.   hoch (>40%)  Entsch.`);
for (const lv of [1, 2, 3]) {
  const rs = recs.filter(r => r.lv === lv && r.ph === 0 && r.toCall > 0);
  const nm = rs.filter(r => r.toCall <= .15 * r.st), hi = rs.filter(r => r.toCall > .4 * r.st);
  out.push(`${LV[lv].padEnd(9)} ${pct(nm.filter(fold).length, nm.length).padStart(14)}  ${String(nm.length).padStart(7)}  ${pct(hi.filter(fold).length, hi.length).padStart(11)}  ${String(hi.length).padStart(7)}`);
}
/* Gleiche Zahlen (#32: wirkte wie kopiert): je Frage und Stufe 3 Schätzungen, Anteil „alle drei gleich“ und „mindestens zwei gleich“ */
out.push(`\nGleiche Zahlen: Hände mit mindestens zwei gleichen Bot-Schätzungen ${(100 * hs.dup / hs.n).toFixed(1)}%. Je Frage und Stufe 3 Schätzungen:`);
out.push(`Stufe     alle drei gleich  mind. zwei gleich  Fragen`);
for (const lv of [1, 2, 3]) {
  let a3 = 0, a2 = 0;
  for (const q of qs) { const g = [0, 1, 2].map(() => sim.botGuess(lv, q)), n = new Set(g).size; if (n === 1) a3++; if (n < 3) a2++; }
  out.push(`${LV[lv].padEnd(9)} ${pct(a3, qs.length).padStart(16)}  ${pct(a2, qs.length).padStart(17)}  ${String(qs.length).padStart(6)}`);
}
out.push(`\nSpielfluss: Showdown in ${(100 * hs.showdown / hs.n).toFixed(1)}% der Hände, Erhöhungen je Hand Ø ${(hs.raises / hs.n).toFixed(2)}, Maximum ${hs.maxRaises} in einer Hand.`);
console.log(out.join("\n"));
process.exit(ov.bad ? 1 : 0);
