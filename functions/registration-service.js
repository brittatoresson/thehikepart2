const { HttpsError } = require('firebase-functions/v2/https')
const { FieldValue } = require('firebase-admin/firestore')

const MAX_NAME_LENGTH = 80

function normalizeCode(value) {
  return String(value).trim().toLowerCase()
}

// Inbjudningskoden kontrolleras här i stället för i webbläsaren, så att den aldrig
// skickas ut i appens kod. Profilen skapas av servern; Firestore-reglerna tillåter
// inte att klienten skapar den själv.
async function registerGuestAccount({ auth, db, expectedCode, data }) {
  if (typeof expectedCode !== 'string' || !expectedCode.trim()) {
    throw new HttpsError('failed-precondition', 'Registreringen är inte konfigurerad. Kontakta brudparet.')
  }
  const { inviteCode, displayName, email, password } = data ?? {}
  if (typeof inviteCode !== 'string' || normalizeCode(inviteCode) !== normalizeCode(expectedCode)) {
    throw new HttpsError('permission-denied', 'Fel inbjudningskod. Kontrollera att du skrivit rätt.')
  }
  const name = typeof displayName === 'string' ? displayName.trim() : ''
  if (!name) {
    throw new HttpsError('invalid-argument', 'Fyll i ditt namn.')
  }
  if (name.length > MAX_NAME_LENGTH) {
    throw new HttpsError('invalid-argument', `Namnet får vara högst ${MAX_NAME_LENGTH} tecken.`)
  }
  if (typeof email !== 'string' || !email.trim()) {
    throw new HttpsError('invalid-argument', 'Fyll i din e-postadress.')
  }
  if (typeof password !== 'string' || password.length < 6) {
    throw new HttpsError('invalid-argument', 'Lösenordet måste vara minst 6 tecken.')
  }

  let user
  try {
    user = await auth.createUser({ email: email.trim(), password, displayName: name })
  } catch (error) {
    if (error.code === 'auth/email-already-exists') {
      throw new HttpsError('already-exists', 'Den e-postadressen är redan registrerad.')
    }
    if (error.code === 'auth/invalid-email') {
      throw new HttpsError('invalid-argument', 'Ogiltig e-postadress.')
    }
    if (error.code === 'auth/invalid-password') {
      throw new HttpsError('invalid-argument', 'Lösenordet måste vara minst 6 tecken.')
    }
    throw error
  }

  try {
    await db.collection('users').doc(user.uid).set({
      displayName: name,
      email: user.email,
      role: 'guest',
      createdAt: FieldValue.serverTimestamp(),
    })
  } catch (error) {
    // Ta bort kontot igen så att gästen kan försöka på nytt med samma e-post
    // i stället för att fastna med ett konto utan profil.
    await auth.deleteUser(user.uid).catch(deleteError => {
      console.error('Kontot kunde inte tas bort efter misslyckad registrering', deleteError)
    })
    throw error
  }
  return { uid: user.uid }
}

module.exports = { registerGuestAccount, MAX_NAME_LENGTH }
