// Firebase bağlantısı. Değerleri Firebase konsolundan kopyala:
// Proje ayarları > Genel > Uygulamalarım > Web uygulaması > firebaseConfig
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey:"AIzaSyCQ-HukM4-ebYbSm4hv18I3rmI4aJ4ioo8",
  authDomain: "let-s-meet-66de0.firebaseapp.com",
  projectId:"let-s-meet-66de0",
  storageBucket: "let-s-meet-66de0.firebasestorage.app",
  messagingSenderId: "523438575993",
  appId:  "1:523438575993:web:2328e09ac498df81c55fa8",
}

export const db = getFirestore(initializeApp(firebaseConfig))
