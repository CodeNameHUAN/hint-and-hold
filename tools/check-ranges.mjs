/* Prüfskript für die Zahlenbereiche der Tipps (p = plausibler Bereich, hb = drei Bereiche je Tipp).
   Die Zahlen werden wie im Spiel gelesen: numIn/parseAnswer werden zur Laufzeit aus app.js ausgeschnitten.
   Aufruf:
     node tools/check-ranges.mjs --print <von> <bis>   Arbeitsvorlage: DE-ids der sortierten id-Liste (Index von..bis)
     node tools/check-ranges.mjs --check <bereiche.json>  Beschriftungsdatei prüfen {"<id>":{"p":[lo,hi],"hb":[[lo,hi]x3]}}
     node tools/check-ranges.mjs                       questions.json selbst prüfen (p/hb an jedem Eintrag, DE = EN)
   Regeln: Zahlen endlich oder null (null = offen), lo <= hi, Antwort (bei Bereichen ganz) in p und in jedem hb,
   Tipp-Bedingung als 3. Element eines hb ({m, r} Rest bei Teilung, {q} Quersumme) gültig und von der Antwort erfüllt,
   Jahresfragen nie über 2026, keine unbekannten ids. Exit 1 bei Verstößen. Optional: --app <app.js>. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const opt = n => { const i = argv.indexOf("--" + n); return i >= 0 ? i : -1; };
const appFile = opt("app") >= 0 ? path.resolve(argv[opt("app") + 1]) : path.join(root, "app.js");
const src = fs.readFileSync(appFile, "utf8");
const i0 = src.indexOf("function numIn("), i1 = src.indexOf("function parseGuess(", i0);
if (i0 < 0 || i1 < 0) throw new Error("numIn/parseAnswer in app.js nicht gefunden");
const parseAnswer = new Function(src.slice(i0, i1) + "\nreturn parseAnswer;")();

const qs = JSON.parse(fs.readFileSync(path.join(root, "questions", "questions.json"), "utf8"));
const ids = [...new Set(qs.map(q => q.id))].sort();
const byId = {}; for (const q of qs) (byId[q.id] ||= {})[q.lang] = q;
const isYear = q => { const a = parseAnswer(q); return !!a && a.lo === a.hi && Number.isInteger(a.lo) && ((!a.unit && /^(In welchem Jahr|Welches Jahr|Wann|In which year|Which year|What year|When)/i.test(q.q)) || /Chr\./.test(a.unit)); };

/* ---- Prüfung eines Eintrags {p, hb} gegen die Frage; liefert Liste von Meldungen ---- */
const okNum = v => v === null || (typeof v === "number" && Number.isFinite(v));
/* Tipp-Bedingung (3. Element eines hb-Bereichs): {m, r} = Rest r bei Teilung durch m, {q} = Quersumme; wie bFits in app.js */
const fits = (v, c) => {
  if (c.m) { const k = (v - (c.r || 0)) / c.m; if (Math.abs(k - Math.round(k)) > 1e-6) return false; }
  return c.q == null || (Number.isInteger(v) && [...String(Math.abs(v))].reduce((s, d) => s + +d, 0) === c.q);
};
function checkCond(c, name, a, errs) {
  const bad = m => errs.push(`${name}: Bedingung ${JSON.stringify(c)} ${m}`);
  if (!c || typeof c !== "object" || Array.isArray(c) || !Object.keys(c).length || Object.keys(c).some(k => !["m", "r", "q"].includes(k))) return bad("ist kein Objekt aus m, r, q");
  if (c.m !== undefined && !(typeof c.m === "number" && c.m > 0 && Number.isFinite(c.m))) return bad("m muss eine Zahl > 0 sein");
  if (c.r !== undefined && !(c.m !== undefined && typeof c.r === "number" && c.r >= 0 && c.r < c.m)) return bad("r braucht m und 0 <= r < m");
  if (c.q !== undefined && !(Number.isInteger(c.q) && c.q > 0)) return bad("q muss eine ganze Zahl > 0 sein");
  if (!a) return;
  const step = c.m || 1, k0 = Math.ceil((a.lo - (c.r || 0)) / step - 1e-9);
  let ok = false; /* Antwort (bei Bereichen: ein Wert darin) muss die Bedingung erfüllen */
  for (let k = k0; !ok && (c.r || 0) + k * step <= a.hi + 1e-9 && k - k0 < 1e6; k++) ok = fits(+((c.r || 0) + k * step).toFixed(6), c);
  if (!ok) bad(`passt nicht zur Antwort ${a.lo === a.hi ? a.lo : a.lo + ".." + a.hi}`);
}
function checkRange(r, name, errs, a) {
  if (Array.isArray(r) && r.length === 3 && name.startsWith("hb")) { checkCond(r[2], name, a, errs); r = r.slice(0, 2); }
  if (!Array.isArray(r) || r.length !== 2 || !r.every(okNum)) { errs.push(`${name} ist kein [lo, hi] aus Zahlen/null: ${JSON.stringify(r)}`); return false; }
  if (r[0] !== null && r[1] !== null && r[0] > r[1]) { errs.push(`${name}: lo > hi (${r[0]} > ${r[1]})`); return false; }
  return true;
}
function checkEntry(id, e, errs) {
  const q = (byId[id] || {}).de || (byId[id] || {}).en, a = parseAnswer(q), yr = isYear(q);
  if (!e || typeof e !== "object") { errs.push(`${id}: Eintrag fehlt oder ist kein Objekt`); return; }
  const E = m => errs.push(`${id}: ${m}`), tmp = [];
  const rs = [["p", e.p]];
  if (!Array.isArray(e.hb) || e.hb.length !== 3) E("hb ist nicht genau 3 Bereiche lang");
  else e.hb.forEach((r, k) => rs.push([`hb[${k}]`, r]));
  for (const [nm, r] of rs) {
    if (!checkRange(r, nm, tmp, a)) continue;
    if (!a) continue;
    if (r[0] !== null && r[0] > a.lo) tmp.push(`${nm}: Antwort ${a.lo} liegt unter lo ${r[0]}`);
    if (r[1] !== null && r[1] < a.hi) tmp.push(`${nm}: Antwort ${a.hi} liegt über hi ${r[1]}`);
    if (yr && r[1] !== null && r[1] > 2026) tmp.push(`${nm}: Jahresfrage, hi ${r[1]} > 2026`);
  }
  if (e.p && Array.isArray(e.p) && e.p.some(v => v === null)) tmp.push("p: darf nicht offen (null) sein");
  if (yr && Array.isArray(e.p) && e.p[1] === null) { /* oben gemeldet */ }
  tmp.forEach(m => E(m));
}

