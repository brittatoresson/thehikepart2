import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import AuthHeader from '../components/AuthHeader'

// Fel från registerGuest har redan en svensk text från servern.
const SERVER_MESSAGE_CODES = new Set([
  'functions/permission-denied',
  'functions/already-exists',
  'functions/invalid-argument',
  'functions/failed-precondition',
])

const ERROR_MESSAGES = {
  'functions/unavailable': 'Ingen anslutning. Kontrollera nätverket och försök igen.',
  'auth/network-request-failed': 'Ingen anslutning. Kontrollera nätverket och försök igen.',
  'auth/too-many-requests': 'För många försök. Vänta en stund och försök igen.',
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!displayName.trim()) {
      return setError('Fyll i ditt namn.')
    }
    if (password !== confirm) {
      return setError('Lösenorden matchar inte.')
    }
    setError('')
    setSubmitting(true)
    try {
      await register({ email, password, displayName: displayName.trim(), inviteCode })
      navigate(location.state?.openOsa ? '/?osa=1' : '/')
    } catch (err) {
      if (SERVER_MESSAGE_CODES.has(err.code)) setError(err.message)
      else setError(ERROR_MESSAGES[err.code] ?? 'Något gick fel. Försök igen.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <AuthHeader />

      <div className="auth-card">
        <h2>Skapa konto</h2>
        {error && <p className="auth-error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="inviteCode">Inbjudningskod</label>
            <input
              id="inviteCode"
              type="text"
              placeholder="Koden från inbjudan"
              autoComplete="off"
              value={inviteCode}
              onChange={e => setInviteCode(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="displayName">Ditt namn</label>
            <input
              id="displayName"
              type="text"
              placeholder="Visas i appen"
              autoComplete="name"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">E-postadress</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Lösenord</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="Minst 6 tecken"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirm">Bekräfta lösenord</label>
            <input
              id="confirm"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Registrerar…' : 'Skapa konto'}
          </button>
        </form>
        <p className="auth-switch">
          Har du redan ett konto? <Link to="/login" state={location.state}>Logga in här</Link>
        </p>
      </div>
    </div>
  )
}
