/* Bot-Simulation: misst, wie oft die Bots je Stufe und Tipp-Phase aussteigen, erhöhen und bluffen.
   Die Bot-Logik wird nicht nachgebaut, sondern zur Laufzeit aus app.js ausgeschnitten (botGuess, botStrength,
   botAct, Setzrunden, act, settle ...). So misst man vorher und nachher mit derselben Simulation.
   Aufruf:  node tools/bot-sim.mjs [--hands 1000] [--seed 1] [--app app.js]
   --app: andere app.js zum Vergleich (z. B. den Stand von origin/main als Datei). Ausgabe: Text auf stdout.
   Tische: 3 oder 4 Bots, alle drei Stufen vertreten, 1000 Chips Start, Fragen aus questions/questions.json (DE). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : d; };
const HANDS = +arg("hands", 1000), SEED = +arg("seed", 1), APP = path.resolve(arg("app", path.join(root, "app.js")));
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

/* Der Treiber läuft im selben Scope wie die ausgeschnittenen Teile (er sieht H, G, phase, botAct ...) */
function driver(o) {
  const { hands, rng, qs } = o, recs = [], errs = { 1: [], 2: [], 3: [] }, hs = { n: 0, showdown: 0, raises: 0, maxRaises: 0 };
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
    const errOf = {};
    H.inHand.forEach(i => { const a = H.ans, tr = Math.max(Math.abs((a.lo + a.hi) / 2), 1e-9); errOf[i] = dist(H.guess[i]) / tr; errs[players[i].b].push(errOf[i]); });
    let raises = 0, guard = 0;
    startRound(1);
    for (;;) {
      if (++guard > 5000) throw new Error("Endlosschleife in Hand " + hs.n);
      while (H.stage === "bet") {
        const i = H.turn, curB = H.cur, toCall = H.cur - H.bet[i], st = G.stack[i], n = H.inHand.filter(live).length;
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
    hs.n++; hs.raises += raises; hs.maxRaises = Math.max(hs.maxRaises, raises);
    dealer = nextSeat(dealer, i => G.stack[i] > 0);
  }
  return { recs, errs, hs };
}

function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rng = mulberry32(SEED);
const body = `let players=[],G=null,H=null,phase=0,dealer=0,startChips=1000,Q=[],order=[],qi=0,raising=false;
const Math=Object.assign(Object.create(globalThis.Math),{random:rng});
const client=()=>false,haptic={tap(){}},startTimer=()=>{},renderPlay=()=>{};
function roundDone(){H.turn=-1;H.stage="reveal"}
function foldWin(){H.won=settle();H.stage="done"}
${parts.join("\n")}
return ${driver.toString()};`;
const run = new Function("rng", body)(rng);
const qs = JSON.parse(fs.readFileSync(path.join(root, "questions", "questions.json"), "utf8")).filter(q => q.lang === "de");
const { recs, errs, hs } = run({ hands: HANDS, rng, qs });

/* Auswertung */
const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const med_ = { 1: med(errs[1]), 2: med(errs[2]), 3: med(errs[3]) };
const bad = r => r.rel > med_[r.lv], weak = r => r.rel > .25; /* schwache Hand: Schätzung mehr als 25 % daneben */
const pct = (a, b) => b ? (100 * a / b).toFixed(1).padStart(5) + "%" : "    – ";
const rate = (rs, f) => { const d = rs.filter(r => r.toCall > 0); return [d.filter(f).length, d.length]; };
const LV = { 1: "Anfänger", 2: "Mittel", 3: "Profi" };
const out = [];
out.push(`Bot-Simulation  app=${path.relative(root, APP) || APP}  Hände=${HANDS}  Seed=${SEED}  Entscheidungen=${recs.length}`);
out.push(`Fold-Rate = Folds je Entscheidung mit Einsatz zum Mitgehen. Raise = Erhöhungen je Entscheidung (inkl. Check).`);
out.push(`gut/schlecht = bessere/schlechtere Hälfte der eigenen Schätzungen der Stufe nach relativem Fehler. Bluff = Raise bei schwacher Hand (Schätzung >25 % daneben).`);
out.push(`Stufe     Phase  Entsch.(Einsatz)  Fold   Fold gut  Fold schlecht  Raise   Bluff`);
const fold = r => r.kind === "fold";
for (const lv of [1, 2, 3]) for (let ph = 0; ph < 4; ph++) {
  const rs = recs.filter(r => r.lv === lv && r.ph === ph), [fa, fn] = rate(rs, fold);
  const [ga, gn] = rate(rs.filter(r => !bad(r)), fold), [ba, bn] = rate(rs.filter(bad), fold);
  const w = rs.filter(weak);
  out.push(`${LV[lv].padEnd(9)} ${String(ph).padStart(5)}  ${String(fn).padStart(16)}  ${pct(fa, fn)} ${pct(ga, gn).padStart(9)} ${pct(ba, bn).padStart(14)} ${pct(rs.filter(r => r.kind === "raise").length, rs.length)} ${pct(w.filter(r => r.kind === "raise").length, w.length)}`);
}
out.push(`\nPhase 0 nach Einsatzhöhe (Mitgehen im Verhältnis zum eigenen Stack):`);
out.push(`Stufe     normal (<=15%)  Entsch.   hoch (>40%)  Entsch.`);
for (const lv of [1, 2, 3]) {
  const rs = recs.filter(r => r.lv === lv && r.ph === 0 && r.toCall > 0);
  const nm = rs.filter(r => r.toCall <= .15 * r.st), hi = rs.filter(r => r.toCall > .4 * r.st);
  out.push(`${LV[lv].padEnd(9)} ${pct(nm.filter(fold).length, nm.length).padStart(14)}  ${String(nm.length).padStart(7)}  ${pct(hi.filter(fold).length, hi.length).padStart(11)}  ${String(hi.length).padStart(7)}`);
}
out.push(`\nSpielfluss: Showdown in ${(100 * hs.showdown / hs.n).toFixed(1)}% der Hände, Erhöhungen je Hand Ø ${(hs.raises / hs.n).toFixed(2)}, Maximum ${hs.maxRaises} in einer Hand.`);
console.log(out.join("\n"));