const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
const fmtN = v => v === null || v === undefined ? "-" : String(v);
let errs = [];

if (opt("print") >= 0) {
  const von = +argv[opt("print") + 1], bis = +argv[opt("print") + 2];
  if (!Number.isInteger(von) || !Number.isInteger(bis)) { console.error("Aufruf: --print <von> <bis>"); process.exit(2); }
  for (let k = von; k <= Math.min(bis, ids.length - 1); k++) {
    const id = ids[k], d = byId[id].de, en = byId[id].en, a = parseAnswer(d);
    const num = a ? (a.lo === a.hi ? fmtN(a.lo) : `${a.lo}..${a.hi}`) + (a.unit ? " " + a.unit : "") + (a.neg ? " (negativ)" : "") : "?";
    console.log(`[${k}] ${id} d${d.difficulty}${isYear(d) ? " JAHR" : ""} | ${d.q} | a="${d.a}" -> ${num}`);
    d.h.forEach((t, j) => console.log(`   ${j + 1} DE: ${t}\n     EN: ${en ? en.h[j] : "?"}`));
  }
  process.exit(0);
}

if (opt("check") >= 0) {
  const f = argv[opt("check") + 1];
  if (!f) { console.error("Aufruf: --check <bereiche.json>"); process.exit(2); }
  const data = JSON.parse(fs.readFileSync(path.resolve(f), "utf8"));
  for (const id of Object.keys(data)) {
    if (!byId[id]) { errs.push(`${id}: unbekannte id`); continue; }
    checkEntry(id, data[id], errs);
  }
  console.log(`${Object.keys(data).length} ids geprüft, ${errs.length} Verstöße`);
} else {
  /* questions.json selbst: p/hb an jedem Eintrag, DE und EN je id gleich */
  let n = 0;
  for (const id of ids) {
    const de = byId[id].de, en = byId[id].en;
    if (!de || !en) { errs.push(`${id}: ${de ? "EN" : "DE"}-Eintrag fehlt`); continue; }
    for (const q of [de, en]) if (q.p === undefined || q.hb === undefined) errs.push(`${id}/${q.lang}: p oder hb fehlt`);
    if (de.p === undefined || de.hb === undefined) continue;
    n++;
    if (!same(de.p, en.p) || !same(de.hb, en.hb)) errs.push(`${id}: DE und EN haben unterschiedliche Bereiche`);
    checkEntry(id, { p: de.p, hb: de.hb }, errs);
  }
  console.log(`${n}/${ids.length} ids mit Bereichen, ${errs.length} Verstöße`);
}
errs.slice(0, 200).forEach(m => console.log("FEHLER " + m));
if (errs.length > 200) console.log(`... und ${errs.length - 200} weitere`);
process.exit(errs.length ? 1 : 0);
