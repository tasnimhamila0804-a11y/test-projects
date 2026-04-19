import { useState } from 'react'
import './ForgotPassword.css'

// Simple but reliable email format check
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

const ForgotPassword = ({ onRequestSent }) => {
  const [email, setEmail]     = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  // Only show the format hint after the user has typed something
  const showFormatHint = email.length > 0 && !isValidEmail(email)
  const canSubmit      = isValidEmail(email) && !loading

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!canSubmit) return

    setLoading(true)
    setError('')

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      onRequestSent()
    } catch (err) {
      setError('Reset request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="forgot-form" onSubmit={handleSubmit}>
      <h2>Forgot Password</h2>
      <p className="forgot-subtitle">
        Enter your email and we'll send you a reset link.
      </p>

      {error && <p className="forgot-error" role="alert">{error}</p>}

      <div className="forgot-field">
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={showFormatHint ? 'email-hint' : undefined}
          aria-invalid={showFormatHint}
          required
        />

        {/* ── UX IMPROVEMENT: inline format hint ── */}
        {showFormatHint && (
          <p id="email-hint" className="forgot-hint" role="status">
            Please enter a valid email address (e.g. name@domain.com).
          </p>
        )}
      </div>

      <button type="submit" disabled={!canSubmit}>
        {loading ? 'Sending...' : 'Send reset link'}
      </button>
    </form>
  )
}

export default ForgotPassword
