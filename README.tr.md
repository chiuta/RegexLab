# RegexLab

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında düzenli ifade laboratuvarı: canlı test, açıklamalar, değiştirme, kod parçacıkları ve desen kütüphanesi.

**Canlı uygulama:** https://chiuta.github.io/RegexLab/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

RegexLab, JavaScript düzenli ifadelerini doğrudan tarayıcıda yazmak ve test etmek için bir araçtır. Test metni cihazınızdan asla çıkmaz. Arayüz sekiz dilde sunulur (İngilizce, Romence, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca, Macarca); varsayılan dil İngilizcedir.

## Özellikler

- **Hata ayıklayıcı (2.0):** **Debugger** sekmesi, araçlandırılmış bir eşleştirici çalıştırır ve denemeleri, yakalamaları ve geri izlemeyi (backtracking) adım adım gösterir (önceki/sonraki düğmeleri, kaydırıcı, otomatik oynatma ve "Next match"). JavaScript motorunun basitleştirilmiş bir modelidir (`i m s` bayrakları, ilk 400 karakter; lookbehind ve `\p{…}` yok) ve yalnızca açıklama amacıyla kullanılır. Eşleştirici 50.000 adımı aşarsa durur ve olası yıkıcı geri izlemeyi (catastrophic backtracking) yeniden yazma önerileriyle (`(a+)+` → `(a+)`, birleştirilmiş bitişik tekrarlar, yinelenen alternatifler; örtüşmeler için ipuçları), metniniz üzerinde önceki/sonraki adım sayısıyla ve örnekleriniz üzerinde bir denklik denetimiyle birlikte bildirir.
- **Örneklerden desen (2.0):** **Tests** içinde "Generate a pattern…", `+` satırlarından bir desen önerir ve onu `-` satırlarına karşı denetler. **Code** içinde bir uyumluluk tablosu, PCRE/PHP, Python ve RE2/Go ile farkları bildirir.
- Desen alanı (`/.../`), `g i m s u v y` bayrakları (`u` ve `v` birbirini dışlar), geçerlilik göstergesi ("valid" / hata), eşleşme sayısı ve çalışma süresi.
- Eşleşmelerin vurgulandığı **Test string** alanı.
- **Tests** sekmesi: satır başına bir test durumu — `+ text` eşleşmeli, `- text` eşleşmemeli; her durum için geçti/kaldı sonucunu ve toplamı gösterir (aynı Web Worker içinde, aynı zaman sınırıyla değerlendirilir).
- İç içe niceleyiciler için, zaman aşımına ulaşılmadan önce statik (sezgisel) uyarı.
- Kod parçacıkları, Python/Go için adlandırılmış grupları uyarlar (`(?P<n>…)`) ve sözdizimi mevcut olmadığında notlar ekler (Go: lookaround/geri başvuru yok; Python: `\p{…}` yok; PHP: `\p{…}` için `u` değiştiricisi gerekir).
- Yedi sekme: **Matches** (eşleşmeler ve gruplar), **Explanation** (desenin açıklaması), **Replace** (`$1`, `$2`, `$&` ile değiştirme), **Code** (JavaScript, Python, PHP, Go, Java, C# ve Ruby için yapıştırmaya hazır parçacıklar), **Library** (sekiz dilde 22 hazır desen), **Tests** (test durumları) ve **Reference** (başvuru sayfası).
- Değerlendirme bir Web Worker içinde, 1500 ms zaman sınırıyla çalışır ve olası "catastrophic backtracking" için bir uyarı mesajı verir.
- **Copy regex**, **Copy link** (desen, bayraklar, metin ve değiştirmeyi URL'nin `#` parçasında taşıyan kalıcı bağlantı) ve **Reset** düğmeleri.
- Açık / koyu tema (**Theme**), **About** penceresi.

## Kullanım kılavuzu

1. Sayfayı açın ve üst bilgideki dil açılır listesinden dili seçin.
2. Deseni üstteki alana yazın ve istediğiniz bayrakları işaretleyin.
3. Metni **Test string** alanına yapıştırın veya yazın; sonuçlar hemen **Matches** sekmesinde görünür.
4. Desenin ayrıntılı dökümü için **Explanation** sekmesini açın.
5. **Replace** içinde değiştirme şablonunu (`$1`, `$2`, `$&`) yazın ve sonucu okuyun.
6. **Code** içinde, istediğiniz dil için parçacığı ⧉ düğmesiyle kopyalayın.
7. **Library** içinde bir desen yüklemek için üzerine tıklayın; **Reference** içinde temel sözdizimini bulursunuz.
8. **Copy link** geçerli durumla bir bağlantı oluşturur; **Reset** varsayılan örneğe döner; **Esc** About penceresini kapatır.

## Gizlilik ve ağ

- **Yerel depolama (localStorage):** yedi `regexlab-*` anahtarı: `regexlab-pattern`, `regexlab-flags`, `regexlab-subject`, `regexlab-replace`, `regexlab-tests`, `regexlab-lang`, `regexlab-theme`. Yalnızca tarayıcınızda kalırlar.
- **Ağ:** kod ağ isteği, harici betik veya yazı tipi içermez. About penceresi, yalnızca tıklandığında açılan bağlantılar (Buy Me a Coffee, web sitesi, iletişim) içerir. Analitik veya telemetri yoktur.
- **Copy link** ile oluşturulan bağlantı, deseni ve test metnini URL içinde barındırır; metin hassassa paylaşmayın.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan çalışır.

## 2.1.0'daki yenilikler ve uygulanmayanlar (2026-10-27)

- **Kod üretimi**: JavaScript, Python, PHP ve Go'ya ek olarak Code sekmesi artık **Java**, **C#** ve **Ruby** için parçacıklar üretir (kaçış ve bayraklar uyarlandı; sözdiziminin farklı olduğu yerlerde notlar). Java ve Ruby parçacıkları, `\d`, tırnak işaretleri ve bayraklar içeren bir örnek üzerinde derlenerek/çalıştırılarak denetlendi.
- **Yaygın ifadeler kütüphanesi**: "Developer & web" kategorisinde 7 yeni desen (UUID, anlamsal sürüm SemVer — semver.org'un resmî ifadesi, MAC adresi, 24 saat biçimli saat, tekrarlanan sözcük, Markdown bağlantısı, baştaki/sondaki boşluk); kütüphanede artık 22 desen var. Her biri olumlu ve olumsuz örneklerle test edildi.
- **Diğer lehçeler (PCRE, Python, RE2/Go)**: gerçek çalıştırma değil, **bir uyumluluk tablosu ve kod parçacıklarındaki dönüştürmeler** olarak kalır; motor tarayıcınınkidir (JavaScript). PCRE/Python/RE2'yi gerçekten çalıştırmak WebAssembly motorları gerektirirdi (yüzlerce KB ile MB arası; "bağımlılık yok" ilkesine aykırı): **planlandı, uygulanmadı**.
- **ReDoS uyarısı**: zaten vardı (sezgisel uyarı + yıkıcı geri izlemeyi algılayan hata ayıklayıcı, 1,5 sn sınırı).

## 2.2.0: Perl parçacığı ve üretilen kodun doğrulanması (2026-10-27)

- **Perl**, Code sekmesine eklendi (`while ($text =~ m'…'flags) { print "$&\n"; }`; desendeki `$` ve `@` karakterlerinin asla enterpole edilmemesi için tek tırnaklı sınırlayıcılar; i/m/s eşlendi, Unicode dizelerinde `\d \w \s` ve yapışkan (sticky) bayrak için notlar). Yardım metinleri 8 dilde (fr/it/es/pt/de: makine çevirisi).
- **Parçacıkların gerçek motorla doğrulanması** (`tests/codegen.test.mjs`): 9 desen için üretilen Python, PHP, Go, Java, Ruby ve Perl kodu burada kurulu gerçek yorumlayıcı/derleyici ile çalıştırılır ve eşleşme listesi sayfanın JavaScript motoruyla karşılaştırılır (117 denetim, 52 gerçek çalıştırma, hepsi eşit). Lookaround/geri başvuru içeren Go (RE2) durumları çalıştırılmaz: test, parçacığın derlenmeyeceği konusunda uyardığını denetler. **C# çalıştırılmaz** (burada .NET yok) ve bir Rust parçacığı **eklenmedi** (doğrulamak için `regex` crate'i burada mevcut değil).
- Bu, RegexLab içindeki motorları değil, *üretilen kodu* doğrular: **PCRE/Python/RE2 sayfada hâlâ çalıştırılmıyor** (WebAssembly motorları gerektirirdi; "bağımlılık yok" ilkesine aykırı) — **planlandı, uygulanmadı**.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27 (önceki: 2.1.0)

Perl parçacığı; üretilen kodu gerçek yorumlayıcılarda çalıştıran test. PCRE/Python/RE2'nin sayfada çalıştırılması planlı olarak kalıyor.

### 2.1.0 — 2026-10-27 (önceki: 2.0.0)

Java/C#/Ruby kod üretimi; 7 yeni kütüphane deseni; PCRE/Python/RE2 lehçeleri bir uyumluluk tablosu olarak kalıyor (gerçek çalıştırma planlı).

### 2.0.0 — 2026-10-26

- ReDoS'a karşı yeniden yazma önerileri olan adım adım görsel hata ayıklayıcı, `+`/`-` örneklerinden desen üreteci ve uyumluluk notları (PCRE/PHP, Python, RE2/Go). Testler `tests/debugger.test.mjs` içinde.

### 1.2.9 — 2026-10-23

- Dokunmatik cihazlarda en az 44 px dokunma hedefleri (`pointer:coarse`); masaüstü değişmedi.

### 1.2.8 — 2026-10-23

- CSP sıkılaştırıldı: `script-src` içinden `blob:` kaldırıldı (`blob:` Worker, `worker-src` aracılığıyla hâlâ izinli).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu.

### 1.2.5 — 2026-10-22
- Desen (10.000 karakter), test metni (200.000), değiştirme ve test durumları için uzunluk sınırları, çevrilmiş bir mesajla: 1 MB yapıştırmak artık sayfayı dondurmuyor (eşleştirmenin kendisi zaten zaman aşımlı bir Web Worker içinde çalışıyordu).

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, clickjacking karşıtı koruma

### 1.2.3 — 2026-10-22
- Mobil: küçük metin en az 12 px'e çıkarıldı; "copy matches" düğmesi ve alt bilgi bağlantısı daha büyük dokunma hedeflerine sahip (Web Worker içindeki ReDoS zaman aşımı zaten vardı).

### 1.2.2 — 2026-10-22
- Ekran okuyucular için alan ve düğme etiketleri (düzenli ifade, test dizesi, değiştirme, testler, kapat, dil, tema) artık çevriliyor ve dil değiştiğinde güncelleniyor.

### 1.2.1 — 2026-10-22
- Çeviri düzeltmeleri: sayfa başlığı ve meta etiketleri artık arayüz dilini izliyor; yanlış dilde kalan metinler kaldırıldı.

### 1.1.0 — 2026-10-14
- Yedek kopya ve veri etiketleme (fff-kit).

### 12 Ekim 2026 — sürüm 1.0.0
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü tur)
- `v` bayrağı (unicodeSets: küme işlemleri, ör. `[\p{L}--[a-z]]`); `u` ve `v` birbirini dışlar ve Python/PHP parçacıkları onu `u` olarak ele alır. CSP: karma yeniden hesaplandı.

### 11 Ekim 2026 (ikinci tur)
- `+`/`-` durumlarıyla **Tests** sekmesi; iç içe niceleyiciler için sezgisel uyarı; Python/Go/PHP parçacıkları adlandırılmış gruplar için düzeltildi ve uyumluluk notları eklendi; 7 dilin hepsinde yeni metinler. CSP: karma yeniden hesaplandı.

### 11 Ekim 2026
- Erişilebilirlik: ana içerik `<main>` içine alındı (üst bilgi ve alt bilgi ayrı landmark olarak kalır); axe-core 1280 ve 360 px'te 0 ihlal bildiriyor.
- CSP: `script-src`, `'unsafe-inline'` yerine bir SHA-256 karması kullanıyor (`blob:` worker hâlâ izinli); CSP etkinken doğrulandı: eşleştirme ve worker çalışıyor.

## Lisans

MIT — LICENSE dosyasına bakın.

## Denetim

Denetim: 2026-10-10 — README'nin iddiaları (ağ isteği yok, depolama yalnızca localStorage'da) kodla uyuşuyor; `fetch`/CDN/WebSocket yok. Kontrast ve ARIA düzeltmeleri.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Özet

RegexLab, tek dosyalı bir düzenli ifade laboratuvarıdır: vurgulamalı canlı eşleştirme, açıklama, değiştirme, kod parçacıkları (JavaScript, Python, PHP, Go, Java, C#, Ruby), 22 desenlik bir kütüphane ve bir başvuru sayfası, 8 arayüz dilinde. Eşleştirme, 1,5 sn zaman aşımlı bir Web Worker içinde çalışır. Durum localStorage'da tutulur; ağ isteği veya telemetri yoktur. MIT lisansı.
