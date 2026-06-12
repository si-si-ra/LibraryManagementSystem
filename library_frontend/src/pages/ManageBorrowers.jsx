import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { borrowAPI } from '../services/api'

export default function ManageBorrowers() {
  const [borrows, setBorrows] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [msg, setMsg] = useState({ type: '', text: '' })

  const fetchBorrows = async () => {
    try {
      const res = await borrowAPI.allBorrows()
      setBorrows(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBorrows() }, [])

  const handleReturn = async (id) => {
    try {
      await borrowAPI.return(id)
      setMsg({ type: 'success', text: '✅ Book marked as returned.' })
      fetchBorrows()
      setTimeout(() => setMsg({ type: '', text: '' }), 3000)
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.error || 'Failed to process return.' })
    }
  }

  const isOverdue = (b) => b.status === 'Borrowed' && b.due_date && new Date(b.due_date) < new Date()

  const filtered = borrows.filter(b => {
    const matchFilter = filter === 'all' || b.status === filter
    const matchSearch = !search ||
      b.user_detail?.username?.toLowerCase().includes(search.toLowerCase()) ||
      b.book_detail?.title?.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const active = borrows.filter(b => b.status === 'Borrowed').length
  const overdue = borrows.filter(b => isOverdue(b)).length

  return (
    <Layout title="Manage Borrowers">
      <div className="page-header">
        <h4>👥 Manage Borrowers</h4>
        <p>Track all borrow and return activity</p>
      </div>

      {msg.text && <div className={`alert alert-${msg.type} alert-custom mb-3`}>{msg.text}</div>}

      <div className="row g-3 mb-4">
        <div className="col-sm-3">
          <div className="stat-card" style={{ background: '#eff6ff' }}>
            <div className="stat-icon" style={{ background: '#dbeafe' }}>📊</div>
            <div className="stat-value">{borrows.length}</div>
            <div className="stat-label">Total Records</div>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="stat-card" style={{ background: '#fff7ed' }}>
            <div className="stat-icon" style={{ background: '#fed7aa' }}>📤</div>
            <div className="stat-value">{active}</div>
            <div className="stat-label">Currently Borrowed</div>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="stat-card" style={{ background: '#fef2f2' }}>
            <div className="stat-icon" style={{ background: '#fecaca' }}>⚠️</div>
            <div className="stat-value">{overdue}</div>
            <div className="stat-label">Overdue</div>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="stat-card" style={{ background: '#f0fdf4' }}>
            <div className="stat-icon" style={{ background: '#dcfce7' }}>✅</div>
            <div className="stat-value">{borrows.length - active}</div>
            <div className="stat-label">Returned</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-bar" style={{ maxWidth: 300 }}>
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search user or book..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['all', 'Borrowed', 'Returned'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: '6px 14px', borderRadius: 8, border: '1px solid var(--border)',
                fontSize: '0.84rem', cursor: 'pointer', fontWeight: 500,
                background: filter === f ? 'var(--primary)' : 'white',
                color: filter === f ? 'white' : 'var(--text-muted)'
              }}>
              {f === 'all' ? 'All' : f}
            </button>
          ))}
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
                <th>User</th>
                <th>Book</th>
                <th>Borrowed On</th>
                <th>Due Date</th>
                <th>Returned On</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, i) => (
                <tr key={b.id} style={{ background: isOverdue(b) ? '#fff5f5' : 'transparent' }}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{b.user_detail?.username}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.user_detail?.email}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{b.book_detail?.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.book_detail?.author}</div>
                  </td>
                  <td>{b.borrow_date}</td>
                  <td style={{ color: isOverdue(b) ? 'var(--danger)' : 'inherit', fontWeight: isOverdue(b) ? 600 : 400 }}>
                    {b.due_date} {isOverdue(b) && '⚠️'}
                  </td>
                  <td>{b.return_date || '—'}</td>
                  <td>
                    <span className={`badge rounded-pill badge-${isOverdue(b) ? 'unavailable' : b.status.toLowerCase()}`}
                      style={{ fontSize: '0.72rem', padding: '3px 8px' }}>
                      {isOverdue(b) ? 'Overdue' : b.status}
                    </span>
                  </td>
                  <td>
                    {b.status === 'Borrowed' && (
                      <button className="btn btn-sm" style={{
                        background: 'var(--success)', color: 'white',
                        border: 'none', borderRadius: 6, fontSize: '0.75rem', padding: '4px 12px'
                      }} onClick={() => handleReturn(b.id)}>
                        Mark Returned
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="text-center text-muted py-4">No records found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  )
}
