import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { login } from '../services/authService'
import { useAuthStore } from '../store/authStore'
import { validateLogin } from '../utils/validation'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from =
    (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/classes'
  const signIn = useAuthStore((state) => state.signIn)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({ email: false, password: false })
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const errors = validateLogin(email, password)
  const isValid = Object.keys(errors).length === 0

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid) return

    setSubmitError(null)
    setIsSubmitting(true)

    try {
      const result = await login(email, password)
      signIn(result.token, result.user)
      navigate(from, { replace: true })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Login failed.')
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched({ ...touched, email: true })}
            aria-invalid={touched.email && errors.email ? true : undefined}
            aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
          />
          {touched.email && errors.email && (
            <p id="email-error" className="field-error">{errors.email}</p>
          )}
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched({ ...touched, password: true })}
            aria-invalid={touched.password && errors.password ? true : undefined}
            aria-describedby={touched.password && errors.password ? 'password-error' : undefined}
          />
          {touched.password && errors.password && (
            <p id="password-error" className="field-error">{errors.password}</p>
          )}
        </div>
        {submitError && <p role="alert" className="field-error">{submitError}</p>}
        <button type="submit" className="btn" disabled={!isValid || isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Log in'}
        </button>
      </form>
    </>
  )
}