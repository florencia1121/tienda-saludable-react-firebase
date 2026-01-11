import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Configuración via Vite: crear un archivo `.env` con variables VITE_FIREBASE_*
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

let db = null

try {
  if (firebaseConfig.apiKey) {
    const app = initializeApp(firebaseConfig)
    db = getFirestore(app)
  } else {
    console.warn('Firebase no está configurado. Usando datos mock locales.')
  }
} catch (e) {
  console.error('Error inicializando Firebase:', e)
}

export { db }
