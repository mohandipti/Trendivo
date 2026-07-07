import { useState } from 'react'
import { postJson } from '../api.js'

function SignInPage() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    role: 'standard',
  })
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  const signIn = async (event) => {
    event.preventDefault()
    setStatus({ type: 'pending', message: 'Signing in...' })

    try {
      const data = await postJson('/api/signin', form)
      setStatus({ type: 'ok', message: data.message })
      window.location.assign('/dashboard')
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Sign-in request failed' })
    }
  }

  return (
    <>
      <nav aria-label="Main navigation">
        <div className="nav-inner">
          <a className="nav-logo" href="/">
            <div className="nav-logo-mark" aria-hidden="true">
              T
            </div>
            <div className="nav-logo-name">
              trend<span>ivo</span>
            </div>
          </a>
          <a className="nav-link" href="/">
            Back to launch page
          </a>
        </div>
      </nav>

      <main>
        <section className="signin-shell" aria-labelledby="signin-title">
          <div className="eyebrow">Welcome back</div>
          <h1 id="signin-title">Sign in</h1>
          <p className="intro">Access your Trendivo market intelligence workspace.</p>

          <form onSubmit={signIn}>
            <label htmlFor="username">
              Username
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={form.username}
                onChange={updateField}
                required
              />
            </label>
            <label htmlFor="password">
              Password
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={updateField}
                required
              />
            </label>
            <label htmlFor="role">
              Role
              <select id="role" name="role" value={form.role} onChange={updateField} required>
                <option value="standard">Standard</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <div className="helper-row">
              <a href="/">Forgot password?</a>
            </div>
            <button className="submit-btn" type="submit" disabled={status.type === 'pending'}>
              Sign in
            </button>
          </form>

          <div className={`form-status ${status.type}`} aria-live="polite">
            {status.message}
          </div>
          <div className="form-note">SECURE ACCESS · TRENDIVO.AI</div>
        </section>
      </main>
    </>
  )
}

export default SignInPage
