import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import BookCard from '../components/BookCard'
import { bookAPI, borrowAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Books() {
  const { isAdmin } = useAuth()
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [myBorrows, setMyBorrows] = useState([])
  const [msg, setMsg] = useState({ type: '', text: '' })

  const fetchBooks = async () => {
    try {
      const res = await bookAPI.getAll({ search, category })
      setBooks(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    bookAPI.getCategories().then(r => setCategories(r.data))
    if (!isAdmin) {
      borrowAPI.myBooks().then(r => {
        const active = r.data.filter(b => b.status === 'Borrowed').map(b => b.book)
        setMyBorrows(active)
      })
    }
  }, [])

  useEffect(() => {
    const t = setTimeout(fetchBooks, 300)
    return () => clearTimeout(t)
  }, [search, category])

  const handleBorrow = async (bookId) => {
    try {
      await borrowAPI.borrow(bookId)
      setMsg({ type: 'success', text: '✅ Book borrowed successfully! Return within 14 days.' })
      setMyBorrows([...myBorrows, bookId])
      fetchBooks()
      setTimeout(() => setMsg({ type: '', text: '' }), 3000)
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.error || 'Could not borrow book.' })
      setTimeout(() => setMsg({ type: '', text: '' }), 3000)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this book?')) return
    await bookAPI.delete(id)
    fetchBooks()
  }

  return (
    <Layout title="Browse Books">
      <div className="page-header">
        <h4>📚 Book Catalogue</h4>
        <p>{books.length} books found</p>
      </div>

      {msg.text && (
        <div className={`alert alert-${msg.type} alert-custom mb-3`}>{msg.text}</div>
      )}

      <div className="row g-2 mb-4">
        <div className="col-md-6">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search by title or author..." value={search}
              onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          {(search || category) && (
            <button className="btn btn-outline-secondary" onClick={() => { setSearch(''); setCategory('') }}
              style={{ borderRadius: 8, fontSize: '0.875rem' }}>
              ✕ Clear Filters
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📭</div>
          <p>No books found. Try a different search.</p>
        </div>
      ) : (
        <div className="row g-3">
          {books.map(book => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={book.id}>
              <BookCard
                book={book}
                isAdmin={isAdmin}
                borrowed={myBorrows.includes(book.id)}
                onBorrow={handleBorrow}
                onEdit={b => window.location.href = `/admin/edit-book/${b.id}`}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}
