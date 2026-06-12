import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { borrowAPI } from '../services/api'

export default function MyBooks() {
  const [borrows, setBorrows] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [msg, setMsg] = useState({ type: '', text: '' })

  const fetchMyBooks = async () => {
    try {
      const res = await borrowAPI.myBooks()
      setBorrows(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchMyBooks() }, [])

  const handleReturn = async (id) => {
    try {
      await borrowAPI.return(id)
      setMsg({ type: 'success', text: '✅ Book returned successfully!' })
      fetchMyBooks()
      setTimeout(() => setMsg({ type: '', text: '' }), 3000)
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.error || 'Could not return book.' })
      setTimeout(() => setMsg({ type: '', text: '' }), 3000)
    }
  }

  const filtered = filter === 'all' ? borrows : borrows.filter(b => b.status === filter)
  const active = borrows.filter(b => b.status === 'Borrowed').length
  const returned = borrows.filter(b => b.status === 'Returned').length

  const isOverdue = (b) => b.status === 'Borrowed' && b.due_date && new Date(b.due_date) < new Date()

  return (
    <Layout title="My Borrowed Books">
      <div className="page-header">
        <h4>📋 My Borrowed Books</h4>
        <p>Track your library activity</p>
      </div>

      {msg.text && <div className={`alert alert-${msg.type} alert-custom mb-3`}>{msg.text}</div>}

      <div className="row g-3 mb-4">
        <div className="col-sm-4">
          <div className="stat-card" style={{ background: '#fff7ed' }}>
            <div className="stat-icon" style={{ background: '#fed7aa' }}>📖</div>
            <div className="stat-value">{active}</div>
            <div className="stat-label">Active Borrows</div>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="stat-card" style={{ background: '#f0fdf4' }}>
            <div className="stat-icon" style={{ background: '#dcfce7' }}>✅</div>
            <div className="stat-value">{returned}</div>
            <div className="stat-label">Returned</div>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="stat-card" style={{ background: '#eff6ff' }}>
            <div className="stat-icon" style={{ background: '#dbeafe' }}>📚</div>
            <div className="stat-value">{borrows.length}</div>
            <div className="stat-label">Total History</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['all', 'Borrowed', 'Returned'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={filter === f ? 'btn-primary-custom' : ''}
            style={{
              padding: '6px 16px', borderRadius: 8, border: '1px solid var(--border)',
              fontSize: '0.84rem', cursor: 'pointer', fontWeight: 500,
              background: filter === f ? 'var(--primary)' : 'white',
              color: filter === f ? 'white' : 'var(--text-muted)'
            }}>
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📭</div>
          <p>No borrow history yet. <a href="/books">Browse books</a> to get started!</p>
        </div>
      ) : (
        <div className="lib-table">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Book</th>
                <th>Author</th>
                <th>Borrowed</th>
                <th>Due Date</th>
                <th>Returned</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, i) => (
                <tr key={b.id} style={{ background: isOverdue(b) ? '#fff5f5' : 'transparent' }}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{b.book_detail?.title}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{b.book_detail?.author}</td>
                  <td>{b.borrow_date}</td>
                  <td style={{ color: isOverdue(b) ? 'var(--danger)' : 'inherit', fontWeight: isOverdue(b) ? 600 : 400 }}>
                    {b.due_date} {isOverdue(b) && '⚠️'}
                  </td>
                  <td>{b.return_date || '—'}</td>
                  <td>
                    <span className={`badge rounded-pill badge-${b.status.toLowerCase()}`}
                      style={{ fontSize: '0.72rem', padding: '4px 10px' }}>
                      {isOverdue(b) ? '⚠️ Overdue' : b.status}
                    </span>
                  </td>
                  <td>
                    {b.status === 'Borrowed' && (
                      <button className="btn btn-sm" style={{
                        background: 'var(--success)', color: 'white',
                        border: 'none', borderRadius: 6, fontSize: '0.75rem', padding: '4px 12px'
                      }} onClick={() => handleReturn(b.id)}>
                        Return
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  )
}
