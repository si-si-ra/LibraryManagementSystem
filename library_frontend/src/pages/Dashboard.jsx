import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { bookAPI, borrowAPI, authAPI } from '../services/api'

export default function Dashboard() {
  const { isAdmin, user } = useAuth()
  const [stats, setStats] = useState({ books: 0, available: 0, borrowed: 0, users: 0 })
  const [recentBorrows, setRecentBorrows] = useState([])
  const [myBorrows, setMyBorrows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksRes = await bookAPI.getAll()
        const books = booksRes.data
        const totalAvailable = books.reduce((sum, b) => sum + b.available, 0)

        if (isAdmin) {
          const [borrowsRes, usersRes] = await Promise.all([borrowAPI.allBorrows(), authAPI.getUsers()])
          const activeBorrows = borrowsRes.data.filter(b => b.status === 'Borrowed')
          setStats({ books: books.length, available: totalAvailable, borrowed: activeBorrows.length, users: usersRes.data.length })
          setRecentBorrows(borrowsRes.data.slice(0, 5))
        } else {
          const myRes = await borrowAPI.myBooks()
          const active = myRes.data.filter(b => b.status === 'Borrowed')
          setStats({ books: books.length, available: totalAvailable, borrowed: active.length, users: 0 })
          setMyBorrows(myRes.data.slice(0, 5))
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [isAdmin])

  const statCards = isAdmin
    ? [
        { icon: '📚', label: 'Total Books', value: stats.books, color: '#eff6ff', iconBg: '#dbeafe' },
        { icon: '✅', label: 'Available Books', value: stats.available, color: '#f0fdf4', iconBg: '#dcfce7' },
        { icon: '📤', label: 'Currently Borrowed', value: stats.borrowed, color: '#fff7ed', iconBg: '#fed7aa' },
        { icon: '👥', label: 'Registered Users', value: stats.users, color: '#faf5ff', iconBg: '#e9d5ff' },
      ]
    : [
        { icon: '📚', label: 'Total Books', value: stats.books, color: '#eff6ff', iconBg: '#dbeafe' },
        { icon: '✅', label: 'Available Now', value: stats.available, color: '#f0fdf4', iconBg: '#dcfce7' },
        { icon: '📖', label: 'My Active Borrows', value: stats.borrowed, color: '#fff7ed', iconBg: '#fed7aa' },
      ]

  return (
    <Layout title="Dashboard">
      <div className="page-header">
        <h4>Welcome back, {user?.first_name || user?.username}! 👋</h4>
        <p>{isAdmin ? 'Library Administration Overview' : 'Your library activity at a glance'}</p>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : (
        <>
          <div className="row g-3 mb-4">
            {statCards.map((s, i) => (
              <div className="col-md-3 col-sm-6" key={i}>
                <div className="stat-card" style={{ background: s.color }}>
                  <div className="stat-icon" style={{ background: s.iconBg }}>{s.icon}</div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-3">
            <div className="col-lg-8">
              <div className="lib-table">
                <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h6 style={{ margin: 0, fontWeight: 600 }}>
                    {isAdmin ? '📋 Recent Borrow Activity' : '📋 My Recent Borrows'}
                  </h6>
                  <Link to={isAdmin ? '/admin/borrowers' : '/my-books'}
                    style={{ fontSize: '0.8rem', color: 'var(--primary-light)', textDecoration: 'none' }}>
                    View all →
                  </Link>
                </div>
                <table className="table mb-0">
                  <thead>
                    <tr>
                      {isAdmin && <th>User</th>}
                      <th>Book</th>
                      <th>Borrow Date</th>
                      <th>Due Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(isAdmin ? recentBorrows : myBorrows).map(b => (
                      <tr key={b.id}>
                        {isAdmin && <td>{b.user_detail?.username}</td>}
                        <td style={{ fontWeight: 500 }}>{b.book_detail?.title}</td>
                        <td>{b.borrow_date}</td>
                        <td>{b.due_date}</td>
                        <td>
                          <span className={`badge rounded-pill badge-${b.status.toLowerCase()}`}
                            style={{ fontSize: '0.72rem', padding: '3px 8px' }}>
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {(isAdmin ? recentBorrows : myBorrows).length === 0 && (
                      <tr><td colSpan={isAdmin ? 5 : 4} className="text-center text-muted py-4">No records yet</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="stat-card h-100">
                <h6 style={{ fontWeight: 600, marginBottom: 16 }}>⚡ Quick Actions</h6>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link to="/books" className="btn btn-primary-custom text-center" style={{ textDecoration: 'none' }}>
                    📖 Browse Books
                  </Link>
                  {!isAdmin && (
                    <Link to="/my-books" className="btn btn-outline-secondary text-center" style={{ textDecoration: 'none', padding: '8px', borderRadius: 8, border: '1px solid var(--border)', fontSize: '0.875rem' }}>
                      📋 My Borrowed Books
                    </Link>
                  )}
                  {isAdmin && (
                    <>
                      <Link to="/admin/add-book" className="btn btn-accent text-center" style={{ textDecoration: 'none' }}>
                        ➕ Add New Book
                      </Link>
                      <Link to="/admin/borrowers" className="btn btn-outline-secondary text-center" style={{ textDecoration: 'none', padding: '8px', borderRadius: 8, border: '1px solid var(--border)', fontSize: '0.875rem' }}>
                        👥 Manage Borrowers
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </Layout>
  )
}
