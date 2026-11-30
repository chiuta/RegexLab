# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipe:** 2026-11-22

**Statusi:** stabilo · **Offline:** sasto (bi rrjetosqe mangipe)

Čhibá e interfaqosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh laboratoro vash regulare expresii: testuipe dromesa, explikaciji, ankerdipe, bukăťa kodosqe thaj biblioteka e modelengiri, ando jekh HTML file.

**Aplikacia online:** https://chiuta.github.io/RegexLab/

![Ekranosqi poza](screenshot.en.png)

## So si

RegexLab si jekh instrumento vash te ramon thaj te testuin JavaScript regulare expresii direkt ando browseri. O teksto vash testuipe ni mekhel ke ni pheno aparato. E interfaca si ochto čhiba (anglicki, rumunicki, frenčicki, italiko, spanyolika, portugalika, germanika, ungrika); e čhib sar si diklji si anglicki.

## Funkcii

- **Debugger (2.0):** o tab **Debugger** kerel jekh instrumentalizime matcher thaj sikavel probe, capture thaj backtracking pas-o-pas (butonurja anglal/palal, slider, autoplay thaj "Next match"). Si jekh simplificime model e JavaScript motorosqo (flagurja `i m s`, e anglune 400 karaktera; bi lookbehind thaj `\p{…}`), xasnisardo numai vash explikaciji. Te o matcher dikhlol 50.000 pasi, atunči ačhol thaj raportil probabilo catastrophic backtracking, le sugestiengiri vash ghelo te ramon (`(a+)+` → `(a+)`, jekhdine rolatane repeticiji, duplo alternative; sugestii vash overlaps), o numero e pasengo angle/palal pe ćiro teksto thaj jekh verificipe e ekvivalencako pe ćire exemplurja.
- **Model katar exemplurja (2.0):** ando **Tests**, "Generate a pattern…" propunil jekh model katar e rindja le `+` thaj verifikil les pe rindja le `-`. Ando **Code**, jekh tabela e compatibilitatesqiri avertizil vash diferencie katar PCRE/PHP, Python thaj RE2/Go.
- O fieldo e modelosqo (`/.../`), flagurja `g i m s u v y` (`u` thaj `v` si exclusive), indicatori e validitatesqo ("valid" / greşeala), o numero e potrivirengo thaj o vaxt e executiakoro.
- Zona **Test string** e markuime potrivirenca.
- Tabi **Tests**: test cazuri, jekh pe rindo — `+ text` trebul te potrivil, `- text` ni trebul; sikavel pass/fail vash sako cazo thaj o total (evaluime ando ek Web Worker, e istea limita e vaxtosqi).
- Statiko (heuristiko) avertismento vash cuibarime quantifierurja, angla te ashavol o timeout.
- E kodosqe biućaťa adaptil e anume grupe vash Python/Go (`(?P<n>…)`) thaj ankalel notiţe kana e sintaxa ni si disponibila (Go: bi lookaround/backreferences; Python: bi `\p{…}`; PHP: `\p{…}` trebul e modificatori `u`).
- Efta tabuja: **Matches** (potrivirea thaj grupe), **Explanation** (explikacia e modelosqi), **Replace** (ankerdipe e `$1`, `$2`, `$&`), **Code** (gata biućaťa vash te pastrin pala JavaScript, Python, PHP, Go, Java, C# thaj Ruby), **Library** (22 gata modelurja, ando ochto čhiba), **Tests** (test cazuri) thaj **Reference** (referenca).
- E evaluacia kerel pe ando Web Worker, e limita e vaxtosqi 1500 ms thaj jekh mesaj avertismentosqo vash posibilo "catastrophic backtracking".
- Butonurja **Copy regex**, **Copy link** (permalink e modelosa, flagurjenca, tekstosa thaj ankerdipeja ando `#` fragmenti e URL-osqo) thaj **Reset**.
- Ćhamli / kali tema (**Theme**), prozoro **About**.

## Ghid e xasnisaresqo

1. Putar e pagina thaj ailin e čhib katar e lista e čhibengiri ando header.
2. Ramo e model ando opral field thaj markuin e flagurja save kamesa.
3. Pastrin vaj ramo o teksto ando **Test string**; o rezultaturja ikljen akanak ando tab **Matches**.
4. Putar **Explanation** vash jekh dezmembripe e modelosqo.
5. Ando **Replace**, ramo o template e ankerdipesqo (`$1`, `$2`, `$&`) thaj dikh o rezultato.
6. Ando **Code**, kopiin o biućaťo vash e čhib save kamesa e butonosa ⧉.
7. Ando **Library**, kliksin pe jekh model te les te loadin; ando **Reference** arakhes e bazika sintaxa.
8. **Copy link** kerel jekh link e akanutne stareja; **Reset** boldel ko default exemplu; **Esc** phandel o prozoro About.

## Privatnost thaj rrjeto

- **Lokalno stocaripe (localStorage):** efta kheji `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Ačhen numai ando ćiro browseri.
- **Rrjeto:** o kodo ni ankalel rrjetosqe mangipe, avrutne scripturja vaj fonturja. O prozoro About si linkuri (Buy Me a Coffee, website, kontakto) save putaren numai kana kliksines pe lende. Bi analitika vaj telemetria.
- O link kerdo e **Copy link** ankalel o model thaj o teksto vash testuipe ando URL; na bičhal les te si o teksto sensitivo.

## Ruli lokalno / offline

Pastrin `index.html` thaj putar les ando browseri; kerel buti bi internetosqo.

## Nevipe ando 2.1.0 thaj so ni si realizime (2026-10-27)

- **Generaciji kodosqi**: ande JavaScript, Python, PHP thaj Go, o tab Code akanak kerel biućaťa vash **Java**, **C#** thaj **Ruby** (escaping thaj flagurja adaptime; notiţe kote e sintaxa si diferita). E biućaťa vash Java thaj Ruby si verifikime e kompiluipesa/e rulipesa pe jekh exemplu e `\d`, apostrofurjenca thaj flagurjenca.
- **Biblioteka e expresiengiri komune**: 7 neve modelurja ando categoria "Developer & web" (UUID, semantiko versia SemVer — e oficiali expresia katar semver.org, MAC adresa, 24 h vaxt, repetime lafi, Markdown link, spaţii ando kraj/ando início); e biblioteka si akanak 22 modelurja. Sako si testuime pozitive thaj negative exemplurjenca.
- **Avrja dialekturja (PCRE, Python, RE2/Go)**: ačhen **jekh tabela e compatibilitatesqiri thaj konversii ando kodosqe biućaťa**, na realo execuţia; o motoro si e browserosqo (JavaScript). Te rulines realo PCRE/Python/RE2 kamlo te si WebAssembly motorurja (shela KB ji MB, contra e principiosqo "bi dependenciji"): **planuime, na realizime**.
- **Alerta ReDoS**: sas kaj sas (heuristiko avertismento + debugger save arakhel catastrophic backtracking, limita 1,5 s).

## 2.2.0: Perl biućaťo thaj verificipe e generime kodosqo (2026-10-27)

- **Perl** thodo ando tab Code (`while ($text =~ m'…'flags) { print "$&\n"; }`; delimitatorurja e jekhe apostrofosqe sar te na interpolin pe `$` thaj `@` ando model; i/m/s mapime, notiţe vash `\d \w \s` pe Unicode stringurja thaj vash o sticky flag). Tekstura e ajutorosqe ando 8 čhiba (fr/it/es/pt/de: mašinako rromanipe).
- **Verificipe e biućaćengo e realo motorosa** (`tests/codegen.test.mjs`): vash 9 modelurja o generime kodo vash Python, PHP, Go, Java, Ruby thaj Perl rulinel e realo interpreterosa/kompilatoriosa instalime akaja, thaj e lista e potrivirengiri si komparime e JavaScript motorosa e paginako (117 verificipa, 52 realo executii, sa jekh). E cazuri Go (RE2) e lookaround/backreference ni rulin: o test verifikil kaj o biućaťo avertizil kaj ni kompilil. **C# ni rulil** (nas .NET akate) thaj jekh Rust biućaťo **ni sas thodo** (o crate `regex` ni si disponibilo akate te verifikinas les).
- Akava verifikil o *generime kodo*, na e motorurja andar RegexLab: **PCRE/Python/RE2 ni si ni akana ruline ando pagina** (kamlo te si WebAssembly motorurja; contra e principiosqo "bi dependenciji") — **planuime, na realizime**.

## Istoria / Changelog

### 2.2.0 — 2026-10-27 (anglunes: 2.1.0)

Perl biućaťo; test save rulinel e generime kodo ande realo interpreterurja. E execuţia PCRE/Python/RE2 ando pagina ačhel planuime.

### 2.1.0 — 2026-10-27 (anglunes: 2.0.0)

Generaciji kodosqi vash Java/C#/Ruby; 7 neve modelurja ando biblioteka; e dialekturja PCRE/Python/RE2 ačhen jekh tabela e compatibilitatesqiri (realo execuţia planuime).

### 2.0.0 — 2026-10-26

- Vizualo debugger pas-o-pas e sugestiengiri anti-ReDoS vash ghelo te ramon, jekh generatori e modelengiro katar exemplurja `+`/`-` thaj notiţe e compatibilitatesqe (PCRE/PHP, Python, RE2/Go). Testurja ando `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Touch targeturja e minimum 44 px pe touch aparaturja (`pointer:coarse`); desktop ni ćhivdilo.

### 1.2.8 — 2026-10-23

- CSP zuraldo: ankaldo `blob:` katar `script-src` (o Worker `blob:` ačhel permetime prekal `worker-src`).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: touch targeturja thaj minimum mărimea e tekstosqi.

### 1.2.5 — 2026-10-22
- Limite e lungimasqe vash o model (10.000 karaktera), o teksto vash testuipe (200.000), o ankerdipe thaj e test cazuri, e rromanime mesajosa: o pastripe e 1 MB ni mai blokil e pagina (o potrivipe korkoro ruline kaj ando Web Worker e timeoutosa).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 e 600.000 iteraciensa, protekcia contra clickjacking

### 1.2.3 — 2026-10-22
- Mobilo: o cinuno teksto zurado ji ko minimum 12 px; o buton "copy matches" thaj o link ando footer si e maj bare zone vash pritisipe (o timeout ReDoS ando Web Worker sas kaj sas).

### 1.2.2 — 2026-10-22
- E etiketi e fieldengiri thaj e butonengiri vash e ekran-cititorurja (regulare expresia, test string, ankerdipe, testurja, phandel, čhib, tema) si akanak rromanime thaj nevisaren pe kana ushtyel e čhib.

### 1.2.1 — 2026-10-22
- Rromanipeskere koreturja: o titlo e paginako thaj e meta tagurja ando naštik pe e čhib e interfacako; ankalde e tekstura ačhe ande avri čhib.

### 1.1.0 — 2026-10-14
- Backup kopia thaj markuipe e datengo (fff-kit).

### 12 oktombri 2026 — versia 1.0.0
- 1.0.0 — 2026-10-12: ando aplikacia sikavel pe e versia thaj e data e ultimone nevipesqi

### 11 oktombri 2026 (o trito pasaj)
- O flag `v` (unicodeSets: operacii pe seturi, p.e. `[\p{L}--[a-z]]`); `u` thaj `v` si exclusive, thaj e biućaťa Python/PHP lenas sar `u`. CSP: o hash perkalkulime.

### 11 oktombri 2026 (o dujto pasaj)
- Tab **Tests** e `+`/`-` cazurjenca; heuristiko avertismento vash cuibarime quantifierurja; biućaťa Python/Go/PHP korigime vash e anume grupe thaj e notiţenca e compatibilitatesqe; neve tekstura ande sa e 7 čhiba. CSP: o hash perkalkulime.

### 11 oktombri 2026
- Accessibilitate: o šukar content si phandlo ando `<main>` (header thaj footer ačhen separate landmark); axe-core raportil 0 violacii ando 1280 thaj 360 px.
- CSP: `script-src` xasnil jekh hash SHA-256 ando than e `'unsafe-inline'` (o worker `blob:` ačhel permetime); verifikime e CSP aktivo: o potrivipe thaj o worker kerel buti.

## Licenca

MIT — dikh o file LICENSE.

## Audito

Audito: 2026-10-10 — e pretensii e README-osqe (bi rrjetosqe mangipe, stocaripe numai ando localStorage) si pe leskero kodo; bi `fetch`/CDN/WebSocket. Korekţii vash contrasto thaj ARIA.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Rezumato

RegexLab si jekh laboratoro e regulare expresiengo ando jekh file: potrivipe dromesa e markuipesa, explikaciji, ankerdipe, kodosqe biućaťa (JavaScript, Python, PHP, Go, Java, C#, Ruby), jekh biblioteka e 22 modelengiri thaj jekh referenca, ando 8 čhiba e interfacakere. O potrivipe ruline ando Web Worker e timeoutosa e 1,5 s. O stari si pastrime ando localStorage; bi rrjetosqe mangipe vaj telemetria. Licenca MIT.
