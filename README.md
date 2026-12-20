# Buluşalım

React + Vite + Firebase (Firestore) ile arkadaş grubu ortak zaman bulucu.

## 1. Firebase kurulumu (bir kere)
1. https://console.firebase.google.com adresinde yeni proje aç.
2. Build > Firestore Database > Create database (production mode, yakın bir bölge).
3. Firestore > Rules sekmesine `firestore.rules` dosyasının içeriğini yapıştırıp Publish et.
4. Proje ayarları > Genel > "</>" ile web uygulaması ekle. Çıkan `firebaseConfig` değerlerini `src/firebase.js` içine yapıştır.

## 2. Çalıştırma
```
npm install
npm run dev
```
Tarayıcıda http://localhost:5173 adresini aç.

## 3. GitHub'a atma
```
git init
git add .
git commit -m "ilk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICI/bulusalim.git
git push -u origin main
```

## 4. Canlıya alma (Netlify ya da Vercel)
GitHub reposunu bağla. Build komutu: `npm run build`, çıktı klasörü: `dist`.
Yayına alınca Firebase konsolunda Authentication > Settings > Authorized domains kısmına alan adını eklemene gerek yok
(Auth kullanmıyoruz), Firestore kuralları yeterli.

## Klasör yapısı
- `src/App.jsx`: etkinlikleri dinler, hangi sayfanın açılacağını seçer
- `src/components/Home.jsx`, `EventForm.jsx`: ana sayfa ve etkinlik oluşturma
- `src/components/EventPage.jsx`: bir etkinliğin sayfası (sekmeler, kayıt)
- `src/components/MyAvailability.jsx`: boyayarak müsaitlik seçme
- `src/components/Results.jsx`: ısı haritası ve en uygun zamanlar
- `src/components/Grid.jsx`: gün x saat tablosu
- `src/components/FinalCard.jsx`: kesinleşen etkinlik ve .ics indirme
