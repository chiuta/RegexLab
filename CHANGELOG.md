# Jurnal de modificări — RegexLab

## 2.4.0 — 2026-11-29

- Nou în Bibliotecă: **IBAN internațional** (țară + 2 cifre de control + grupe de 4; butonul de verificare aplică testul mod 97) și **cod poștal România** (șase cifre; nu verifică existența codului, iar orice număr de șase cifre se potrivește, lucru spus în descriere). Nume și descrieri în 8 limbi (șase asistate de AI).
- Teste: `tests/library.test.mjs` (cazuri pozitive și negative pentru e-mail, telefon RO, cod poștal, IBAN RO și internațional; toate tiparele compilează; nume/descrieri complete în 8 limbi; verificarea mod 97; încărcarea în tester). `window.RLLibrary` expune lista pentru teste.
- Verificarea CNP/IBAN a textului de test (cifră de control) exista deja de la tura anterioară (`tests/validators.test.mjs`).
- Limite: tiparele sunt euristici, nu validatori oficiali; IBAN-ul internațional se termină în cifre (câteva țări cu IBAN terminat în litere nu sunt acoperite); telefonul fix RO nu e în bibliotecă.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.2 — 2026-11-03

Destinații «Trimite către…» pentru pașaportul de învățare: adăugate FENARIUM și MENSURA (registrul de aplicații-țintă reinjectat din hub).

## 2.2.1 — 2026-11-03

Pașaport de învățare comun (FFF): „Notează în pașaport”, repetări eșalonate, export/import passport/fff și certificat tipărabil auto-declarat; local, fără server.

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27 (anterior: 2.1.0)

- Nou: fragment Perl în fila Cod (delimitatori `m'…'` fără interpolare). Ajutorul menționează Perl în 7 limbi.
- Nou: `tests/codegen.test.mjs` rulează fragmentele generate în Python, PHP, Go, Java, Ruby și Perl cu interpretoarele reale și compară potrivirile cu motorul JS (117 verificări).
- Nu implementat: execuția reală PCRE/Python/RE2 în pagină (motoare WASM; planificat); fragment Rust și rularea C# (neverificabile aici).

## 2.1.0 — 2026-10-27 (anterior: 2.0.0)

- Nou: generare de cod pentru Java, C# și Ruby în fila Cod (testate: Java compilat, Ruby rulat).
- Nou: 7 modele în biblioteca de expresii frecvente (categoria „Dezvoltare & web”), în 8 limbi; testate pe exemple pozitive/negative.
- Textul de ajutor din aplicație actualizat (limbile de export).
- README: „Stare: stabil”, „Offline: complet”.
- Nu implementat: execuție reală PCRE/Python/RE2 (necesită motoare WASM — planificat); alerta ReDoS exista deja.
