# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila · **Senrete:** tute (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Laboratorio pri regulaj esprimoj: viva testado, klarigoj, anstataŭigo, kodaj fragmentoj kaj biblioteko de ŝablonoj, en unu sola HTML-dosiero.

**Viva apo:** https://chiuta.github.io/RegexLab/

![Screenshot](screenshot.en.png)

## Kio ĝi estas

RegexLab estas ilo por verki kaj testi JavaScript-regulajn esprimojn rekte en la retumilo. La testa teksto neniam forlasas vian aparaton. La interfaco havas ok lingvojn (angla, rumana, franca, itala, hispana, portugala, germana, hungara); la defaŭlta lingvo estas la angla.

## Funkcioj

- **Erarserĉilo (2.0):** la langeto **Debugger** funkciigas instrumentitan kongruigilon kaj montras paŝon post paŝo provojn, kaptojn kaj retroiradon (backtracking) (butonoj antaŭa/sekva, ŝovilo, aŭtomata ludo kaj "Next match"). Ĝi estas simpligita modelo de la JavaScript-motoro (flagoj `i m s`, la unuaj 400 signoj; sen lookbehind aŭ `\p{…}`), uzata nur por klarigo. Se la kongruigilo superas 50 000 paŝojn, ĝi haltas kaj raportas probablan katastrofan retroiradon, kun reskribaj sugestoj (`(a+)+` → `(a+)`, kunigitaj najbaraj ripetoj, duobligitaj alternativoj; sugestoj pri imbrikoj), la nombron de paŝoj antaŭ/post en via teksto kaj ekvivalentokontrolon sur viaj specimenoj.
- **Ŝablono el ekzemploj (2.0):** en **Tests**, "Generate a pattern…" proponas ŝablonon el la linioj kun `+` kaj kontrolas ĝin kontraŭ la linioj kun `-`. En **Code**, kongruectabelo avertas pri diferencoj rilate al PCRE/PHP, Python kaj RE2/Go.
- Ŝablona kampo (`/.../`), flagoj `g i m s u v y` (`u` kaj `v` reciproke ekskluzivas), valideca indikilo ("valid" / eraro), nombro de kongruoj kaj plenuma tempo.
- Areo **Test string** kun elstarigo de kongruoj.
- Langeto **Tests**: testkazoj, unu po linio — `+ teksto` devas kongrui, `- teksto` ne devas; montras sukceso/malsukceso por ĉiu kazo kaj la tutsumon (taksita en la sama Web Worker, kun la sama tempolimo).
- Senmova (heŭristika) averto pri nestitaj kvantigiloj, antaŭ ol la tempolimo estas atingita.
- La kodaj fragmentoj adaptas nomitajn grupojn por Python/Go (`(?P<n>…)`) kaj aldonas notojn kiam la sintakso ne disponeblas (Go: neniu lookaround/backreferences; Python: neniu `\p{…}`; PHP: `\p{…}` postulas la modifilon `u`).
- Sep langetoj: **Matches** (kongruoj kaj grupoj), **Explanation** (klarigo de la ŝablono), **Replace** (anstataŭigo per `$1`, `$2`, `$&`), **Code** (pretaj algluindaj fragmentoj por JavaScript, Python, PHP, Go, Java, C# kaj Ruby), **Library** (22 pretaj ŝablonoj, en ok lingvoj), **Tests** (testkazoj) kaj **Reference** (referenca folio).
- La taksado okazas en Web Worker, kun tempolimo de 1500 ms kaj averta mesaĝo pri ebla "katastrofa retroirado".
- Butonoj **Copy regex**, **Copy link** (daŭra ligilo kun la ŝablono, flagoj, teksto kaj anstataŭigo en la `#`-fragmento de la URL) kaj **Reset**.
- Hela / malhela etoso (**Theme**), fenestro **About**.

## Uzogvido

1. Malfermu la paĝon kaj elektu la lingvon el la lingva falmenuo en la kaplinio.
2. Tajpu la ŝablonon en la supra kampo kaj markobligu la dezirajn flagojn.
3. Algluu aŭ tajpu la tekston en **Test string**; la rezultoj aperas tuj en la langeto **Matches**.
4. Malfermu **Explanation** por malkomponado de la ŝablono.
5. En **Replace**, tajpu la anstataŭigan ŝablonon (`$1`, `$2`, `$&`) kaj legu la rezulton.
6. En **Code**, kopiu la fragmenton por la dezirata lingvo per la butono ⧉.
7. En **Library**, alklaku ŝablonon por ŝargi ĝin; en **Reference** vi trovos la bazan sintakson.
8. **Copy link** kreas ligilon kun la nuna stato; **Reset** revenigas la defaŭltan ekzemplon; **Esc** fermas la fenestron About.

## Privateco kaj reto

- **Loka konservado (localStorage):** sep ŝlosiloj `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Ili restas nur en via retumilo.
- **Reto:** la kodo enhavas neniujn retajn petojn, eksterajn skriptojn aŭ tiparojn. La fenestro About enhavas ligilojn (Buy Me a Coffee, retejo, kontakto) kiuj malfermiĝas nur per klako. Neniu analizo aŭ telemetrio.
- La ligilo kreita per **Copy link** inkluzivas la ŝablonon kaj la testan tekston en la URL; ne dividu ĝin se la teksto estas sentema.

## Loka / senreta funkciigo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto.

## Novaĵoj en 2.1.0 kaj kio ne estas realigita (2026-10-27)

- **Koda generado**: krom JavaScript, Python, PHP kaj Go, la langeto Code nun generas fragmentojn por **Java**, **C#** kaj **Ruby** (adaptitaj eskapado kaj flagoj; notoj kie la sintakso diferencas). La fragmentoj de Java kaj Ruby estis kontrolitaj kompilante/funkciigante ilin sur ekzemplo kun `\d`, citiloj kaj flagoj.
- **Biblioteko de oftaj esprimoj**: 7 novaj ŝablonoj en la kategorio "Developer & web" (UUID, semantika versio SemVer — la oficiala esprimo de semver.org, MAC-adreso, 24-hora tempo, ripetita vorto, Markdown-ligilo, komencaj/finaj blankoj); la biblioteko nun havas 22 ŝablonojn. Ĉiu estis testita per pozitivaj kaj negativaj specimenoj.
- **Aliaj dialektoj (PCRE, Python, RE2/Go)**: restas **kongruectabelo kaj konvertoj en la kodaj fragmentoj**, ne reala plenumo; la motoro estas tiu de la retumilo (JavaScript). Reala plenumo de PCRE/Python/RE2 postulus WebAssembly-motorojn (centojn da KB ĝis MB, kontraŭ la principo "sen dependecoj"): **planita, ne realigita**.
- **ReDoS-alarmo**: jam ekzistis (heŭristika averto + erarserĉilo detektanta katastrofan retroiradon, limo 1,5 s).

## 2.2.0: Perl-fragmento kaj kontrolo de la generita kodo (2026-10-27)

- **Perl** aldonita al la langeto Code (`while ($text =~ m'…'flags) { print "$&\n"; }`; apostrofaj limigiloj tiel ke `$` kaj `@` en la ŝablono neniam estu interpolataj; i/m/s mapitaj, notoj pri `\d \w \s` en Unicode-ĉenoj kaj pri la sticky-flago). Helpaj tekstoj en 8 lingvoj (fr/it/es/pt/de: maŝintradukado).
- **Kontrolo de la fragmentoj per reala motoro** (`tests/codegen.test.mjs`): por 9 ŝablonoj la generita kodo de Python, PHP, Go, Java, Ruby kaj Perl estas funkciigita per la reala interpretilo/kompililo instalita ĉi tie kaj la listo de kongruoj komparatas kun la JavaScript-motoro de la paĝo (117 kontroloj, 52 realaj plenumoj, ĉiuj egalaj). La kazoj de Go (RE2) kun lookaround/backreference ne estas funkciigitaj: la testo kontrolas, ke la fragmento avertas, ke ĝi ne kompiliĝos. **C# ne estas funkciigita** (ĉi tie ne ekzistas .NET) kaj Rust-fragmento **ne estis aldonita** (la pakaĵo `regex` ne disponeblas ĉi tie por kontroli ĝin).
- Ĉi tio kontrolas la *generitan kodon*, ne la motorojn ene de RegexLab: **PCRE/Python/RE2 ankoraŭ ne estas plenumataj en la paĝo** (tio postulus WebAssembly-motorojn; kontraŭ la principo "sen dependecoj") — **planita, ne realigita**.

## Historio / Changelog

### 2.2.0 — 2026-10-27 (antaŭa: 2.1.0)

Perl-fragmento; testo kiu funkciigas la generitan kodon en realaj interpretiloj. Plenumo de PCRE/Python/RE2 en la paĝo restas planita.

### 2.1.0 — 2026-10-27 (antaŭa: 2.0.0)

Generado de kodo por Java/C#/Ruby; 7 novaj bibliotekaj ŝablonoj; la dialektoj PCRE/Python/RE2 restas kongruectabelo (reala plenumo planita).

### 2.0.0 — 2026-10-26

- Vida erarserĉilo paŝo post paŝo kun kontraŭ-ReDoS reskribaj sugestoj, ŝablona generilo el ekzemploj `+`/`-` kaj kongruecaj notoj (PCRE/PHP, Python, RE2/Go). Testoj en `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Tuŝceloj de almenaŭ 44 px en tuŝaj aparatoj (`pointer:coarse`); labortablo ne ŝanĝiĝas.

### 1.2.8 — 2026-10-23

- CSP plifortigita: forigita `blob:` el `script-src` (la `blob:` Worker restas permesita per `worker-src`).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco.

### 1.2.5 — 2026-10-22
- Longolimoj por la ŝablono (10 000 signoj), la testa teksto (200 000), la anstataŭigo kaj la testkazoj, kun tradukita mesaĝo: algluo de 1 MB ne plu frostigas la paĝon (la kongruigo mem jam funkciis en Web Worker kun tempolimo).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.3 — 2026-10-22
- Poŝtelefone: malgranda teksto altigita al almenaŭ 12 px; la butono "copy matches" kaj la piedlinia ligilo havas pli grandajn tuŝcelojn (la ReDoS-tempolimo en Web Worker jam ekzistis).

### 1.2.2 — 2026-10-22
- Etikedoj de kampoj kaj butonoj por ekranlegiloj (regula esprimo, testa teksto, anstataŭigo, testoj, fermi, lingvo, etoso) nun estas tradukitaj kaj ĝisdatiĝas kiam la lingvo ŝanĝiĝas.

### 1.2.1 — 2026-10-22
- Tradukaj korektoj: la paĝa titolo kaj la meta-etikedoj nun sekvas la interfacan lingvon; restaj tekstoj en malĝusta lingvo forigitaj.

### 1.1.0 — 2026-10-14
- Rezerva kopio kaj etikedado de datenoj (fff-kit).

### 12 oktobro 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo montriĝas en la apo

### 11 oktobro 2026 (tria trairo)
- La flago `v` (unicodeSets: aroperacioj, ekz. `[\p{L}--[a-z]]`); `u` kaj `v` reciproke ekskluzivas, kaj la fragmentoj de Python/PHP traktas ĝin kiel `u`. CSP: haŝo rekalkulita.

### 11 oktobro 2026 (dua trairo)
- Langeto **Tests** kun kazoj `+`/`-`; heŭristika averto pri nestitaj kvantigiloj; fragmentoj de Python/Go/PHP korektitaj por nomitaj grupoj kaj kun kongruecaj notoj; novaj tekstoj en ĉiuj 7 lingvoj. CSP: haŝo rekalkulita.

### 11 oktobro 2026
- Alirebleco: la ĉefa enhavo estas envolvita en `<main>` (kaplinio kaj piedlinio restas apartaj orientpunktoj); axe-core raportas 0 malobservojn je 1280 kaj 360 px.
- CSP: `script-src` uzas SHA-256-haŝon anstataŭ `'unsafe-inline'` (la `blob:` worker ankoraŭ permesita); kontrolita kun aktiva CSP: la kongruigo kaj la worker funkcias.

## Licenco

MIT — vidu la dosieron LICENSE.

## Revizio

Revizio: 2026-10-10 — la asertoj de la README (neniuj retaj petoj, konservado nur en localStorage) kongruas kun la kodo; neniu `fetch`/CDN/WebSocket. Korektoj de kontrasto kaj ARIA.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Resumo

RegexLab estas unudosiera laboratorio pri regulaj esprimoj: viva kongruigo kun elstarigo, klarigo, anstataŭigo, kodaj fragmentoj (JavaScript, Python, PHP, Go, Java, C#, Ruby), biblioteko de 22 ŝablonoj kaj referenca folio, en 8 interfacaj lingvoj. La kongruigo funkcias en Web Worker kun tempolimo de 1,5 s. La stato estas konservata en localStorage; neniuj retaj petoj aŭ telemetrio. Licenco MIT.
