# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Laboratorij za regularne izraze: testiranje uživo, objašnjenja, zamjena, isječci koda i biblioteka uzoraka, u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/RegexLab/

![Snimka zaslona](screenshot.en.png)

## Što je to

RegexLab je alat za pisanje i testiranje JavaScript regularnih izraza izravno u pregledniku. Testni tekst nikada ne napušta vaš uređaj. Sučelje ima osam jezika (engleski, rumunjski, francuski, talijanski, španjolski, portugalski, njemački, mađarski); zadani jezik je engleski.

## Značajke

- **Debugger (2.0):** kartica **Debugger** pokreće instrumentirani matcher i korak po korak prikazuje pokušaje, hvatanja i povratno praćenje (backtracking) (gumbi prethodno/sljedeće, klizač, automatska reprodukcija i „Sljedeće podudaranje“). To je pojednostavljeni model JavaScript mehanizma (zastavice `i m s`, prvih 400 znakova; bez lookbehinda i `\p{…}`), koji služi samo za objašnjenje. Ako matcher premaši 50 000 koraka, zaustavlja se i javlja vjerojatno katastrofalno povratno praćenje, s prijedlozima za prepisivanje (`(a+)+` → `(a+)`, spojena susjedna ponavljanja, duplicirane alternative; naznake za preklapanja), brojem koraka prije/poslije na vašem tekstu i provjerom ekvivalencije na vašim uzorcima.
- **Uzorak iz primjera (2.0):** u kartici **Tests** „Generate a pattern…“ predlaže uzorak iz redaka s `+` i provjerava ga prema retcima s `-`. U kartici **Code** tablica kompatibilnosti upozorava na razlike u odnosu na PCRE/PHP, Python i RE2/Go.
- Polje uzorka (`/.../`), zastavice `g i m s u v y` (`u` i `v` međusobno se isključuju), pokazatelj valjanosti („valjan“ / pogreška), broj podudaranja i vrijeme izvršavanja.
- Područje **Test string** s isticanjem podudaranja.
- Kartica **Tests**: testni slučajevi, jedan po retku — `+ tekst` mora se podudarati, `- tekst` ne smije; prikazuje prolaz/pad za svaki slučaj i ukupni rezultat (izračunava se u istom Web Workeru, s istim vremenskim ograničenjem).
- Statično (heuristično) upozorenje za ugniježđene kvantifikatore, prije nego što se dosegne istek vremena.
- Isječci koda prilagođavaju imenovane grupe za Python/Go (`(?P<n>…)`) i dodaju napomene kada sintaksa nije dostupna (Go: bez lookarounda/povratnih referenci; Python: bez `\p{…}`; PHP: `\p{…}` zahtijeva modifikator `u`).
- Sedam kartica: **Matches** (podudaranja i grupe), **Explanation** (objašnjenje uzorka), **Replace** (zamjena s `$1`, `$2`, `$&`), **Code** (isječci spremni za lijepljenje za JavaScript, Python, PHP, Go, Java, C# i Ruby), **Library** (22 gotova uzorka, na osam jezika), **Tests** (testni slučajevi) i **Reference** (referentni list).
- Izvršavanje se odvija u Web Workeru, s vremenskim ograničenjem od 1500 ms i upozorenjem o mogućem „katastrofalnom povratnom praćenju“.
- Gumbi **Copy regex**, **Copy link** (trajna poveznica s uzorkom, zastavicama, tekstom i zamjenom u `#` fragmentu URL-a) i **Reset**.
- Svijetla / tamna tema (**Theme**), prozor **About**.

## Korisnički vodič

1. Otvorite stranicu i odaberite jezik iz padajućeg izbornika jezika u zaglavlju.
2. Upišite uzorak u gornje polje i označite željene zastavice.
3. Zalijepite ili upišite tekst u **Test string**; rezultati se odmah pojavljuju u kartici **Matches**.
4. Otvorite **Explanation** za raščlambu uzorka.
5. U **Replace** upišite predložak zamjene (`$1`, `$2`, `$&`) i pročitajte rezultat.
6. U **Code** kopirajte isječak za željeni jezik gumbom ⧉.
7. U **Library** kliknite uzorak da ga učitate; u **Reference** nalazi se osnovna sintaksa.
8. **Copy link** stvara poveznicu s trenutnim stanjem; **Reset** vraća zadani primjer; **Esc** zatvara prozor About.

## Privatnost i mreža

- **Lokalna pohrana (localStorage):** sedam ključeva `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Ostaju samo u vašem pregledniku.
- **Mreža:** kod ne sadrži mrežne zahtjeve, vanjske skripte ni fontove. Prozor About sadrži poveznice (Buy Me a Coffee, web-mjesto, kontakt) koje se otvaraju samo na klik. Bez analitike i telemetrije.
- Poveznica stvorena s **Copy link** uključuje uzorak i testni tekst u URL-u; ne dijelite je ako je tekst osjetljiv.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Novosti u 2.1.0 i što nije implementirano (2026-10-27)

- **Generiranje koda**: osim za JavaScript, Python, PHP i Go, kartica Code sada generira isječke za **Java**, **C#** i **Ruby** (prilagođeno escapiranje i zastavice; napomene gdje se sintaksa razlikuje). Isječci za Javu i Ruby provjereni su kompiliranjem/pokretanjem na primjeru s `\d`, navodnicima i zastavicama.
- **Biblioteka čestih izraza**: 7 novih uzoraka u kategoriji „Razvoj i web“ (UUID, semantička verzija SemVer — službeni izraz sa semver.org, MAC adresa, 24-satno vrijeme, ponovljena riječ, Markdown poveznica, razmaci na početku/kraju); biblioteka sada ima 22 uzorka. Svaki je testiran pozitivnim i negativnim uzorcima.
- **Ostali dijalekti (PCRE, Python, RE2/Go)**: ostaju **tablica kompatibilnosti i pretvorbe u isječcima koda**, a ne stvarno izvršavanje; mehanizam je onaj preglednika (JavaScript). Stvarno pokretanje PCRE/Python/RE2 zahtijevalo bi WebAssembly mehanizme (stotine KB do MB, što je protivno načelu „bez ovisnosti“): **planirano, nije implementirano**.
- **ReDoS upozorenje**: već je postojalo (heuristično upozorenje + debugger koji otkriva katastrofalno povratno praćenje, ograničenje 1,5 s).

## 2.2.0: Perl isječak i provjera generiranog koda (2026-10-27)

- **Perl** dodan u karticu Code (`while ($text =~ m'…'flags) { print "$&\n"; }`; granici s jednostrukim navodnicima kako se `$` i `@` u uzorku nikada ne bi interpolirali; i/m/s su preslikani, napomene za `\d \w \s` na Unicode nizovima i za zastavicu sticky). Tekstovi pomoći na 8 jezika (fr/it/es/pt/de: strojni prijevod).
- **Provjera isječaka stvarnim mehanizmima** (`tests/codegen.test.mjs`): za 9 uzoraka generirani kod za Python, PHP, Go, Java, Ruby i Perl izvršava se stvarnim interpreterom/prevoditeljem instaliranim ovdje, a popis podudaranja uspoređuje se s JavaScript mehanizmom stranice (117 provjera, 52 stvarna izvršavanja, sve jednako). Slučajevi za Go (RE2) s lookaroundom/povratnom referencom ne izvršavaju se: test provjerava upozorava li isječak da se neće kompilirati. **C# se ne izvršava** (ovdje nema .NET-a), a isječak za Rust **nije dodan** (crate `regex` ovdje nije dostupan za provjeru).
- Time se provjerava *generirani kod*, a ne mehanizmi unutar RegexLaba: **PCRE/Python/RE2 se još uvijek ne izvršavaju na stranici** (to bi zahtijevalo WebAssembly mehanizme; protivno načelu „bez ovisnosti“) — **planirano, nije implementirano**.

## Povijest / Dnevnik promjena

### 2.2.0 — 2026-10-27 (prethodna: 2.1.0)

Perl isječak; test koji izvršava generirani kod u stvarnim interpreterima. Izvršavanje PCRE/Python/RE2 na stranici ostaje planirano.

### 2.1.0 — 2026-10-27 (prethodna: 2.0.0)

Generiranje koda za Java/C#/Ruby; 7 novih uzoraka u biblioteci; dijalekti PCRE/Python/RE2 ostaju tablica kompatibilnosti (stvarno izvršavanje planirano).

### 2.0.0 — 2026-10-26

- Vizualni debugger korak po korak s prijedlozima za prepisivanje protiv ReDoS-a, generator uzoraka iz primjera `+`/`-` i napomene o kompatibilnosti (PCRE/PHP, Python, RE2/Go). Testovi u `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Dodirne površine od najmanje 44 px na uređajima osjetljivima na dodir (`pointer:coarse`); radna površina je nepromijenjena.

### 1.2.8 — 2026-10-23

- Pooštren CSP: uklonjen `blob:` iz `script-src` (Worker s `blob:` i dalje je dopušten putem `worker-src`).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta.

### 1.2.5 — 2026-10-22
- Ograničenja duljine za uzorak (10 000 znakova), testni tekst (200 000), zamjenu i testne slučajeve, s prevedenom porukom: lijepljenje 1 MB više ne zamrzava stranicu (samo podudaranje već se izvršavalo u Web Workeru s istekom vremena).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.2.3 — 2026-10-22
- Mobilno: mali tekst povećan na najmanje 12 px; gumb „kopiraj podudaranja“ i poveznica u podnožju imaju veće dodirne površine (ReDoS istek vremena u Web Workeru već je postojao).

### 1.2.2 — 2026-10-22
- Oznake polja i gumba za čitače zaslona (regularni izraz, testni niz, zamjena, testovi, zatvori, jezik, tema) sada su prevedene i ažuriraju se pri promjeni jezika.

### 1.2.1 — 2026-10-22
- Ispravci prijevoda: naslov stranice i meta oznake sada prate jezik sučelja; uklonjeni preostali tekstovi na pogrešnom jeziku.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. — verzija 1.0.0
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći prolaz)
- Zastavica `v` (unicodeSets: operacije nad skupovima, npr. `[\p{L}--[a-z]]`); `u` i `v` međusobno se isključuju, a isječci za Python/PHP tretiraju je kao `u`. CSP: hash ponovno izračunat.

