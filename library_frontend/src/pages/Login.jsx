import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(form.username, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div style={{ fontSize: '3rem', marginBottom: 8 }}>📚</div>
          <h2>LibraFlow</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Library Management System</p>
        </div>

        <h5 style={{ fontWeight: 600, marginBottom: 20 }}>Sign In</h5>

        {error && <div className="alert alert-danger alert-custom">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input type="text" className="form-control" name="username"
              value={form.username} onChange={handleChange} required placeholder="Enter username" />
          </div>
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" name="password"
              value={form.password} onChange={handleChange} required placeholder="Enter password" />
          </div>
          <button type="submit" className="btn w-100 btn-primary-custom py-2" disabled={loading}>
            {loading ? '⏳ Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary-light)', fontWeight: 500 }}>Register</Link>
        </p>

        <div style={{ marginTop: 20, padding: 12, background: 'var(--surface)', borderRadius: 8, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <strong>Demo Credentials:</strong><br />
          Admin: <code>admin / admin123</code><br />
          User: <code>john / john123</code>
        </div>
      </div>
    </div>
  )
}
