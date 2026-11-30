# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Laboratorium wyrażeń regularnych: testowanie na żywo, wyjaśnienia, zamiana, fragmenty kodu i biblioteka wzorców, w jednym pliku HTML.

**Aplikacja online:** https://chiuta.github.io/RegexLab/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

RegexLab to narzędzie do pisania i testowania wyrażeń regularnych JavaScriptu bezpośrednio w przeglądarce. Tekst testowy nigdy nie opuszcza Twojego urządzenia. Interfejs jest dostępny w ośmiu językach (angielski, rumuński, francuski, włoski, hiszpański, portugalski, niemiecki, węgierski); językiem domyślnym jest angielski.

## Funkcje

- **Debugger (2.0):** karta **Debugger** uruchamia zinstrumentowany matcher i krok po kroku pokazuje próby, przechwycenia i nawroty (backtracking) (przyciski poprzedni/następny, suwak, automatyczne odtwarzanie i „Następne dopasowanie”). Jest to uproszczony model silnika JavaScriptu (flagi `i m s`, pierwsze 400 znaków; bez lookbehind i `\p{…}`), używany wyłącznie do wyjaśnień. Jeśli matcher przekroczy 50 000 kroków, zatrzymuje się i zgłasza prawdopodobny katastrofalny backtracking, z propozycjami przepisania (`(a+)+` → `(a+)`, scalone sąsiednie powtórzenia, zduplikowane alternatywy; wskazówki dotyczące nakładania się), liczbą kroków przed/po na Twoim tekście oraz sprawdzeniem równoważności na Twoich próbkach.
- **Wzorzec z przykładów (2.0):** w **Tests** „Generate a pattern…” proponuje wzorzec na podstawie wierszy `+` i sprawdza go względem wierszy `-`. W **Code** tabela zgodności ostrzega o różnicach względem PCRE/PHP, Pythona i RE2/Go.
- Pole wzorca (`/.../`), flagi `g i m s u v y` (`u` i `v` wzajemnie się wykluczają), wskaźnik poprawności („poprawny” / błąd), liczba dopasowań i czas wykonania.
- Obszar **Test string** z podświetlaniem dopasowań.
- Karta **Tests**: przypadki testowe, po jednym w wierszu — `+ tekst` musi pasować, `- tekst` nie może; pokazuje wynik zaliczony/niezaliczony dla każdego przypadku oraz sumę (obliczane w tym samym Web Workerze, z tym samym limitem czasu).
- Statyczne (heurystyczne) ostrzeżenie o zagnieżdżonych kwantyfikatorach, zanim zostanie przekroczony limit czasu.
- Fragmenty kodu dostosowują nazwane grupy dla Pythona/Go (`(?P<n>…)`) i dodają uwagi, gdy składnia jest niedostępna (Go: brak lookaround/odwołań wstecznych; Python: brak `\p{…}`; PHP: `\p{…}` wymaga modyfikatora `u`).
- Siedem kart: **Matches** (dopasowania i grupy), **Explanation** (wyjaśnienie wzorca), **Replace** (zamiana z użyciem `$1`, `$2`, `$&`), **Code** (gotowe do wklejenia fragmenty dla JavaScript, Python, PHP, Go, Java, C# i Ruby), **Library** (22 gotowe wzorce, w ośmiu językach), **Tests** (przypadki testowe) i **Reference** (ściągawka).
- Ewaluacja działa w Web Workerze, z limitem czasu 1500 ms i komunikatem ostrzegawczym o możliwym „katastrofalnym backtrackingu”.
- Przyciski **Copy regex**, **Copy link** (stały odnośnik z wzorcem, flagami, tekstem i zamiennikiem we fragmencie `#` adresu URL) oraz **Reset**.
- Motyw jasny / ciemny (**Theme**), okno **About**.

## Przewodnik użytkownika

1. Otwórz stronę i wybierz język z listy rozwijanej języków w nagłówku.
2. Wpisz wzorzec w górnym polu i zaznacz potrzebne flagi.
3. Wklej lub wpisz tekst w **Test string**; wyniki pojawiają się natychmiast na karcie **Matches**.
4. Otwórz **Explanation**, aby zobaczyć rozbiór wzorca.
5. W **Replace** wpisz szablon zamiany (`$1`, `$2`, `$&`) i odczytaj wynik.
6. W **Code** skopiuj fragment dla wybranego języka przyciskiem ⧉.
7. W **Library** kliknij wzorzec, aby go załadować; w **Reference** znajdziesz podstawową składnię.
8. **Copy link** tworzy odnośnik z bieżącym stanem; **Reset** przywraca domyślny przykład; **Esc** zamyka okno About.

## Prywatność i sieć

- **Pamięć lokalna (localStorage):** siedem kluczy `regexlab-*`: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Pozostają wyłącznie w Twojej przeglądarce.
- **Sieć:** kod nie zawiera żądań sieciowych, zewnętrznych skryptów ani czcionek. Okno About zawiera odnośniki (Buy Me a Coffee, strona internetowa, kontakt), które otwierają się dopiero po kliknięciu. Brak analityki i telemetrii.
- Odnośnik utworzony przez **Copy link** zawiera wzorzec i tekst testowy w adresie URL; nie udostępniaj go, jeśli tekst jest poufny.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Nowości w 2.1.0 i co nie jest zaimplementowane (2026-10-27)

- **Generowanie kodu**: oprócz JavaScriptu, Pythona, PHP i Go karta Code generuje teraz fragmenty dla **Java**, **C#** i **Ruby** (dostosowane znaki ucieczki i flagi; uwagi tam, gdzie składnia się różni). Fragmenty Java i Ruby zostały sprawdzone przez kompilację/uruchomienie na przykładzie z `\d`, cudzysłowami i flagami.
- **Biblioteka popularnych wyrażeń**: 7 nowych wzorców w kategorii „Programowanie i web” (UUID, wersja semantyczna SemVer — oficjalne wyrażenie z semver.org, adres MAC, czas 24-godzinny, powtórzone słowo, odnośnik Markdown, białe znaki na początku/końcu); biblioteka ma teraz 22 wzorce. Każdy został przetestowany próbkami pozytywnymi i negatywnymi.
- **Inne dialekty (PCRE, Python, RE2/Go)**: pozostają **tabelą zgodności i konwersjami we fragmentach kodu**, a nie rzeczywistym wykonaniem; silnikiem jest silnik przeglądarki (JavaScript). Rzeczywiste uruchamianie PCRE/Python/RE2 wymagałoby silników WebAssembly (setki KB do MB, wbrew zasadzie „bez zależności”): **planowane, niezaimplementowane**.
- **Alert ReDoS**: już istniał (heurystyczne ostrzeżenie + debugger wykrywający katastrofalny backtracking, limit 1,5 s).

## 2.2.0: Fragment Perla i weryfikacja wygenerowanego kodu (2026-10-27)

- **Perl** dodany do karty Code (`while ($text =~ m'…'flags) { print "$&\n"; }`; ograniczniki w apostrofach, aby `$` i `@` we wzorcu nigdy nie były interpolowane; i/m/s zmapowane, uwagi dotyczące `\d \w \s` w ciągach Unicode i flagi sticky). Teksty pomocy w 8 językach (fr/it/es/pt/de: tłumaczenie maszynowe).
- **Weryfikacja fragmentów rzeczywistymi silnikami** (`tests/codegen.test.mjs`): dla 9 wzorców wygenerowany kod Pythona, PHP, Go, Javy, Ruby i Perla jest uruchamiany za pomocą rzeczywistego interpretera/kompilatora zainstalowanego tutaj, a lista dopasowań jest porównywana z silnikiem JavaScript strony (117 sprawdzeń, 52 rzeczywiste uruchomienia, wszystkie zgodne). Przypadki Go (RE2) z lookaround/odwołaniem wstecznym nie są uruchamiane: test sprawdza, czy fragment ostrzega, że się nie skompiluje. **C# nie jest uruchamiany** (brak tu .NET), a fragment dla Rusta **nie został dodany** (crate `regex` nie jest tu dostępny, aby go zweryfikować).
- To weryfikuje *wygenerowany kod*, a nie silniki wewnątrz RegexLab: **PCRE/Python/RE2 nadal nie są wykonywane na stronie** (wymagałoby to silników WebAssembly; wbrew zasadzie „bez zależności”) — **planowane, niezaimplementowane**.

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27 (poprzednia: 2.1.0)

Fragment Perla; test uruchamiający wygenerowany kod w rzeczywistych interpreterach. Wykonywanie PCRE/Python/RE2 na stronie pozostaje planowane.

### 2.1.0 — 2026-10-27 (poprzednia: 2.0.0)

Generowanie kodu Java/C#/Ruby; 7 nowych wzorców w bibliotece; dialekty PCRE/Python/RE2 pozostają tabelą zgodności (rzeczywiste wykonanie planowane).

### 2.0.0 — 2026-10-26

- Wizualny debugger krok po kroku z propozycjami przepisania przeciw ReDoS, generator wzorców z przykładów `+`/`-` i uwagi o zgodności (PCRE/PHP, Python, RE2/Go). Testy w `tests/debugger.test.mjs`.

### 1.2.9 — 2026-10-23

- Obszary dotyku o rozmiarze co najmniej 44 px na urządzeniach dotykowych (`pointer:coarse`); wersja na komputery bez zmian.

### 1.2.8 — 2026-10-23

- Zaostrzona CSP: usunięto `blob:` z `script-src` (Worker z `blob:` pozostaje dozwolony przez `worker-src`).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu.

### 1.2.5 — 2026-10-22
- Limity długości dla wzorca (10 000 znaków), tekstu testowego (200 000), zamiennika i przypadków testowych, z przetłumaczonym komunikatem: wklejenie 1 MB nie zawiesza już strony (samo dopasowywanie już działało w Web Workerze z limitem czasu).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.3 — 2026-10-22
- Mobilnie: mały tekst powiększony do co najmniej 12 px; przycisk „kopiuj dopasowania” i odnośnik w stopce mają większe obszary dotyku (limit czasu ReDoS w Web Workerze już istniał).

### 1.2.2 — 2026-10-22
- Etykiety pól i przycisków dla czytników ekranu (wyrażenie regularne, ciąg testowy, zamiennik, testy, zamknij, język, motyw) są teraz przetłumaczone i aktualizują się przy zmianie języka.

### 1.2.1 — 2026-10-22
- Poprawki tłumaczeń: tytuł strony i metaznaczniki podążają teraz za językiem interfejsu; usunięto pozostałe teksty w niewłaściwym języku.

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 — wersja 1.0.0
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji

### 11 października 2026 (trzecie przejście)
- Flaga `v` (unicodeSets: operacje na zbiorach, np. `[\p{L}--[a-z]]`); `u` i `v` wzajemnie się wykluczają, a fragmenty Python/PHP traktują ją jak `u`. CSP: hash przeliczony ponownie.

### 11 października 2026 (drugie przejście)
- Karta **Tests** z przypadkami `+`/`-`; heurystyczne ostrzeżenie o zagnieżdżonych kwantyfikatorach; fragmenty Python/Go/PHP poprawione dla nazwanych grup i z uwagami o zgodności; nowe teksty we wszystkich 7 językach. CSP: hash przeliczony ponownie.

### 11 października 2026
- Dostępność: główna treść jest owinięta w `<main>` (nagłówek i stopka pozostają osobnymi landmarkami); axe-core zgłasza 0 naruszeń przy 1280 i 360 px.
- CSP: `script-src` używa skrótu SHA-256 zamiast `'unsafe-inline'` (worker z `blob:` nadal jest dozwolony); zweryfikowano przy aktywnej CSP: dopasowywanie i worker działają.

## Licencja

MIT — zob. plik LICENSE.

## Audyt

Audyt: 2026-10-10 — twierdzenia README (brak żądań sieciowych, przechowywanie tylko w localStorage) zgadzają się z kodem; brak `fetch`/CDN/WebSocket. Poprawki kontrastu i ARIA.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie

RegexLab to laboratorium wyrażeń regularnych w jednym pliku: dopasowywanie na żywo z podświetlaniem, wyjaśnienia, zamiana, fragmenty kodu (JavaScript, Python, PHP, Go, Java, C#, Ruby), biblioteka 22 wzorców i ściągawka, w 8 językach interfejsu. Dopasowywanie działa w Web Workerze z limitem czasu 1,5 s. Stan jest przechowywany w localStorage; brak żądań sieciowych i telemetrii. Licencja MIT.
