# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní · **Offline:** plně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Laboratoř regulárních výrazů: testování naživo, vysvětlení, nahrazování, ukázky kódu a knihovna vzorů, v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/RegexLab/

![Snímek obrazovky](screenshot.en.png)

## Co to je

RegexLab je nástroj pro psaní a testování regulárních výrazů JavaScriptu přímo v prohlížeči. Testovací text nikdy neopustí vaše zařízení. Rozhraní má osm jazyků (angličtina, rumunština, francouzština, italština, španělština, portugalština, němčina, maďarština); výchozí jazyk je angličtina.

## Funkce

- **Ladicí nástroj (2.0):** karta **Debugger** spouští instrumentovaný matcher a krok za krokem ukazuje pokusy, zachycení a zpětné prohledávání (backtracking) (tlačítka předchozí/další, posuvník, automatické přehrávání a „Další shoda“). Jde o zjednodušený model enginu JavaScriptu (příznaky `i m s`, prvních 400 znaků; bez lookbehind a `\p{…}`), používaný pouze pro vysvětlení. Pokud matcher překročí 50 000 kroků, zastaví se a ohlásí pravděpodobný katastrofický backtracking, s návrhy přepisu (`(a+)+` → `(a+)`, sloučená sousedící opakování, duplicitní alternativy; nápovědy pro překryvy), počtem kroků před/po na vašem textu a kontrolou ekvivalence na vašich vzorcích.
- **Vzor z příkladů (2.0):** na kartě **Tests** navrhne „Generate a pattern…“ vzor z řádků `+` a ověří jej proti řádkům `-`. Na kartě **Code** tabulka kompatibility upozorňuje na rozdíly oproti PCRE/PHP, Pythonu a RE2/Go.
- Pole vzoru (`/.../`), příznaky `g i m s u v y` (`u` a `v` se vzájemně vylučují), indikátor platnosti („platný“ / chyba), počet shod a doba provádění.
- Oblast **Test string** se zvýrazněním shod.
- Karta **Tests**: testovací případy, jeden na řádek — `+ text` musí odpovídat, `- text` nesmí; zobrazuje úspěch/neúspěch u každého případu a celkový součet (vyhodnocuje se ve stejném Web Workeru, se stejným časovým limitem).
- Statické (heuristické) varování před vnořenými kvantifikátory, dříve než dojde k vypršení časového limitu.
- Ukázky kódu přizpůsobují pojmenované skupiny pro Python/Go (`(?P<n>…)`) a přidávají poznámky, když syntaxe není dostupná (Go: bez lookaround/zpětných odkazů; Python: bez `\p{…}`; PHP: `\p{…}` vyžaduje modifikátor `u`).
- Sedm karet: **Matches** (shody a skupiny), **Explanation** (vysvětlení vzoru), **Replace** (nahrazení pomocí `$1`, `$2`, `$&`), **Code** (hotové ukázky k vložení pro JavaScript, Python, PHP, Go, Java, C# a Ruby), **Library** (22 hotových vzorů, v osmi jazycích), **Tests** (testovací případy) a **Reference** (tahák).
- Vyhodnocení probíhá ve Web Workeru s časovým limitem 1500 ms a varovnou zprávou o možném „katastrofickém backtrackingu“.
- Tlačítka **Copy regex**, **Copy link** (trvalý odkaz se vzorem, příznaky, textem a náhradou ve fragmentu `#` adresy URL) a **Reset**.
- Světlý / tmavý motiv (**Theme**), okno **About**.

## Uživatelská příručka

1. Otevřete stránku a vyberte jazyk z rozbalovací nabídky jazyka v záhlaví.
2. Napište vzor do horního pole a zaškrtněte požadované příznaky.
3. Vložte nebo napište text do **Test string**; výsledky se okamžitě objeví na kartě **Matches**.
4. Otevřete **Explanation** pro rozbor vzoru.
5. V **Replace** napište šablonu náhrady (`$1`, `$2`, `$&`) a přečtěte si výsledek.
6. V **Code** zkopírujte ukázku pro požadovaný jazyk tlačítkem ⧉.
7. V **Library** kliknutím na vzor jej načtete; v **Reference** najdete základní syntaxi.
8. **Copy link** vytvoří odkaz s aktuálním stavem; **Reset** vrátí výchozí příklad; **Esc** zavře okno About.

## Soukromí a síť

- **Místní úložiště (localStorage):** sedm klíčů `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Zůstávají pouze ve vašem prohlížeči.
- **Síť:** kód neobsahuje žádné síťové požadavky, externí skripty ani písma. Okno About obsahuje odkazy (Buy Me a Coffee, web, kontakt), které se otevřou pouze po kliknutí. Žádná analytika ani telemetrie.
- Odkaz vytvořený pomocí **Copy link** obsahuje vzor a testovací text v adrese URL; nesdílejte jej, pokud je text citlivý.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Novinky ve verzi 2.1.0 a co není implementováno (2026-10-27)

- **Generování kódu**: kromě JavaScriptu, Pythonu, PHP a Go nyní karta Code generuje ukázky pro **Java**, **C#** a **Ruby** (upravené escapování a příznaky; poznámky tam, kde se syntaxe liší). Ukázky pro Javu a Ruby byly ověřeny kompilací/spuštěním na příkladu s `\d`, uvozovkami a příznaky.
- **Knihovna běžných výrazů**: 7 nových vzorů v kategorii „Vývoj a web“ (UUID, sémantická verze SemVer — oficiální výraz ze semver.org, adresa MAC, 24hodinový čas, opakované slovo, odkaz v Markdownu, mezery na začátku/na konci); knihovna má nyní 22 vzorů. Každý byl otestován pozitivními i negativními vzorky.
- **Další dialekty (PCRE, Python, RE2/Go)**: zůstávají **tabulkou kompatibility a převody v ukázkách kódu**, nikoli skutečným spouštěním; engine je ten v prohlížeči (JavaScript). Skutečné spouštění PCRE/Python/RE2 by vyžadovalo enginy WebAssembly (stovky KB až MB, v rozporu se zásadou „bez závislostí“): **plánováno, neimplementováno**.
- **Upozornění na ReDoS**: už existovalo (heuristické varování + ladicí nástroj detekující katastrofický backtracking, limit 1,5 s).

## 2.2.0: Ukázka pro Perl a ověření generovaného kódu (2026-10-27)

- **Perl** přidán na kartu Code (`while ($text =~ m'…'flags) { print "$&\n"; }`; oddělovače s jednoduchými uvozovkami, aby se `$` a `@` ve vzoru nikdy neinterpolovaly; i/m/s mapovány, poznámky k `\d \w \s` u řetězců Unicode a k příznaku sticky). Texty nápovědy v 8 jazycích (fr/it/es/pt/de: strojový překlad).
- **Ověření ukázek skutečnými enginy** (`tests/codegen.test.mjs`): pro 9 vzorů se vygenerovaný kód Pythonu, PHP, Go, Javy, Ruby a Perlu spustí se skutečným interpretem/kompilátorem nainstalovaným zde a seznam shod se porovná s enginem JavaScriptu na stránce (117 kontrol, 52 skutečných spuštění, všechny shodné). Případy Go (RE2) s lookaround/zpětným odkazem se nespouštějí: test ověřuje, že ukázka upozorňuje, že se nepřeloží. **C# se nespouští** (není zde .NET) a ukázka pro Rust **nebyla přidána** (crate `regex` zde není k dispozici pro ověření).
- Tím se ověřuje *generovaný kód*, nikoli enginy uvnitř RegexLabu: **PCRE/Python/RE2 se na stránce stále nespouštějí** (vyžadovalo by to enginy WebAssembly; v rozporu se zásadou „bez závislostí“) — **plánováno, neimplementováno**.

## Historie / Seznam změn

### 2.2.0 — 2026-10-27 (předchozí: 2.1.0)

Ukázka pro Perl; test, který spouští generovaný kód ve skutečných interpretech. Spouštění PCRE/Python/RE2 na stránce zůstává plánované.

### 2.1.0 — 2026-10-27 (předchozí: 2.0.0)

Generování kódu pro Java/C#/Ruby; 7 nových vzorů v knihovně; dialekty PCRE/Python/RE2 zůstávají tabulkou kompatibility (skutečné spouštění plánováno).

### 2.0.0 — 2026-10-26

- Vizuální ladicí nástroj krok za krokem s návrhy přepisu proti ReDoS, generátor vzorů z příkladů `+`/`-` a poznámky o kompatibilitě (PCRE/PHP, Python, RE2/Go). Testy v `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Dotykové cíle alespoň 44 px na dotykových zařízeních (`pointer:coarse`); počítač beze změny.

### 1.2.8 — 2026-10-23

- Zpřísněná CSP: z `script-src` odstraněno `blob:` (Worker z `blob:` zůstává povolen přes `worker-src`).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.2.5 — 2026-10-22
- Limity délky pro vzor (10 000 znaků), testovací text (200 000), náhradu a testovací případy, s přeloženou zprávou: vložení 1 MB už stránku nezasekne (samotné hledání shod již běželo ve Web Workeru s časovým limitem).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22
- Mobil: malý text zvětšen na alespoň 12 px; tlačítko „kopírovat shody“ a odkaz v zápatí mají větší dotykové cíle (časový limit ReDoS ve Web Workeru už existoval).

### 1.2.2 — 2026-10-22
- Popisky polí a tlačítek pro čtečky obrazovky (regulární výraz, testovací řetězec, náhrada, testy, zavřít, jazyk, motiv) jsou nyní přeloženy a při změně jazyka se aktualizují.

### 1.2.1 — 2026-10-22
- Opravy překladů: titulek stránky a meta značky nyní sledují jazyk rozhraní; odstraněny zbylé texty ve špatném jazyce.

### 1.1.0 — 2026-10-14
- Záložní kopie a označení dat (fff-kit).

### 12. října 2026 — verze 1.0.0
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí průchod)
- Příznak `v` (unicodeSets: množinové operace, např. `[\p{L}--[a-z]]`); `u` a `v` se vzájemně vylučují a ukázky pro Python/PHP jej berou jako `u`. CSP: hash přepočítán.

