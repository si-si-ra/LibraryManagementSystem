import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { bookAPI } from '../services/api'

export default function BookForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '', author: '', category: '', isbn: '',
    quantity: 1, description: '', published_year: ''
  })
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [categories, setCategories] = useState([])
  const [customCat, setCustomCat] = useState(false)

  useEffect(() => {
    bookAPI.getCategories().then(r => setCategories(r.data))
    if (isEdit) {
      bookAPI.getOne(id).then(r => {
        const b = r.data
        setForm({
          title: b.title, author: b.author, category: b.category,
          isbn: b.isbn, quantity: b.quantity, description: b.description || '',
          published_year: b.published_year || ''
        })
        if (b.image_url) setPreview(b.image_url)
      })
    }
  }, [id])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleImage = e => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => { if (v !== '') fd.append(k, v) })
      if (image) fd.append('image', image)

      if (isEdit) {
        await bookAPI.update(id, fd)
        setSuccess('✅ Book updated successfully!')
      } else {
        await bookAPI.create(fd)
        setSuccess('✅ Book added successfully!')
        setForm({ title: '', author: '', category: '', isbn: '', quantity: 1, description: '', published_year: '' })
        setImage(null)
        setPreview(null)
      }
      setTimeout(() => navigate('/admin/books'), 1500)
    } catch (err) {
      const errs = err.response?.data
      if (errs) {
        const msgs = Object.entries(errs).map(([k, v]) => `${k}: ${Array.isArray(v) ? v[0] : v}`).join(', ')
        setError(msgs)
      } else {
        setError('Failed to save book.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout title={isEdit ? 'Edit Book' : 'Add New Book'}>
      <div className="page-header">
        <h4>{isEdit ? '✏️ Edit Book' : '➕ Add New Book'}</h4>
        <p>{isEdit ? 'Update book information' : 'Add a new book to the library catalogue'}</p>
      </div>

      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div className="stat-card">
          {error && <div className="alert alert-danger alert-custom mb-3">{error}</div>}
          {success && <div className="alert alert-success alert-custom mb-3">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label">Book Title <span className="text-danger">*</span></label>
                <input className="form-control" name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Clean Code" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Author <span className="text-danger">*</span></label>
                <input className="form-control" name="author" value={form.author} onChange={handleChange} required placeholder="e.g. Robert C. Martin" />
              </div>
              <div className="col-md-6">
                <label className="form-label">ISBN <span className="text-danger">*</span></label>
                <input className="form-control" name="isbn" value={form.isbn} onChange={handleChange} required placeholder="e.g. 9780132350884" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Category <span className="text-danger">*</span></label>
                {!customCat ? (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <select className="form-select" name="category" value={form.category} onChange={handleChange} required>
                      <option value="">Select category...</option>
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <button type="button" className="btn btn-outline-secondary" style={{ fontSize: '0.75rem', whiteSpace: 'nowrap' }}
                      onClick={() => setCustomCat(true)}>+ New</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input className="form-control" name="category" value={form.category} onChange={handleChange} required placeholder="New category name" />
                    <button type="button" className="btn btn-outline-secondary" style={{ fontSize: '0.75rem' }}
                      onClick={() => setCustomCat(false)}>List</button>
                  </div>
                )}
              </div>
              <div className="col-md-3">
                <label className="form-label">Quantity</label>
                <input type="number" className="form-control" name="quantity" value={form.quantity}
                  onChange={handleChange} min="1" required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Published Year</label>
                <input type="number" className="form-control" name="published_year" value={form.published_year}
                  onChange={handleChange} placeholder="e.g. 2024" min="1000" max="2099" />
              </div>
              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea className="form-control" name="description" value={form.description}
                  onChange={handleChange} rows={3} placeholder="Brief book description..." />
              </div>
              <div className="col-12">
                <label className="form-label">Cover Image</label>
                <input type="file" className="form-control" accept="image/*" onChange={handleImage} />
                {preview && (
                  <div style={{ marginTop: 10 }}>
                    <img src={preview} alt="Preview" style={{ height: 120, borderRadius: 8, objectFit: 'cover' }} />
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              <button type="submit" className="btn-primary-custom" disabled={loading}>
                {loading ? '⏳ Saving...' : isEdit ? '💾 Update Book' : '➕ Add Book'}
              </button>
              <button type="button" className="btn btn-outline-secondary" style={{ borderRadius: 8 }}
                onClick={() => navigate('/admin/books')}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  )
}
