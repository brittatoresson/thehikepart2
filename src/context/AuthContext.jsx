import { useEffect, useState } from 'react'
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { doc, onSnapshot } from 'firebase/firestore'
import { httpsCallable } from 'firebase/functions'
import { auth, db, functions } from '../firebase'
import { AuthContext } from './useAuth'

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  // Servern kontrollerar inbjudningskoden och skapar konto och profil; därefter loggas gästen in.
  async function register({ email, password, displayName, inviteCode }) {
    await httpsCallable(functions, 'registerGuest')({ email, password, displayName, inviteCode })
    const { user } = await signInWithEmailAndPassword(auth, email.trim(), password)
    return user
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  async function resetPassword(email) {
    try {
      // Efter bytet kommer gästen tillbaka till inloggningen.
      await sendPasswordResetEmail(auth, email, { url: `${window.location.origin}/login` })
    } catch (error) {
      // En domän som inte är godkänd i Firebase ska inte stoppa själva återställningen.
      if (error.code !== 'auth/unauthorized-continue-uri' && error.code !== 'auth/invalid-continue-uri') throw error
      await sendPasswordResetEmail(auth, email)
    }
  }

  function logout() {
    return signOut(auth)
  }

  useEffect(() => {
    let unsubscribeProfile = () => {}
    const unsubscribeAuth = onAuthStateChanged(auth, user => {
      unsubscribeProfile()
      unsubscribeProfile = () => {}
      setCurrentUser(user)
      if (!user) {
        setUserProfile(null)
        setLoading(false)
        return
      }
      setLoading(true)
      // Lyssnar i stället för att läsa en gång, så att läsningen inte fastnar offline.
      unsubscribeProfile = onSnapshot(doc(db, 'users', user.uid), snap => {
        setUserProfile(snap.exists() ? snap.data() : null)
        setLoading(false)
      }, error => {
        console.error('Kunde inte läsa användarprofilen', error)
        setUserProfile(null)
        setLoading(false)
      })
    })
    return () => {
      unsubscribeProfile()
      unsubscribeAuth()
    }
  }, [])

  return (
    <AuthContext.Provider value={{ currentUser, userProfile, register, login, resetPassword, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
