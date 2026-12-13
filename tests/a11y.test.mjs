// RegexLab — accesibilitate (tab ARIA + tastatură, dialog Despre, temă) și „copiază ca JSON”.
// Rulare: node tests/a11y.test.mjs [index.html]
import {createRequire} from "module"; import path from "path"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = "file://" + path.resolve(process.argv[2] || path.join(HERE, "..", "index.html"));
let fails = 0, passes = 0; const check = (n, c, x) => { c ? (passes++, console.log("  ok  " + n)) : (fails++, console.log("FAIL  " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : ""))); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const LANGS = ["en", "ro", "fr", "it", "es", "pt", "de", "hu"];
async function open(lang) {
  const ctx = await b.newContext({serviceWorkers: "block", viewport: {width: 1280, height: 900}, permissions: ["clipboard-read", "clipboard-write"]}); await ctx.route(/^https?:/, r => r.abort());
  const p = await ctx.newPage(); p.__e = []; p.on("pageerror", e => p.__e.push(String(e))); await p.goto(FILE); await p.waitForTimeout(600);
  if (lang !== "en") { await p.selectOption("#langSel", lang); await p.waitForTimeout(150); }
  return {ctx, p};
}
{
  const {ctx, p} = await open("en");
  check("tablist are rol", await p.getAttribute("#tabs", "role") === "tablist");
  check("tab activ: aria-selected=true, tabindex 0", await p.evaluate(() => { const t = document.querySelector('#tabs [data-tab=matches]'); return t.getAttribute("role") === "tab" && t.getAttribute("aria-selected") === "true" && t.tabIndex === 0; }));
  check("tab inactiv: tabindex -1", await p.evaluate(() => document.querySelector('#tabs [data-tab=code]').tabIndex === -1));
  check("tabpanel legat prin aria-labelledby", await p.evaluate(() => { const pn = document.getElementById("pane-matches"); return pn.getAttribute("role") === "tabpanel" && document.getElementById(pn.getAttribute("aria-labelledby")) === document.getElementById("tab-matches"); }));
  await p.focus("#tab-matches"); await p.keyboard.press("ArrowRight");
  check("ArrowRight activează fila următoare", await p.evaluate(() => document.activeElement.id === "tab-explain" && document.getElementById("pane-explain").classList.contains("on")));
  await p.keyboard.press("End");
  check("End -> ultima filă", await p.evaluate(() => document.activeElement.dataset.tab === "cheat"));
  await p.keyboard.press("ArrowRight");
  check("ArrowRight din ultima revine la prima", await p.evaluate(() => document.activeElement.dataset.tab === "matches"));
  check("Themă: aria-pressed prezent", ["true", "false"].includes(await p.getAttribute("#themeBtn", "aria-pressed")));
  await p.focus("#aboutBtn"); await p.keyboard.press("Enter");
  check("Despre: focus pe butonul de închidere", await p.evaluate(() => document.activeElement.id === "closeModal"));
  await p.keyboard.press("Tab"); await p.keyboard.press("Tab"); await p.keyboard.press("Tab"); await p.keyboard.press("Tab"); await p.keyboard.press("Tab");
  check("Despre: focusul rămâne în dialog", await p.evaluate(() => document.getElementById("aboutModal").contains(document.activeElement)));
  await p.keyboard.press("Escape");
  check("Despre: Esc închide și întoarce focusul la buton", await p.evaluate(() => !document.getElementById("aboutModal").classList.contains("on") && document.activeElement.id === "aboutBtn"));
  await p.fill("#pattern", "(?<w>[a-z]+)(\\d)?"); await p.fill("#subject", "ab1 cd"); await p.waitForTimeout(500);
  await p.click("#copyJsonBtn"); await p.waitForTimeout(200);
  const js = JSON.parse(await p.evaluate(() => navigator.clipboard.readText()));
  check("JSON: 2 potriviri, index/lungime", js.length === 2 && js[0].match === "ab1" && js[0].index === 0 && js[0].length === 3 && js[1].index === 4, js);
  check("JSON: grupuri numite și null pentru grup absent", js[0].named.w === "ab" && js[1].groups[1] === null, js);
  check("fără erori JS", p.__e.length === 0, p.__e);
  await ctx.close();
}
for (const l of LANGS) {
  const {ctx, p} = await open(l);
  await p.fill("#subject", "Abc 12"); await p.waitForTimeout(500);
  const r = await p.evaluate(() => ({lbl: document.getElementById("tabs").getAttribute("aria-label"), btn: document.getElementById("copyJsonBtn") && document.getElementById("copyJsonBtn").textContent}));
  check(l + ": aria-label pe tablist tradus", !!r.lbl && (l === "en" || r.lbl !== "Result tabs"), r);
  check(l + ": buton JSON tradus", !!r.btn && (l === "en" || !/copy as JSON/.test(r.btn)), r);
  await ctx.close();
}
await b.close(); console.log(`\n${passes} ok, ${fails} fail`); process.exit(fails ? 1 : 0);
