export default function BookCard({ book, onBorrow, onEdit, onDelete, isAdmin, borrowed }) {
  const available = book.available > 0

  return (
    <div className="book-card">
      <div className="book-card-img">
        {book.image_url
          ? <img src={book.image_url} alt={book.title} />
          : <span>📚</span>
        }
      </div>
      <div className="book-card-body">
        <span className="badge-category">{book.category}</span>
        <div className="book-card-title mt-2">{book.title}</div>
        <div className="book-card-author">by {book.author}</div>
        {book.description && (
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 8 }}>
            {book.description.length > 80 ? book.description.slice(0, 80) + '...' : book.description}
          </p>
        )}
        <div className="book-card-footer">
          <span className={`badge ${available ? 'badge-available' : 'badge-unavailable'} rounded-pill px-2 py-1`}
            style={{ fontSize: '0.7rem' }}>
            {available ? `${book.available} available` : 'Unavailable'}
          </span>
          {isAdmin ? (
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-sm btn-outline-primary" style={{ fontSize: '0.75rem', padding: '3px 8px' }} onClick={() => onEdit(book)}>Edit</button>
              <button className="btn btn-sm btn-outline-danger" style={{ fontSize: '0.75rem', padding: '3px 8px' }} onClick={() => onDelete(book.id)}>Del</button>
            </div>
          ) : (
            <button
              className="btn btn-sm btn-primary-custom"
              disabled={!available || borrowed}
              onClick={() => onBorrow(book.id)}
              style={{ fontSize: '0.75rem', padding: '5px 12px', opacity: (!available || borrowed) ? 0.5 : 1 }}>
              {borrowed ? 'Borrowed' : 'Borrow'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
