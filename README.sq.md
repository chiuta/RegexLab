# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Jashtë linje:** plotësisht (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një laborator shprehjesh të rregullta: testim drejtpërdrejt, shpjegime, zëvendësim, fragmente kodi dhe një bibliotekë modelesh, në një skedar të vetëm HTML.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/RegexLab/

![Screenshot](screenshot.en.png)

## Çfarë është

RegexLab është një mjet për të shkruar dhe testuar shprehje të rregullta JavaScript drejtpërdrejt në shfletues. Teksti i testimit nuk largohet kurrë nga pajisja juaj. Ndërfaqja ka tetë gjuhë (anglisht, rumanisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht, hungarisht); gjuha e parazgjedhur është anglishtja.

## Funksionet

- **Debugger-i (2.0):** skeda **Debugger** ekzekuton një përputhës të instrumentuar dhe tregon hap pas hapi përpjekjet, kapjet dhe kthimin prapa (backtracking) (butonat para/pas, rrëshqitësi, luajtja automatike dhe "Next match"). Është një model i thjeshtuar i motorit JavaScript (flamujt `i m s`, 400 shenjat e para; pa lookbehind ose `\p{…}`), i përdorur vetëm për shpjegim. Nëse përputhësi tejkalon 50 000 hapa, ndalon dhe raporton kthim prapa katastrofik të mundshëm, me sugjerime rishkrimi (`(a+)+` → `(a+)`, përsëritje fqinje të bashkuara, alternativa të dyfishta; ndihma për mbivendosjet), numrin e hapave para/pas në tekstin tuaj dhe një kontroll ekuivalence në shembujt tuaj.
- **Modeli nga shembuj (2.0):** te **Tests**, "Generate a pattern…" propozon një model nga rreshtat me `+` dhe e kontrollon me rreshtat me `-`. Te **Code**, një tabelë përputhshmërie paralajmëron për dallimet nga PCRE/PHP, Python dhe RE2/Go.
- Fusha e modelit (`/.../`), flamujt `g i m s u v y` (`u` dhe `v` përjashtojnë njëri-tjetrin), treguesi i vlefshmërisë ("valid" / gabim), numri i përputhjeve dhe koha e ekzekutimit.
- Zona **Test string** me theksim të përputhjeve.
- Skeda **Tests**: raste testimi, një për rresht — `+ tekst` duhet të përputhet, `- tekst` nuk duhet; shfaq kalim/dështim për çdo rast dhe totalin (vlerësuar në të njëjtin Web Worker, me të njëjtin kufi kohe).
- Paralajmërim statik (heuristik) për kuantifikuesit e foleuar, para se të arrihet kufiri i kohës.
- Fragmentet e kodit përshtatin grupet e emërtuara për Python/Go (`(?P<n>…)`) dhe shtojnë shënime kur sintaksa nuk është e disponueshme (Go: pa lookaround/backreferences; Python: pa `\p{…}`; PHP: `\p{…}` kërkon modifikuesin `u`).
- Shtatë skeda: **Matches** (përputhjet dhe grupet), **Explanation** (shpjegimi i modelit), **Replace** (zëvendësim me `$1`, `$2`, `$&`), **Code** (fragmente gati për ngjitje për JavaScript, Python, PHP, Go, Java, C# dhe Ruby), **Library** (22 modele të gatshme, në tetë gjuhë), **Tests** (raste testimi) dhe **Reference** (fletë referimi).
- Vlerësimi ekzekutohet në një Web Worker, me kufi kohe 1500 ms dhe mesazh paralajmërues për "kthim prapa katastrofik" të mundshëm.
- Butonat **Copy regex**, **Copy link** (lidhje e përhershme me modelin, flamujt, tekstin dhe zëvendësimin në fragmentin `#` të URL-së) dhe **Reset**.
- Temë e çelët / e errët (**Theme**), dritarja **About**.

## Udhëzues përdorimi

1. Hapni faqen dhe zgjidhni gjuhën nga menyja zgjedhëse e gjuhëve në krye.
2. Shkruani modelin në fushën e sipërme dhe shënoni flamujt që dëshironi.
3. Ngjitni ose shkruani tekstin te **Test string**; rezultatet shfaqen menjëherë në skedën **Matches**.
4. Hapni **Explanation** për një zbërthim të modelit.
5. Te **Replace**, shkruani shabllonin e zëvendësimit (`$1`, `$2`, `$&`) dhe lexoni rezultatin.
6. Te **Code**, kopjoni fragmentin për gjuhën që dëshironi me butonin ⧉.
7. Te **Library**, klikoni një model për ta ngarkuar; te **Reference** do të gjeni sintaksën bazë.
8. **Copy link** krijon një lidhje me gjendjen aktuale; **Reset** kthen shembullin e parazgjedhur; **Esc** mbyll dritaren About.

## Privatësia dhe rrjeti

- **Ruajtja lokale (localStorage):** shtatë çelësa `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Ata mbeten vetëm në shfletuesin tuaj.
- **Rrjeti:** kodi nuk përmban kërkesa rrjeti, skripte të jashtme ose shkronja të jashtme. Dritarja About përmban lidhje (Buy Me a Coffee, faqja e internetit, kontakti) që hapen vetëm me klikim. Pa analitikë apo telemetri.
- Lidhja e krijuar me **Copy link** përfshin modelin dhe tekstin e testimit në URL; mos e ndani nëse teksti është i ndjeshëm.

## Ekzekutimi lokalisht / jashtë linje

Shkarkoni `index.html` dhe hapeni në një shfletues; funksionon pa internet.

## Të rejat në 2.1.0 dhe çfarë nuk është zbatuar (2026-10-27)

- **Gjenerimi i kodit**: përveç JavaScript, Python, PHP dhe Go, skeda Code tani gjeneron fragmente për **Java**, **C#** dhe **Ruby** (shpëtimi i shenjave dhe flamujt të përshtatur; shënime ku sintaksa ndryshon). Fragmentet Java dhe Ruby u kontrolluan duke i kompiluar/ekzekutuar në një shembull me `\d`, thonjëza dhe flamuj.
- **Biblioteka e shprehjeve të zakonshme**: 7 modele të reja në kategorinë "Developer & web" (UUID, versioni semantik SemVer — shprehja zyrtare e semver.org, adresa MAC, ora 24 h, fjala e përsëritur, lidhja Markdown, hapësirat në fillim/fund); biblioteka tani ka 22 modele. Secili u testua me shembuj pozitivë dhe negativë.
- **Dialekte të tjera (PCRE, Python, RE2/Go)**: mbeten **një tabelë përputhshmërie dhe konvertime në fragmentet e kodit**, jo ekzekutim real; motori është ai i shfletuesit (JavaScript). Ekzekutimi real i PCRE/Python/RE2 do të kërkonte motorë WebAssembly (qindra KB deri në MB, në kundërshtim me parimin "pa varësi"): **planifikuar, jo i zbatuar**.
- **Alarmi ReDoS**: ekzistonte tashmë (paralajmërim heuristik + debugger që zbulon kthimin prapa katastrofik, kufi 1,5 s).

## 2.2.0: Fragmenti Perl dhe verifikimi i kodit të gjeneruar (2026-10-27)

- **Perl** u shtua te skeda Code (`while ($text =~ m'…'flags) { print "$&\n"; }`; kufizues me apostrofa në mënyrë që `$` dhe `@` në model të mos interpolohen kurrë; i/m/s të përcaktuara, shënime për `\d \w \s` në vargje Unicode dhe për flamurin sticky). Tekstet e ndihmës në 8 gjuhë (fr/it/es/pt/de: përkthim automatik).
- **Verifikimi i fragmenteve me motor real** (`tests/codegen.test.mjs`): për 9 modele, kodi i gjeneruar Python, PHP, Go, Java, Ruby dhe Perl ekzekutohet me interpretuesin/kompiluesin real të instaluar këtu dhe lista e përputhjeve krahasohet me motorin JavaScript të faqes (117 kontrolle, 52 ekzekutime reale, të gjitha të barabarta). Rastet Go (RE2) me lookaround/backreference nuk ekzekutohen: testi kontrollon që fragmenti paralajmëron se nuk do të kompilohet. **C# nuk ekzekutohet** (këtu nuk ka .NET) dhe një fragment Rust **nuk u shtua** (paketa `regex` nuk është e disponueshme këtu për ta verifikuar).
- Kjo verifikon *kodin e gjeneruar*, jo motorët brenda RegexLab: **PCRE/Python/RE2 ende nuk ekzekutohen në faqe** (kjo do të kërkonte motorë WebAssembly; në kundërshtim me parimin "pa varësi") — **planifikuar, jo i zbatuar**.

## Historiku / Changelog

### 2.2.0 — 2026-10-27 (e mëparshme: 2.1.0)

Fragmenti Perl; test që ekzekuton kodin e gjeneruar në interpretues realë. Ekzekutimi i PCRE/Python/RE2 në faqe mbetet i planifikuar.

### 2.1.0 — 2026-10-27 (e mëparshme: 2.0.0)

Gjenerimi i kodit Java/C#/Ruby; 7 modele të reja në bibliotekë; dialektet PCRE/Python/RE2 mbeten një tabelë përputhshmërie (ekzekutimi real i planifikuar).

### 2.0.0 — 2026-10-26

- Debugger vizual hap pas hapi me sugjerime rishkrimi kundër ReDoS, gjenerator modelesh nga shembujt `+`/`-` dhe shënime përputhshmërie (PCRE/PHP, Python, RE2/Go). Testet në `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Objektiva prekjeje prej të paktën 44 px në pajisjet me prekje (`pointer:coarse`); desktopi nuk ndryshon.

### 1.2.8 — 2026-10-23

- CSP e forcuar: u hoq `blob:` nga `script-src` (Worker-i `blob:` mbetet i lejuar përmes `worker-src`).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale e tekstit.

### 1.2.5 — 2026-10-22
- Kufij gjatësie për modelin (10 000 shenja), tekstin e testimit (200 000), zëvendësimin dhe rastet e testimit, me mesazh të përkthyer: ngjitja e 1 MB nuk e ngrin më faqen (vetë përputhja ekzekutohej tashmë në një Web Worker me kufi kohe).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.3 — 2026-10-22
- Celular: teksti i vogël u ngrit në të paktën 12 px; butoni "copy matches" dhe lidhja e fundit të faqes kanë objektiva më të mëdha prekjeje (kufiri i kohës ReDoS në një Web Worker ishte tashmë në vend).

### 1.2.2 — 2026-10-22
- Etiketat e fushave dhe butonave për lexuesit e ekranit (shprehje e rregullt, tekst testimi, zëvendësim, teste, mbyll, gjuha, tema) tani janë të përkthyera dhe përditësohen kur ndryshon gjuha.

### 1.2.1 — 2026-10-22
- Korrigjime përkthimi: titulli i faqes dhe meta tag-et tani ndjekin gjuhën e ndërfaqes; u hoqën tekstet e mbetura në gjuhë të gabuar.

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 — versioni 1.0.0
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (kalimi i tretë)
- Flamuri `v` (unicodeSets: veprime mbi bashkësi, p.sh. `[\p{L}--[a-z]]`); `u` dhe `v` përjashtojnë njëri-tjetrin, dhe fragmentet Python/PHP e trajtojnë si `u`. CSP: hash-i u rillogarit.

### 11 tetor 2026 (kalimi i dytë)
- Skeda **Tests** me raste `+`/`-`; paralajmërim heuristik për kuantifikuesit e foleuar; fragmentet Python/Go/PHP u korrigjuan për grupet e emërtuara dhe me shënime përputhshmërie; tekste të reja në të 7 gjuhët. CSP: hash-i u rillogarit.

### 11 tetor 2026
- Qasshmëria: përmbajtja kryesore është e mbështjellë në `<main>` (header dhe footer mbeten orientues të veçantë); axe-core raporton 0 shkelje në 1280 dhe 360 px.
- CSP: `script-src` përdor një hash SHA-256 në vend të `'unsafe-inline'` (worker-i `blob:` mbetet i lejuar); u verifikua me CSP aktive: përputhja dhe worker-i funksionojnë.

## Licenca

MIT — shihni skedarin LICENSE.

## Auditimi

Auditimi: 2026-10-10 — pohimet e README-së (pa kërkesa rrjeti, ruajtje vetëm në localStorage) përputhen me kodin; pa `fetch`/CDN/WebSocket. Korrigjime kontrasti dhe ARIA.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakti: alexio@trom.tf

## Përmbledhje

RegexLab është një laborator shprehjesh të rregullta në një skedar të vetëm: përputhje drejtpërdrejt me theksim, shpjegim, zëvendësim, fragmente kodi (JavaScript, Python, PHP, Go, Java, C#, Ruby), një bibliotekë me 22 modele dhe një fletë referimi, në 8 gjuhë ndërfaqeje. Përputhja ekzekutohet në një Web Worker me kufi kohe 1,5 s. Gjendja ruhet në localStorage; pa kërkesa rrjeti apo telemetri. Licenca MIT.
