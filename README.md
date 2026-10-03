# Ambra — Dijital QR Menü (Demo)

Kafe ve restoranlar için hazırlanmış, mobil öncelikli, şık bir QR menü örneği.
**Ambra** kurgusal bir “Coffee & Kitchen” işletmesidir; proje, işletmelere gösterilecek bir portföy/demo olarak tasarlandı.

- **Canlı demo:** https://ambra-qr-menu.netlify.app (masa örneği: https://ambra-qr-menu.netlify.app/masa/12)
- **Menü:** `index.html` (masa numarasıyla açmak için `?masa=12`)
- **Masa kartları:** `qr.html` (yazdırılabilir, QR kodlu A6 kartlar)

## Öne çıkan özellikler

| Misafir için | İşletme için |
| --- | --- |
| Uygulama indirmeden anında açılır | Tüm içerik tek dosyadan yönetilir (`assets/js/menu-data.js`) |
| Türkçe / İngilizce, tek dokunuşla | Ürünü “Tükendi” yapmak tek satır: `soldOut: true` |
| Koyu / açık tema | Masa bazlı QR (`?masa=7` veya `/masa/7`) |
| Kategori çubuğu, kaydırırken aktif kategori takibi | Yazdırılabilir masa kartı üretici (A4'e 4 adet A6) |
| Türkçe karakterlere duyarsız anlık arama | Garson çağır / hesap iste / kartla ödeme butonları (demo) |
| Vegan, vejetaryen, glutensiz filtreleri | Açık / kapalı durumu, İstanbul saatine göre otomatik |
| 14 AB alerjeni için “içermesin” filtresi | Wi-Fi şifresi kopyalama, yol tarifi, telefon |
| Ürün detayı: kalori, gramaj, hazırlık süresi, alerjenler | “Yanında iyi gider” ile çapraz satış önerisi |
| Seçenekler (boy, süt, şurup, pişirme…) ve canlı fiyat | KDV, servis ücreti, alerjen ve basılı menü bilgilendirmesi |
| “Listem”: seçimleri not alıp garsona tam ekran gösterme | Masaüstünde QR'lı vitrin görünümü (sunum için) |

Animasyonlar: açılış logosu, hero'da yavaş yakınlaşma, kaydırınca beliren ürünler, yaylı alt sayfalar (aşağı kaydırarak kapanır), sepete ekleme geri bildirimi. `prefers-reduced-motion` açıksa animasyonlar kapanır.

## Menüyü düzenleme

`assets/js/menu-data.js` içindeki her ürün şu yapıdadır:

```js
{
  id: "latte",                       // görsel adı: assets/img/latte-s.webp ve latte-l.webp
  name: { tr: "Caffè Latte", en: "Caffè Latte" },
  desc: { tr: "…", en: "…" },
  price: 160, kcal: 150, gram: 300, prep: 3,
  tags: ["popular", "vegan", "gf", "chef", "new", "veg", "spicy"],
  allergens: ["milk", "gluten", "nuts"],
  options: [{ name: { tr: "Boy", en: "Size" }, required: true,
              choices: [{ tr: "Küçük", en: "Small", add: 0 }, { tr: "Büyük", en: "Large", add: 35 }] }],
  pairing: "tiramisu",               // “Yanında iyi gider” önerisi
  soldOut: false
}
```

İşletme bilgileri (adres, saatler, Wi-Fi, servis ücreti) aynı dosyanın en üstündeki `brand` nesnesindedir.

## Yerelde çalıştırma

Derleme adımı yoktur; saf HTML/CSS/JS.

```bash
python3 -m http.server 5173
```

## Yayınlama

Netlify için `netlify.toml` hazırdır (önbellek başlıkları ve `/masa/:no` kısa yolu dahil). Yayın klasörü projenin köküdür.

## Krediler

- Yemek ve mekân fotoğrafları: [Unsplash](https://unsplash.com) (Unsplash Lisansı)
- İkonlar: [Lucide](https://lucide.dev) (ISC)
- QR matrisi: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT)
- Yazı tipleri: Cormorant Garamond ve Manrope (Google Fonts, OFL)
