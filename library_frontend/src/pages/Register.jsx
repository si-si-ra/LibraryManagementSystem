import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [form, setForm] = useState({
    username: '', email: '', first_name: '', last_name: '',
    phone: '', password: '', password2: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    if (form.password !== form.password2) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      const errs = err.response?.data
      if (errs) {
        const msgs = Object.entries(errs).map(([k, v]) => `${k}: ${Array.isArray(v) ? v[0] : v}`).join(', ')
        setError(msgs)
      } else {
        setError('Registration failed.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 480 }}>
        <div className="auth-logo">
          <div style={{ fontSize: '2rem', marginBottom: 4 }}>📚</div>
          <h2>LibraFlow</h2>
        </div>
        <h5 style={{ fontWeight: 600, marginBottom: 20 }}>Create Account</h5>

        {error && <div className="alert alert-danger alert-custom">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-2 mb-2">
            <div className="col">
              <label className="form-label">First Name</label>
              <input className="form-control" name="first_name" value={form.first_name} onChange={handleChange} placeholder="First name" />
            </div>
            <div className="col">
              <label className="form-label">Last Name</label>
              <input className="form-control" name="last_name" value={form.last_name} onChange={handleChange} placeholder="Last name" />
            </div>
          </div>
          <div className="mb-2">
            <label className="form-label">Username <span className="text-danger">*</span></label>
            <input className="form-control" name="username" value={form.username} onChange={handleChange} required placeholder="Choose a username" />
          </div>
          <div className="mb-2">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
          </div>
          <div className="mb-2">
            <label className="form-label">Phone</label>
            <input className="form-control" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" />
          </div>
          <div className="row g-2 mb-3">
            <div className="col">
              <label className="form-label">Password <span className="text-danger">*</span></label>
              <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required placeholder="Min 6 characters" />
            </div>
            <div className="col">
              <label className="form-label">Confirm Password</label>
              <input type="password" className="form-control" name="password2" value={form.password2} onChange={handleChange} required placeholder="Repeat password" />
            </div>
          </div>
          <button type="submit" className="btn w-100 btn-primary-custom py-2" disabled={loading}>
            {loading ? '⏳ Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary-light)', fontWeight: 500 }}>Sign In</Link>
        </p>
      </div>
    </div>
  )
}