### 11. listopada 2026. (drugi prolaz)
- Kartica **Tests** sa slučajevima `+`/`-`; heuristično upozorenje za ugniježđene kvantifikatore; isječci za Python/Go/PHP ispravljeni za imenovane grupe i s napomenama o kompatibilnosti; novi tekstovi na svih 7 jezika. CSP: hash ponovno izračunat.

### 11. listopada 2026.
- Pristupačnost: glavni sadržaj omotan je u `<main>` (zaglavlje i podnožje ostaju zasebne orijentacijske točke); axe-core prijavljuje 0 povreda pri 1280 i 360 px.
- CSP: `script-src` koristi SHA-256 hash umjesto `'unsafe-inline'` (`blob:` worker i dalje je dopušten); provjereno s aktivnim CSP-om: podudaranje i worker rade.

## Licenca

MIT — vidi datoteku LICENSE.

## Revizija

Revizija: 2026-10-10 — tvrdnje iz README-a (bez mrežnih zahtjeva, pohrana samo u localStorage) odgovaraju kodu; nema `fetch`/CDN/WebSocket. Ispravci kontrasta i ARIA.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak

RegexLab je laboratorij za regularne izraze u jednoj datoteci: podudaranje uživo s isticanjem, objašnjenje, zamjena, isječci koda (JavaScript, Python, PHP, Go, Java, C#, Ruby), biblioteka od 22 uzorka i referentni list, na 8 jezika sučelja. Podudaranje se izvršava u Web Workeru s istekom od 1,5 s. Stanje se čuva u localStorageu; bez mrežnih zahtjeva i telemetrije. Licenca MIT.
