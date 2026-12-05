# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Nusha:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam (ağ soravları yoq)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir HTML dosyasında muntazam ifadeler laboratoriyası: canlı sınav, añlatmalar, deñiştirme, kod parçaları ve nümüneler kütüphanesi.

**Canlı ilova:** https://chiuta.github.io/RegexLab/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

RegexLab — JavaScript muntazam ifadelerini doğrudan brauzerde yazmaq ve sınamaq içün bir aletdir. Sınav metni qurğuñızdan asla çıqmay. Interfeys sekiz tilde (inglizce, romence, fransızca, italyanca, ispanca, portugalca, nemisçe, macarca); kösterilgen til — inglizce.

## İmkânlar

- **Hata ayıqlayıcı (2.0):** **Debugger** sekmesi esaplanğan bir eşleştiriciyi çalıştırıp, denemelerni, tutuvlarnı ve keri izlemeni (backtracking) adım-adım köstere (evelki/soñki düğmeler, sürgüç, avtomatik oynatma ve "Next match"). Bu, JavaScript motorınıñ sadeleştirilgen modelidir (`i m s` bayraqları, ilk 400 işaret; lookbehind ve `\p{…}` yoq) ve yalñız añlatma içün qullanılır. Eşleştirici 50 000 adımnı aşsa, toqtap, mümkün felâketli keri izlemeni (catastrophic backtracking) qayta yazma teklifleri bilen (`(a+)+` → `(a+)`, birleştirilgen ğanaşıq tekrarlar, eki ketme alternativler; üst-üste tüşüvler içün işaretler), metniñizde adım sayısı evel/soñ ve nümüneleriñizde teñlik teşkerüvi bilen haber bere.
- **Nümünelerden nümüne (2.0):** **Tests** içinde "Generate a pattern…" `+` satırlarından bir nümüne teklif etip, onı `-` satırlarına qarşı teşkerir. **Code** içinde bir uyuşuv cedveli PCRE/PHP, Python ve RE2/Go ile ferqler aqqında haber bere.
- Nümüne meydanı (`/.../`), `g i m s u v y` bayraqları (`u` ve `v` biri-birini çetleştire), keçerlilik köstericisi ("valid" / hata), eşleşüv sayısı ve işleme vaqtı.
- Eşleşüvler belgilengen **Test string** sahası.
- **Tests** sekmesi: her satırda bir sınav alı — `+ text` eşleşmeli, `- text` eşleşmemeli; her al içün keçti/keçmedi ve umumiy cemini köstere (aynı Web Worker içinde, aynı vaqt sıñırı ile esaplanır).
- İç-içe niceleyiciler içün, vaqt aşuvına yetişmezden evel statik (evristik) tenbi.
- Kod parçaları Python/Go içün adlandırılğan gruppalarnı uyğunlaştıra (`(?P<n>…)`) ve sintaksis mevcut olmağanda añlatmalar ekley (Go: lookaround/keri havalelersiz; Python: `\p{…}` yoq; PHP: `\p{…}` içün `u` deñiştirici kerek).
- Yedi sekme: **Matches** (eşleşüvler ve gruppalar), **Explanation** (nümüneniñ añlatması), **Replace** (`$1`, `$2`, `$&` ile deñiştirme), **Code** (JavaScript, Python, PHP, Go, Java, C# ve Ruby içün qoymağa azır parçalar), **Library** (sekiz tilde 22 azır nümüne), **Tests** (sınav allar) ve **Reference** (malumat cedveli).
- Esaplama Web Worker içinde, 1500 ms vaqt sıñırı bilen ve mümkün "catastrophic backtracking" içün tenbi mesajı bilen yürgizile.
- **Copy regex**, **Copy link** (nümüne, bayraqlar, metin ve deñiştirmeni URL'niñ `#` parçasında taşığan daimiy bağlantı) ve **Reset** düğmeleri.
- Açıq / qara tema (**Theme**), **About** penceresi.

## Qullanıcı rehberi

1. Sayfanı açıñız ve başlıqtaki til listesinden tilni seçiñiz.
2. Nümüneni yuqarıdaki meydanğa yazıñız ve istegen bayraqlarnı işaretleñiz.
3. Metinni **Test string** içine qoyuñız yaki yazıñız; neticeler derhal **Matches** sekmesinde körüne.
4. Nümüneniñ tahlili içün **Explanation** sekmesini açıñız.
5. **Replace** içinde deñiştirme şablonını (`$1`, `$2`, `$&`) yazıñız ve neticeni oquñız.
6. **Code** içinde, istegen til içün parçanı ⧉ düğmesi ile köçüriñiz.
7. **Library** içinde nümüneni yüklemek içün üstüne çertiñiz; **Reference** içinde esas sintaksisni tapasıñız.
8. **Copy link** cari alnen bağlantı yaratır; **Reset** kösterilgen nümünege qaytarır; **Esc** About penceresini yaba.

## Mahremiyet ve ağ

- **Yerli saqlav (localStorage):** yedi `regexlab-*` açqıçı: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Olar yalñız brauzeriñizde qala.
- **Ağ:** kodda ağ soravları, haricî skriptler yaki şriftler yoq. About penceresinde yalñız çertkende açılğan bağlantılar bar (Buy Me a Coffee, veb-sayt, alâqa). Analitika yaki telemetriya yoq.
- **Copy link** ile yaratılğan bağlantı nümüneni ve sınav metnini URL içinde saqlay; metin hassas olsa, onı paylaşmañız.

## Yerlide / oflayn çalıştırma

`index.html` dosyasını yüklep brauzerde açıñız; internetsiz çalışa.

## 2.1.0'daki yeniliklär ve apqarılmağanlar (2026-10-27)

- **Kod yaratuv**: JavaScript, Python, PHP ve Go'dan ğayrı, Code sekmesi endi **Java**, **C#** ve **Ruby** içün parçalar yarata (qaçış ve bayraqlar uyğunlaştırıldı; sintaksis ferqli yerlerde añlatmalar). Java ve Ruby parçaları `\d`, tırnaqlar ve bayraqlı nümünede tercime etilip/çalıştırılıp teşkerildi.
- **Yayğın ifadeler kütüphanesi**: "Developer & web" kategoriyasında 7 yañı nümüne (UUID, manalı nusha SemVer — semver.org'nıñ resmiy ifadesi, MAC adresi, 24 saatlik vaqt, tekrarlanğan söz, Markdown bağlantısı, başındaki/soñundaki boşluqlar); kütüphanede endi 22 nümüne bar. Her biri müsbet ve menfiy nümünelerle sınaldı.
- **Başqa lehçeler (PCRE, Python, RE2/Go)**: aqiqiy çalıştırma degil, **bir uyuşuv cedveli ve kod parçalarındaki çevirmeler** olıp qala; motor — brauzerniñ (JavaScript) motoridir. PCRE/Python/RE2'ni aqiqaten çalıştırmaq WebAssembly motorlarını talap eter edi (yüzlerce KB'den MB'ge qadar; "bağlılıqsız" prensipine qarşı): **planlaştırıldı, apqarılmadı**.
- **ReDoS tenbisi**: evelden bar edi (evristik tenbi + felâketli keri izlemeni tapqan hata ayıqlayıcı, 1,5 san. sıñırı).

## 2.2.0: Perl parçası ve yaratılğan kodnıñ teşkerüvi (2026-10-27)

- **Perl** Code sekmesine ekslendi (`while ($text =~ m'…'flags) { print "$&\n"; }`; nümünedeki `$` ve `@` hiç bir vaqıt interpolyatsiya olunmasın dep bir tırnaqlı ayırıcılar; i/m/s uyğunlaştırıldı, Unicode satırlarında `\d \w \s` ve yapışqan (sticky) bayraq içün añlatmalar). Yardım metinleri 8 tilde (fr/it/es/pt/de: maşina tercimesi).
- **Parçalarnıñ aqiqiy motor ile teşkerüvi** (`tests/codegen.test.mjs`): 9 nümüne içün yaratılğan Python, PHP, Go, Java, Ruby ve Perl kodu mında qurulğan aqiqiy yorumlayıcı/tercimeci ile çalıştırıla ve eşleşüvler tizmesi sayfanıñ JavaScript motorı ile deñeştirile (117 teşkerüv, 52 aqiqiy çalıştırma, ekisi de aynı). Lookaround/keri havalelerli Go (RE2) allerı çalıştırılmay: sınav parçanıñ tercime olunmaycağı aqqında haber bergenini teşkere. **C# çalıştırılmay** (mında .NET yoq) ve Rust parçası **ekslenmedi** (teşkerüv içün `regex` crate'i mında yoq).
- Bu, RegexLab içindeki motorlarnı degil, *yaratılğan kodnı* teşkere: **PCRE/Python/RE2 sayfada yañı da çalıştırılmay** (WebAssembly motorlarını talap eter edi; "bağlılıqsız" prensipine qarşı) — **planlaştırıldı, apqarılmadı**.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27 (evelki: 2.1.0)

Perl parçası; yaratılğan kodnı aqiqiy yorumlayıcılarda çalıştırğan sınav. PCRE/Python/RE2'niñ sayfada çalıştırılması planlaştırılğan olıp qala.

### 2.1.0 — 2026-10-27 (evelki: 2.0.0)

Java/C#/Ruby kod yaratuvı; 7 yañı kütüphane nümünesi; PCRE/Python/RE2 lehçeleri uyuşuv cedveli olıp qala (aqiqiy çalıştırma planlaştırılğan).

### 2.0.0 — 2026-10-26

- ReDoS'qa qarşı qayta yazma teklifleri olğan adım-adım körgüzmeli hata ayıqlayıcı, `+`/`-` nümünelerinden nümüne yaratıcı ve uyuşuv añlatmaları (PCRE/PHP, Python, RE2/Go). Sınavlar `tests/debugger.test.mjs` içinde.

### 1.2.9 — 2026-10-23

- Sensorlı qurğularda eñ az 44 px sensorlı nişanlar (`pointer:coarse`); masaüstü deñişmedi.

### 1.2.8 — 2026-10-23

- CSP küçlendirildi: `script-src` içinden `blob:` çıqarıldı (`blob:` Worker `worker-src` vastasınen yañı da ruhsetli).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: sensorlı nişanlar ve eñ kiçik metin ölçüsi.

### 1.2.5 — 2026-10-22
- Nümüne (10 000 işaret), sınav metni (200 000), deñiştirme ve sınav allar içün uzunlıq sıñırları, tercime etilgen mesaj bilen: 1 MB qoyuv endi sayfanı donduırmay (eşleştirmeniñ özü evelden vaqt aşuvlı Web Worker içinde çalışa edi).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: 600 000 iteratsiyalı PBKDF2, clickjacking'ge qarşı qorçalav

### 1.2.3 — 2026-10-22
- Mobil: kiçik metin eñ az 12 px'e köterildi; "copy matches" düğmesi ve altlıqtaki bağlantı daa büyük basuv yerlerine saip (Web Worker içindeki ReDoS vaqt aşuvı evelden bar edi).

### 1.2.2 — 2026-10-22
- Ekran oquyıcılar içün meydan ve düğme yarlıqları (muntazam ifade, sınav satırı, deñiştirme, sınavlar, yapmaq, til, tema) endi tercime etile ve til deñişkende yañarta.

### 1.2.1 — 2026-10-22
- Tercime tüzetmeleri: sayfa serlevası ve meta etiketleri endi interfeys tilini ketkeler; yanlış tilde qalğan metinler çıqarıldı.

### 1.1.0 — 2026-10-14
- Yedek nusha ve malümat belgilemesi (fff-kit).

### 12 oktyabr 2026 — nusha 1.0.0
- 1.0.0 — 2026-10-12: nusha ve soñki yañartma tarihı ilovada kösterile

### 11 oktyabr 2026 (üçünci keçiş)
- `v` bayrağı (unicodeSets: toplam amelleri, meselâ `[\p{L}--[a-z]]`); `u` ve `v` biri-birini çetleştire, Python/PHP parçaları onı `u` kibi qabul ete. CSP: heş qayta esaplandı.

### 11 oktyabr 2026 (ekinci keçiş)
- `+`/`-` allı **Tests** sekmesi; iç-içe niceleyiciler içün evristik tenbi; Python/Go/PHP parçaları adlandırılğan gruppalar içün tüzetildi ve uyuşuv añlatmaları ekslendi; 7 tilniñ cümlesinde yañı metinler. CSP: heş qayta esaplandı.

### 11 oktyabr 2026
- Erişilebilirlik: esas mundericesi `<main>` içine alındı (başlıq ve altlıq ayrı orientirler olıp qala); axe-core 1280 ve 360 px'te 0 bozuv haber bere.
- CSP: `script-src` `'unsafe-inline'` yerine SHA-256 heşini qullana (`blob:` worker yañı da ruhsetli); faal CSP ile teşkerildi: eşleştirme ve worker çalışa.

## Ruhsetname

MIT — LICENSE dosyasına baqıñız.

## Teşkerüv

Teşkerüv: 2026-10-10 — README'niñ davaları (ağ soravları yoq, saqlav yalñız localStorage'da) kodğa uyğun; `fetch`/CDN/WebSocket yoq. Kontrast ve ARIA tüzetmeleri.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alâqa: alexio@trom.tf

## Icmal

RegexLab — bir dosyalı muntazam ifadeler laboratoriyasıdır: belgilengen canlı eşleştirme, añlatma, deñiştirme, kod parçaları (JavaScript, Python, PHP, Go, Java, C#, Ruby), 22 nümüneli kütüphane ve malumat cedveli, 8 interfeys tilinde. Eşleştirme 1,5 san. vaqt aşuvlı Web Worker içinde çalışa. Vaziyet localStorage'da saqlanıla; ağ soravları yaki telemetriya yoq. MIT ruhsetnamesi.
