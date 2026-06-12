import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { bookAPI } from '../services/api'

export default function ManageBooks() {
  const [books, setBooks] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState({ type: '', text: '' })

  const fetchBooks = async () => {
    try {
      const res = await bookAPI.getAll({ search })
      setBooks(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const t = setTimeout(fetchBooks, 300)
    return () => clearTimeout(t)
  }, [search])

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"? This action cannot be undone.`)) return
    try {
      await bookAPI.delete(id)
      setMsg({ type: 'success', text: `✅ "${title}" deleted.` })
      fetchBooks()
      setTimeout(() => setMsg({ type: '', text: '' }), 3000)
    } catch (err) {
      setMsg({ type: 'danger', text: 'Failed to delete book.' })
    }
  }

  return (
    <Layout title="Manage Books">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h4>🗂️ Manage Books</h4>
          <p>{books.length} books in library</p>
        </div>
        <Link to="/admin/add-book" className="btn-primary-custom" style={{ textDecoration: 'none', padding: '9px 18px' }}>
          ➕ Add New Book
        </Link>
      </div>

      {msg.text && <div className={`alert alert-${msg.type} alert-custom mb-3`}>{msg.text}</div>}

      <div style={{ marginBottom: 16 }}>
        <div className="search-bar" style={{ maxWidth: 360 }}>
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search books..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📭</div>
          <p>No books found. <Link to="/admin/add-book">Add the first book!</Link></p>
        </div>
      ) : (
        <div className="lib-table">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>ISBN</th>
                <th>Total</th>
                <th>Available</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, i) => (
                <tr key={book.id}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td style={{ fontWeight: 600, maxWidth: 200 }}>{book.title}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{book.author}</td>
                  <td><span className="badge-category">{book.category}</span></td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{book.isbn}</td>
                  <td>{book.quantity}</td>
                  <td>
                    <span className={`badge rounded-pill ${book.available > 0 ? 'badge-available' : 'badge-unavailable'}`}
                      style={{ fontSize: '0.72rem', padding: '3px 8px' }}>
                      {book.available}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Link to={`/admin/edit-book/${book.id}`}
                        className="btn btn-sm btn-outline-primary"
                        style={{ fontSize: '0.75rem', padding: '3px 10px', borderRadius: 6 }}>
                        ✏️ Edit
                      </Link>
                      <button className="btn btn-sm btn-outline-danger"
                        style={{ fontSize: '0.75rem', padding: '3px 10px', borderRadius: 6 }}
                        onClick={() => handleDelete(book.id, book.title)}>
                        🗑️ Delete
                      </button>
                    </div>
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
