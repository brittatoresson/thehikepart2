import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'
import { getStorage, connectStorageEmulator } from 'firebase/storage'
import { getMessaging } from 'firebase/messaging'
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions'
import { getAnalytics, isSupported } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

// `npm run dev:emulator` (.env.emulator): allt går mot de lokala emulatorerna med
// påhittad data. Push och statistik finns inte i emulatorerna och stängs av.
const useEmulators = import.meta.env.VITE_USE_EMULATORS === 'true'

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
auth.languageCode = 'sv' // Mejl för lösenordsåterställning på svenska.
export const db = getFirestore(app)
export const storage = getStorage(app)
export const messaging = useEmulators ? null : (() => {
  try { return getMessaging(app) } catch { return null }
})()
export const functions = getFunctions(app, 'europe-west1')
export const analytics = useEmulators
  ? Promise.resolve(null)
  : isSupported().then(yes => yes ? getAnalytics(app) : null)

if (useEmulators) {
  // Samma värd som sidan, så att en telefon i samma nätverk också når emulatorerna.
  const host = window.location.hostname
  connectAuthEmulator(auth, `http://${host}:9099`)
  connectFirestoreEmulator(db, host, 8080)
  connectStorageEmulator(storage, host, 9199)
  connectFunctionsEmulator(functions, host, 5001)
}

export default app
