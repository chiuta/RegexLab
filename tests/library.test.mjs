// RegexLab 2.4.0 — Biblioteca: cazuri pozitive/negative pentru e-mail, telefon RO, CNP, IBAN (RO și internațional), cod poștal;
// descrieri în 8 limbi; încărcarea unui tipar din bibliotecă în tester. Rulare: node tests/library.test.mjs
import {createRequire} from "module"; import path from "path"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const FILE = "file://" + path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "index.html");
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({serviceWorkers: "block"}); const net = []; await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e))); await p.goto(FILE); await p.waitForTimeout(800);
let f = 0; const ck = (n, c, x) => { console.log((c ? "  ok  " : "FAIL  ") + n + (c ? "" : " -> " + JSON.stringify(x))); if (!c) f++; };
const LANGS = ["en", "ro", "fr", "it", "es", "pt", "de", "hu"];
const items = await p.evaluate(() => RLLibrary.flatMap(c => c.items).map(i => ({re: i.re, flags: i.flags, name: i.name, desc: i.desc, chk: i.chk || null})));
ck("biblioteca are ≥ 20 de tipare", items.length >= 20, items.length);
ck("toate tiparele compilează", items.every(i => { try { new RegExp(i.re, i.flags); return true; } catch (e) { return false; } }));
ck("nume și descriere în 8 limbi, fără goluri", items.every(i => LANGS.every(l => i.name[l] && i.desc[l])), items.filter(i => !LANGS.every(l => i.name[l] && i.desc[l])).map(i => i.name.en));
const find = n => items.find(i => i.name.en === n);
const run = (i, t) => [...t.matchAll(new RegExp(i.re, i.flags.includes("g") ? i.flags : i.flags + "g"))].map(m => m[0]);
const cases = [
  ["Email address", ["ana@example.org", "a.b+c@mail.example.ro"], ["fără-arond.example.org", "@example.org"]],
  ["Romanian phone", ["0722 123 456", "+40722123456", "0722.123.456"], ["0622123456", "072212"]],
  ["Romanian postal code (6 digits)", ["010011", "400001"], ["12345", "1234567"]],
  ["IBAN (international)", ["GB82 WEST 1234 5698 7654 32", "DE89370400440532013000", "RO49AAAA1B31007593840000"], ["GB82", "hello world"]],
  ["Romanian IBAN", ["RO49AAAA1B31007593840000"], ["DE89370400440532013000"]],
];
for (const [n, pos, neg] of cases) {
  const it = find(n); if (!it) { ck("există tiparul " + n, false); continue; }
  for (const x of pos) ck(n + ": potrivește «" + x + "»", run(it, "x " + x + " y").some(m => m.replace(/\s/g, "") === x.replace(/\s/g, "") || m.trim() === x), run(it, "x " + x + " y"));
  for (const x of neg) ck(n + ": NU potrivește «" + x + "»", run(it, "x " + x + " y").length === 0, run(it, "x " + x + " y"));
}
// verificarea mod 97 pe IBAN internațional: unul bun, unul cu cifră schimbată
await p.click('#tabs button[data-tab="library"]'); await p.fill("#subject", "GB82 WEST 1234 5698 7654 32 și GB82 WEST 1234 5698 7654 33");
const out = await p.evaluate(() => { const bt = [...document.querySelectorAll('.lib-item')].find(e => /IBAN \(international\)/.test(e.textContent)).querySelector('.chkbtn'); bt.click(); return bt.parentNode.querySelector('.chkout').textContent; });
ck("IBAN internațional: 1 valid / 1 invalid", out.startsWith("1 ") && out.includes("/ 1 "), out);
// încărcarea unui tipar în tester
await p.evaluate(() => { [...document.querySelectorAll('.lib-item')].find(e => /postal code/.test(e.textContent)).click(); }); await p.waitForTimeout(150);
const loaded = await p.evaluate(() => (document.getElementById('pattern') || document.querySelector('#re,#regex')).value);
ck("clic pe tipar îl încarcă în câmpul de expresie", loaded === "\\b\\d{6}\\b", loaded);
ck("nicio cerere de rețea", net.length === 0, net); ck("fără erori de pagină", errs.length === 0, errs);
await b.close(); console.log(f ? "EȘEC" : "TOATE OK"); process.exit(f ? 1 : 0);
