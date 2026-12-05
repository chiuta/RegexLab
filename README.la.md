# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** a.d. X Kal. Dec. 2026

**Status:** stabilis · **Sine retiali nexu:** omnino (nullae petitiones retiales)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Laboratorium expressionum regularium: probatio viva, explicationes, substitutio, fragmenta codicis et bibliotheca exemplarium, in uno tantum fasciculo HTML.

**Applicatio viva:** https://chiuta.github.io/RegexLab/

![Screenshot](screenshot.en.png)

## Quid sit

RegexLab instrumentum est ad expressiones regulares JavaScript in ipso navigatro scribendas et probandas. Textus probationis numquam e machina tua exit. Interfacies octo linguas habet (Anglicam, Romanicam, Francogallicam, Italicam, Hispanicam, Lusitanam, Germanicam, Hungaricam); lingua praeposita est Anglica.

## Facultates

- **Debugger (2.0):** tabula **Debugger** comparatorem instrumentatum exsequitur et gradatim conatus, captiones et regressum (backtracking) ostendit (bullae praecedens/sequens, regula labens, lusio automatica et "Next match"). Exemplar simplificatum machinae JavaScript est (vexilla `i m s`, primi 400 characteres; sine lookbehind vel `\p{…}`), ad explicandum tantum adhibitum. Si comparator 50 000 gradus excedit, sistit et regressum catastrophicum probabilem nuntiat, cum suggestionibus rescribendi (`(a+)+` → `(a+)`, repetitiones contiguae coniunctae, alternativae duplicatae; indicia de superpositionibus), numero graduum ante/post in textu tuo et verificatione aequivalentiae in exemplis tuis.
- **Exemplar ex exemplis (2.0):** in **Tests**, "Generate a pattern…" exemplar ex lineis cum `+` proponit easque cum lineis cum `-` comparat. In **Code**, tabula congruentiae de differentiis a PCRE/PHP, Python et RE2/Go monet.
- Campus exemplaris (`/.../`), vexilla `g i m s u v y` (`u` et `v` se invicem excludunt), index validitatis ("valid" / error), numerus congruentiarum et tempus exsecutionis.
- Area **Test string** cum congruentiis illustratis.
- Tabula **Tests**: casus probationis, unus in linea — `+ textus` congruere debet, `- textus` non debet; pro quoque casu successum/defectum et summam ostendit (in eodem Web Worker aestimatur, cum eodem termino temporis).
- Monitio statica (heuristica) de quantificatoribus nidificatis, antequam terminus temporis attingatur.
- Fragmenta codicis coetus nominatos pro Python/Go (`(?P<n>…)`) accommodant et notas addunt ubi syntaxis non praesto est (Go: sine lookaround/backreferences; Python: sine `\p{…}`; PHP: `\p{…}` modificatorem `u` requirit).
- Septem tabulae: **Matches** (congruentiae et coetus), **Explanation** (explicatio exemplaris), **Replace** (substitutio cum `$1`, `$2`, `$&`), **Code** (fragmenta parata ad inserendum pro JavaScript, Python, PHP, Go, Java, C# et Ruby), **Library** (22 exemplaria parata, octo linguis), **Tests** (casus probationis) et **Reference** (tabella referentiae).
- Aestimatio in Web Worker fit, cum termino temporis 1500 ms et nuntio monitorio de possibili "regressu catastrophico".
- Bullae **Copy regex**, **Copy link** (nexus perpetuus cum exemplari, vexillis, textu et substitutione in fragmento `#` URL) et **Reset**.
- Thema clarum / obscurum (**Theme**), fenestra **About**.

## Instructiones usus

1. Paginam aperi et linguam ex indice linguarum in capite elige.
2. Exemplar in campo superiore scribe et vexilla optata signa.
3. Textum in **Test string** insere vel scribe; eventus statim in tabula **Matches** apparent.
4. **Explanation** aperi ut exemplar in partes resolvatur.
5. In **Replace**, formam substitutionis (`$1`, `$2`, `$&`) scribe et eventum lege.
6. In **Code**, fragmentum pro lingua optata bulla ⧉ describe.
7. In **Library**, exemplar preme ut onerretur; in **Reference** syntaxim fundamentalem invenies.
8. **Copy link** nexum cum statu praesenti creat; **Reset** ad exemplum praepositum redit; **Esc** fenestram About claudit.

## Secretum et rete

- **Repositio localis (localStorage):** septem claves `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. In navigatro tuo tantum manent.
- **Rete:** codex nullas petitiones retiales, nulla scripta externa neque litterarum formas externas continet. Fenestra About nexus (Buy Me a Coffee, situs interretialis, contactus) continet qui solo clic aperiuntur. Nulla analytica nec telemetria.
- Nexus per **Copy link** creatus exemplar et textum probationis in URL includit; noli eum communicare si textus sensibilis est.

## Exsecutio localis / sine retiali nexu

`index.html` descarica et in navigatro aperi; sine interrete operatur.

## Novitates in 2.1.0 et quae non sunt perfecta (2026-10-27)

- **Generatio codicis**: praeter JavaScript, Python, PHP et Go, tabula Code nunc fragmenta pro **Java**, **C#** et **Ruby** generat (effugium characterum et vexilla accommodata; notae ubi syntaxis differt). Fragmenta Java et Ruby probata sunt compilando/exsequendo in exemplo cum `\d`, citationibus et vexillis.
- **Bibliotheca expressionum communium**: 7 nova exemplaria in categoria "Developer & web" (UUID, versio semantica SemVer — expressio officialis semver.org, inscriptio MAC, hora 24 h, verbum repetitum, nexus Markdown, spatia in initio/fine); bibliotheca nunc 22 exemplaria habet. Unumquodque exemplis affirmativis et negativis probatum est.
- **Alii dialecti (PCRE, Python, RE2/Go)**: manent **tabula congruentiae et conversiones in fragmentis codicis**, non vera exsecutio; machina est navigatri (JavaScript). Vera exsecutio PCRE/Python/RE2 machinas WebAssembly requireret (centena KB usque ad MB, contra principium "sine dependentiis"): **destinatum, non perfectum**.
- **Monitio ReDoS**: iam exstabat (monitio heuristica + debugger regressum catastrophicum detegens, terminus 1,5 s).

## 2.2.0: Fragmentum Perl et verificatio codicis generati (2026-10-27)

- **Perl** ad tabulam Code additum (`while ($text =~ m'…'flags) { print "$&\n"; }`; termini cum apostrophis ut `$` et `@` in exemplari numquam interpolentur; i/m/s adscripta, notae de `\d \w \s` in catenis Unicode et de vexillo sticky). Textus auxilii octo linguis (fr/it/es/pt/de: translatio machinalis).
- **Verificatio fragmentorum cum vera machina** (`tests/codegen.test.mjs`): pro 9 exemplaribus codex generatus Python, PHP, Go, Java, Ruby et Perl cum vero interprete/compilatore hic instituto exsequitur et index congruentiarum cum machina JavaScript paginae comparatur (117 verificationes, 52 verae exsecutiones, omnes aequales). Casus Go (RE2) cum lookaround/backreference non exsequuntur: probatio verificat fragmentum monere se non compilatum iri. **C# non exsequitur** (hic nullum .NET est) et fragmentum Rust **non additum est** (sarcina `regex` hic ad verificandum praesto non est).
- Haec *codicem generatum* verificat, non machinas intra RegexLab: **PCRE/Python/RE2 in pagina adhuc non exsequuntur** (hoc machinas WebAssembly requireret; contra principium "sine dependentiis") — **destinatum, non perfectum**.

## Historia / Changelog

### 2.2.0 — 2026-10-27 (praecedens: 2.1.0)

Fragmentum Perl; probatio quae codicem generatum in veris interpretibus exsequitur. Exsecutio PCRE/Python/RE2 in pagina destinata manet.

### 2.1.0 — 2026-10-27 (praecedens: 2.0.0)

Generatio codicis Java/C#/Ruby; 7 nova exemplaria bibliothecae; dialecti PCRE/Python/RE2 tabula congruentiae manent (vera exsecutio destinata).

### 2.0.0 — 2026-10-26

- Debugger visualis gradatim cum suggestionibus rescribendi contra ReDoS, generator exemplaris ex exemplis `+`/`-` et notae congruentiae (PCRE/PHP, Python, RE2/Go). Probationes in `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Areae tactus minimum 44 px in machinis tactilibus (`pointer:coarse`); mensa scriptoria immutata.

### 1.2.8 — 2026-10-23

- CSP firmata: `blob:` ex `script-src` remotum (Worker `blob:` per `worker-src` permissus manet).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima.

### 1.2.5 — 2026-10-22
- Termini longitudinis pro exemplari (10 000 characteres), textu probationis (200 000), substitutione et casibus probationis, cum nuntio translato: insertio 1 MB paginam non iam congelat (ipsa congruentia iam in Web Worker cum termino temporis exsequebatur).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking

### 1.2.3 — 2026-10-22
- In telephonis: textus parvus ad minimum 12 px elatus; bulla "copy matches" et nexus in pede maiores areas tactus habent (terminus temporis ReDoS in Web Worker iam aderat).

### 1.2.2 — 2026-10-22
- Tituli camporum et bullarum pro lectoribus scaenae (expressio regularis, textus probationis, substitutio, probationes, claudere, lingua, thema) nunc translati sunt et lingua mutata renovantur.

### 1.2.1 — 2026-10-22
- Correctiones translationis: titulus paginae et meta tags nunc linguam interfaciei sequuntur; reliqui textus in lingua erronea remoti.

### 1.1.0 — 2026-10-14
- Exemplar subsidiarium et signatio datorum (fff-kit).

### 12 Octobris 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertius transitus)
- Vexillum `v` (unicodeSets: operationes in copiis, e.g. `[\p{L}--[a-z]]`); `u` et `v` se invicem excludunt, et fragmenta Python/PHP id ut `u` tractant. CSP: hash recalculatum.

### 11 Octobris 2026 (secundus transitus)
- Tabula **Tests** cum casibus `+`/`-`; monitio heuristica de quantificatoribus nidificatis; fragmenta Python/Go/PHP pro coetibus nominatis correcta et cum notis congruentiae; novi textus in omnibus 7 linguis. CSP: hash recalculatum.

### 11 Octobris 2026
- Accessibilitas: contentum principale in `<main>` involutum est (caput et pes separata landmark manent); axe-core 0 violationes ad 1280 et 360 px nuntiat.
- CSP: `script-src` hash SHA-256 pro `'unsafe-inline'` adhibet (worker `blob:` adhuc permissus); cum CSP activa verificatum: congruentia et worker operantur.

## Licentia

MIT — vide fasciculum LICENSE.

## Recognitio

Recognitio: 2026-10-10 — adsertiones README (nullae petitiones retiales, repositio in localStorage tantum) cum codice congruunt; nullum `fetch`/CDN/WebSocket. Correctiones contrastus et ARIA.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## Summarium

RegexLab laboratorium expressionum regularium in uno fasciculo est: congruentia viva cum illustratione, explicatio, substitutio, fragmenta codicis (JavaScript, Python, PHP, Go, Java, C#, Ruby), bibliotheca 22 exemplarium et tabella referentiae, in 8 linguis interfaciei. Congruentia in Web Worker cum termino temporis 1,5 s exsequitur. Status in localStorage servatur; nullae petitiones retiales nec telemetria. Licentia MIT.