### 11. října 2026 (druhý průchod)
- Karta **Tests** s případy `+`/`-`; heuristické varování před vnořenými kvantifikátory; ukázky pro Python/Go/PHP opraveny pro pojmenované skupiny a s poznámkami o kompatibilitě; nové texty ve všech 7 jazycích. CSP: hash přepočítán.

### 11. října 2026
- Přístupnost: hlavní obsah je zabalen do `<main>` (záhlaví a zápatí zůstávají samostatnými orientačními body); axe-core hlásí 0 porušení při 1280 a 360 px.
- CSP: `script-src` používá hash SHA-256 místo `'unsafe-inline'` (worker z `blob:` je stále povolen); ověřeno s aktivní CSP: hledání shod i worker fungují.

## Licence

MIT — viz soubor LICENSE.

## Audit

Audit: 2026-10-10 — tvrzení v README (žádné síťové požadavky, ukládání pouze do localStorage) odpovídají kódu; žádné `fetch`/CDN/WebSocket. Opravy kontrastu a ARIA.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Shrnutí

RegexLab je laboratoř regulárních výrazů v jediném souboru: hledání shod naživo se zvýrazněním, vysvětlení, nahrazování, ukázky kódu (JavaScript, Python, PHP, Go, Java, C#, Ruby), knihovna 22 vzorů a tahák, v 8 jazycích rozhraní. Hledání shod běží ve Web Workeru s časovým limitem 1,5 s. Stav se uchovává v localStorage; žádné síťové požadavky ani telemetrie. Licence MIT.
