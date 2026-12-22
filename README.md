# Buluşalım

Arkadaş grubunun ortak boş zamanını bulmak için küçük bir web uygulaması. React, Vite ve Firebase (Firestore) ile yazıldı.

## Nasıl çalışır?

1. Bir etkinlik oluşturulur.
2. Herkes adını yazar ve müsait olduğu saatleri tablo üzerinde boyar.
3. Isı haritası en uygun zamanları gösterir.
4. Etkinlik kesinleşince takvime eklemek için `.ics` dosyası indirilebilir.

## Yerelde çalıştırma

Node.js 18 veya 20 ve üzeri gerekir.

```bash
npm install
npm run dev
```

Tarayıcıda http://localhost:5173 adresini aç.

## Klasör yapısı

| Dosya | Görevi |
| --- | --- |
| `src/App.jsx` | Etkinlikleri dinler, hangi sayfanın açılacağını seçer |
| `src/components/Home.jsx` | Ana sayfa |
| `src/components/EventForm.jsx` | Etkinlik oluşturma |
| `src/components/EventPage.jsx` | Etkinlik sayfası (sekmeler, kayıt) |
| `src/components/MyAvailability.jsx` | Boyayarak müsaitlik seçme |
| `src/components/Results.jsx` | Isı haritası ve en uygun zamanlar |
| `src/components/Grid.jsx` | Gün x saat tablosu |
| `src/components/FinalCard.jsx` | Kesinleşen etkinlik ve `.ics` indirme |
| `firestore.rules` | Veritabanı erişim kuralları |
