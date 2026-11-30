# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Laboratórium regulárnych výrazov: testovanie naživo, vysvetlenia, nahrádzanie, útržky kódu a knižnica vzorov v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/RegexLab/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

RegexLab je nástroj na písanie a testovanie regulárnych výrazov JavaScriptu priamo v prehliadači. Testovací text nikdy neopustí vaše zariadenie. Rozhranie má osem jazykov (angličtina, rumunčina, francúzština, taliančina, španielčina, portugalčina, nemčina, maďarčina); predvolený jazyk je angličtina.

## Funkcie

- **Ladiaci nástroj (2.0):** karta **Debugger** spúšťa inštrumentovaný matcher a krok za krokom zobrazuje pokusy, zachytenia a návraty (backtracking) (tlačidlá predchádzajúci/nasledujúci, posuvník, automatické prehrávanie a „Next match“). Je to zjednodušený model enginu JavaScriptu (príznaky `i m s`, prvých 400 znakov; bez lookbehind a `\p{…}`), používaný iba na vysvetlenie. Ak matcher prekročí 50 000 krokov, zastaví sa a ohlási pravdepodobný katastrofický backtracking s návrhmi prepisu (`(a+)+` → `(a+)`, zlúčené susediace opakovania, duplicitné alternatívy; rady pre prekrytia), počtom krokov pred/po na vašom texte a kontrolou ekvivalencie na vašich vzorkách.
- **Vzor z príkladov (2.0):** v **Tests** položka „Generate a pattern…“ navrhne vzor z riadkov s `+` a overí ho voči riadkom s `-`. V **Code** tabuľka kompatibility upozorňuje na rozdiely oproti PCRE/PHP, Pythonu a RE2/Go.
- Pole vzoru (`/.../`), príznaky `g i m s u v y` (`u` a `v` sa navzájom vylučujú), indikátor platnosti („valid“ / chyba), počet zhôd a čas vykonania.
- Oblasť **Test string** so zvýrazňovaním zhôd.
- Karta **Tests**: testovacie prípady, jeden na riadok — `+ text` musí sedieť, `- text` nesmie; zobrazuje vyhovel/nevyhovel pre každý prípad a celkový súčet (vyhodnocuje sa v tom istom Web Worker, s rovnakým časovým limitom).
- Statické (heuristické) upozornenie na vnorené kvantifikátory, ešte pred dosiahnutím časového limitu.
- Útržky kódu prispôsobujú pomenované skupiny pre Python/Go (`(?P<n>…)`) a pridávajú poznámky, keď syntax nie je dostupná (Go: bez lookaround/spätných odkazov; Python: bez `\p{…}`; PHP: `\p{…}` vyžaduje modifikátor `u`).
- Sedem kariet: **Matches** (zhody a skupiny), **Explanation** (vysvetlenie vzoru), **Replace** (nahrádzanie s `$1`, `$2`, `$&`), **Code** (útržky pripravené na vloženie pre JavaScript, Python, PHP, Go, Java, C# a Ruby), **Library** (22 hotových vzorov v ôsmich jazykoch), **Tests** (testovacie prípady) a **Reference** (referenčný list).
- Vyhodnocovanie beží vo Web Worker s časovým limitom 1500 ms a výstražnou správou o možnom „catastrophic backtracking“.
- Tlačidlá **Copy regex**, **Copy link** (trvalý odkaz so vzorom, príznakmi, textom a náhradou vo fragmente URL za `#`) a **Reset**.
- Svetlá / tmavá téma (**Theme**), okno **About**.

## Používateľská príručka

1. Otvorte stránku a v rozbaľovacom zozname jazykov v záhlaví vyberte jazyk.
2. Zadajte vzor do horného poľa a zaškrtnite požadované príznaky.
3. Vložte alebo napíšte text do **Test string**; výsledky sa okamžite zobrazia na karte **Matches**.
4. Otvorte **Explanation** pre rozbor vzoru.
5. V **Replace** zadajte šablónu náhrady (`$1`, `$2`, `$&`) a prečítajte si výsledok.
6. V **Code** skopírujte útržok pre požadovaný jazyk tlačidlom ⧉.
7. V **Library** kliknite na vzor, aby sa načítal; v **Reference** nájdete základnú syntax.
8. **Copy link** vytvorí odkaz s aktuálnym stavom; **Reset** vráti predvolený príklad; **Esc** zatvorí okno About.

## Súkromie a sieť

- **Lokálne úložisko (localStorage):** sedem kľúčov `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Zostávajú iba vo vašom prehliadači.
- **Sieť:** kód neobsahuje žiadne sieťové požiadavky, externé skripty ani písma. Okno About obsahuje odkazy (Buy Me a Coffee, webová stránka, kontakt), ktoré sa otvoria iba po kliknutí. Žiadna analytika ani telemetria.
- Odkaz vytvorený tlačidlom **Copy link** obsahuje vzor a testovací text v URL; nezdieľajte ho, ak je text citlivý.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Novinky v 2.1.0 a čo nie je implementované (2026-10-27)

- **Generovanie kódu**: okrem JavaScriptu, Pythonu, PHP a Go karta Code teraz generuje útržky pre **Java**, **C#** a **Ruby** (únikové sekvencie a príznaky prispôsobené; poznámky tam, kde sa syntax líši). Útržky Java a Ruby boli overené kompiláciou/spustením na príklade s `\d`, úvodzovkami a príznakmi.
- **Knižnica bežných výrazov**: 7 nových vzorov v kategórii „Developer & web“ (UUID, sémantická verzia SemVer — oficiálny výraz zo semver.org, MAC adresa, 24-hodinový čas, opakované slovo, odkaz Markdown, medzery na začiatku/na konci); knižnica má teraz 22 vzorov. Každý bol otestovaný pozitívnymi a negatívnymi vzorkami.
- **Iné dialekty (PCRE, Python, RE2/Go)**: zostávajú **tabuľkou kompatibility a prevodmi v útržkoch kódu**, nie skutočným vykonávaním; engine je prehliadačový (JavaScript). Skutočné spúšťanie PCRE/Python/RE2 by vyžadovalo enginy WebAssembly (stovky KB až MB, v rozpore so zásadou „bez závislostí“): **plánované, neimplementované**.
- **Upozornenie na ReDoS**: už existovalo (heuristické upozornenie + ladiaci nástroj detegujúci katastrofický backtracking, limit 1,5 s).

## 2.2.0: útržok Perl a overenie vygenerovaného kódu (2026-10-27)

- **Perl** pridaný na kartu Code (`while ($text =~ m'…'flags) { print "$&\n"; }`; oddeľovače s jednoduchými úvodzovkami, aby sa `$` a `@` vo vzore nikdy neinterpolovali; i/m/s namapované, poznámky k `\d \w \s` pri reťazcoch Unicode a k príznaku sticky). Texty pomocníka v 8 jazykoch (fr/it/es/pt/de: strojový preklad).
- **Overenie útržkov skutočným enginom** (`tests/codegen.test.mjs`): pre 9 vzorov sa vygenerovaný kód Python, PHP, Go, Java, Ruby a Perl spúšťa skutočným interpretom/kompilátorom nainštalovaným tu a zoznam zhôd sa porovnáva s enginom JavaScriptu stránky (117 kontrol, 52 skutočných spustení, všetky rovnaké). Prípady Go (RE2) s lookaround/spätným odkazom sa nespúšťajú: test overuje, že útržok upozorní, že sa nepreloží. **C# sa nespúšťa** (tu nie je .NET) a útržok Rust **nebol pridaný** (crate `regex` tu nie je dostupný na overenie).
- Toto overuje *vygenerovaný kód*, nie enginy vo vnútri RegexLab: **PCRE/Python/RE2 sa na stránke stále nevykonávajú** (vyžadovalo by to enginy WebAssembly; v rozpore so zásadou „bez závislostí“) — **plánované, neimplementované**.

## História / Zoznam zmien

### 2.2.0 — 2026-10-27 (predchádzajúca: 2.1.0)

Útržok Perl; test, ktorý spúšťa vygenerovaný kód v skutočných interpretoch. Vykonávanie PCRE/Python/RE2 na stránke zostáva plánované.

### 2.1.0 — 2026-10-27 (predchádzajúca: 2.0.0)

Generovanie kódu pre Java/C#/Ruby; 7 nových vzorov knižnice; dialekty PCRE/Python/RE2 zostávajú tabuľkou kompatibility (skutočné vykonávanie plánované).

### 2.0.0 — 2026-10-26

- Vizuálny ladiaci nástroj krok za krokom s návrhmi prepisu proti ReDoS, generátor vzorov z príkladov `+`/`-` a poznámky o kompatibilite (PCRE/PHP, Python, RE2/Go). Testy v `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Dotykové ciele s veľkosťou aspoň 44 px na dotykových zariadeniach (`pointer:coarse`); stolný počítač bez zmeny.

### 1.2.8 — 2026-10-23

- Sprísnené CSP: z `script-src` odstránené `blob:` (Worker z `blob:` zostáva povolený cez `worker-src`).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu.

### 1.2.5 — 2026-10-22
- Limity dĺžky pre vzor (10 000 znakov), testovací text (200 000), náhradu a testovacie prípady, s preloženou správou: vloženie 1 MB už stránku nezamrazí (samotné porovnávanie už bežalo vo Web Worker s časovým limitom).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22
- Mobil: malý text zväčšený na aspoň 12 px; tlačidlo „copy matches“ a odkaz v päte majú väčšie plochy na ťuknutie (časový limit ReDoS vo Web Worker už bol).

### 1.2.2 — 2026-10-22
- Popisky polí a tlačidiel pre čítačky obrazovky (regulárny výraz, testovací reťazec, náhrada, testy, zavrieť, jazyk, téma) sú teraz preložené a aktualizujú sa pri zmene jazyka.

### 1.2.1 — 2026-10-22
- Opravy prekladov: názov stránky a meta značky teraz sledujú jazyk rozhrania; odstránené zvyšky textov v nesprávnom jazyku.

### 1.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 12. októbra 2026 — verzia 1.0.0
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. októbra 2026 (tretí prechod)
- Príznak `v` (unicodeSets: operácie s množinami, napr. `[\p{L}--[a-z]]`); `u` a `v` sa navzájom vylučujú a útržky Python/PHP ho spracúvajú ako `u`. CSP: hash prepočítaný.

### 11. októbra 2026 (druhý prechod)
- Karta **Tests** s prípadmi `+`/`-`; heuristické upozornenie na vnorené kvantifikátory; útržky Python/Go/PHP opravené pre pomenované skupiny a doplnené poznámkami o kompatibilite; nové texty vo všetkých 7 jazykoch. CSP: hash prepočítaný.

### 11. októbra 2026
- Prístupnosť: hlavný obsah je zabalený v `<main>` (záhlavie a päta zostávajú samostatnými orientačnými bodmi); axe-core hlási 0 porušení pri 1280 a 360 px.
- CSP: `script-src` používa hash SHA-256 namiesto `'unsafe-inline'` (worker z `blob:` je stále povolený); overené s aktívnym CSP: porovnávanie a worker fungujú.

## Licencia

MIT — pozri súbor LICENSE.

## Audit

Audit: 2026-10-10 — tvrdenia README (žiadne sieťové požiadavky, ukladanie iba v localStorage) zodpovedajú kódu; žiadne `fetch`/CDN/WebSocket. Opravy kontrastu a ARIA.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie

RegexLab je jednosúborové laboratórium regulárnych výrazov: porovnávanie naživo so zvýraznením, vysvetlenie, nahrádzanie, útržky kódu (JavaScript, Python, PHP, Go, Java, C#, Ruby), knižnica 22 vzorov a referenčný list, v 8 jazykoch rozhrania. Porovnávanie beží vo Web Worker s časovým limitom 1,5 s. Stav sa uchováva v localStorage; žiadne sieťové požiadavky ani telemetria. Licencia MIT.
