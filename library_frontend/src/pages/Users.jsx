import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { authAPI } from '../services/api'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    authAPI.getUsers().then(r => setUsers(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  const filtered = users.filter(u =>
    !search ||
    u.username.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Layout title="All Users">
      <div className="page-header">
        <h4>👤 Registered Users</h4>
        <p>{users.length} members registered</p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <div className="search-bar" style={{ maxWidth: 320 }}>
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : (
        <div className="lib-table">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u.id}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'var(--primary)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.85rem', fontWeight: 600
                      }}>
                        {(u.first_name?.[0] || u.username[0]).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>
                          {u.first_name ? `${u.first_name} ${u.last_name}` : u.username}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{u.username}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{u.email || '—'}</td>
                  <td>{u.phone || '—'}</td>
                  <td>{new Date(u.date_joined).toLocaleDateString()}</td>
                  <td>
                    <span className="badge badge-available rounded-pill" style={{ fontSize: '0.72rem', padding: '3px 8px' }}>
                      Active
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center text-muted py-4">No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  )
}
