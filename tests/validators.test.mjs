// RegexLab — validatori CNP/IBAN din Bibliotecă. Rulare: node tests/validators.test.mjs
import {createRequire} from "module"; import path from "path"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const FILE = "file://" + path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "index.html");
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({serviceWorkers: "block"}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e))); await p.goto(FILE); await p.waitForTimeout(800);
let f = 0; const ck = (n, c, x) => { console.log((c ? "  ok  " : "FAIL  ") + n + (c ? "" : " -> " + JSON.stringify(x))); if (!c) f++; };
// CNP sintetic cu cifră de control calculată: 1900101410012 din REGULI e exemplu din app; verificăm cu algoritmul independent
const w = [2,7,9,1,4,6,3,5,8,2,7,9]; const mk = d => { let s = 0; for (let i = 0; i < 12; i++) s += w[i] * +d[i]; let c = s % 11; if (c === 10) c = 1; return d + c; };
const good = mk("190010141001"), bad = good.slice(0, 12) + ((+good[12] + 1) % 10);
const r = await p.evaluate(([g, bd]) => [window.RLValidators.cnp(g), window.RLValidators.cnp(bd), window.RLValidators.cnp("123"), window.RLValidators.iban("GB82 WEST 1234 5698 7654 32"), window.RLValidators.iban("GB82 WEST 1234 5698 7654 33"), window.RLValidators.iban("DE89370400440532013000"), window.RLValidators.iban("x")], [good, bad]);
ck("CNP corect", r[0] === true, r); ck("CNP cifră greșită", r[1] === false, r); ck("CNP scurt", r[2] === false, r);
ck("IBAN GB valid", r[3] === true, r); ck("IBAN GB invalid", r[4] === false, r); ck("IBAN DE valid", r[5] === true, r); ck("IBAN gunoi", r[6] === false, r);
await p.click('#tabs button[data-tab="library"]'); await p.fill("#subject", good + " " + bad);
const out = await p.evaluate(() => { const b = document.querySelector('.chkbtn[data-chk="cnp"]'); b.click(); return b.parentNode.querySelector(".chkout").textContent; });
ck("buton verificare CNP: 1 valid / 1 invalid", out.startsWith("1 ") && out.includes("/ 1 "), out);
ck("fără erori de pagină", errs.length === 0, errs);
await b.close(); console.log(f ? "EȘEC" : "TOATE OK"); process.exit(f ? 1 : 0);
