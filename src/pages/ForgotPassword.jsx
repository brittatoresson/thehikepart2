import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import AuthHeader from '../components/AuthHeader'

const ERROR_MESSAGES = {
  'auth/invalid-email': 'Ogiltig e-postadress.',
  'auth/missing-email': 'Fyll i din e-postadress.',
  'auth/too-many-requests': 'För många försök. Vänta en stund och försök igen.',
  'auth/network-request-failed': 'Ingen anslutning. Kontrollera nätverket och försök igen.',
}

export default function ForgotPassword() {
  const { resetPassword } = useAuth()
  const location = useLocation()
  const [email, setEmail] = useState(location.state?.email ?? '')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  // OSA-direktlänken ska följa med tillbaka till inloggningen.
  const backState = location.state?.openOsa ? { openOsa: true } : undefined

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return
    setError('')
    setSubmitting(true)
    try {
      await resetPassword(email.trim())
      setSent(true)
    } catch (err) {
      // Okänd e-post visas som lyckat, så att sidan inte avslöjar vilka som har konto.
      if (err.code === 'auth/user-not-found') setSent(true)
      else setError(ERROR_MESSAGES[err.code] ?? 'Något gick fel. Försök igen.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <AuthHeader />

      <div className="auth-card">
        <h2>Glömt lösenord?</h2>
        {sent ? (
          <p className="auth-info" role="status">
            Om det finns ett konto med den e-postadressen får du ett mejl med en länk för att välja
            ett nytt lösenord. Titta även i skräpposten.
          </p>
        ) : (
          <>
            <p className="auth-info">
              Fyll i e-postadressen du registrerade dig med, så skickar vi en länk där du väljer ett nytt lösenord.
            </p>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <form onSubmit={handleSubmit}>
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
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Skickar…' : 'Skicka länk'}
              </button>
            </form>
          </>
        )}
        <p className="auth-switch">
          <Link to="/login" state={backState}>Tillbaka till inloggningen</Link>
        </p>
      </div>
    </div>
  )
}
