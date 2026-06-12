import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Sidebar() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h4>📚 LibraFlow</h4>
        <small>Library Management System</small>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">Main</div>
        <NavLink to="/dashboard">
          <span>🏠</span> Dashboard
        </NavLink>
        <NavLink to="/books">
          <span>📖</span> Browse Books
        </NavLink>

        {!isAdmin && (
          <>
            <div className="nav-section">My Library</div>
            <NavLink to="/my-books">
              <span>📋</span> My Borrowed Books
            </NavLink>
          </>
        )}

        {isAdmin && (
          <>
            <div className="nav-section">Admin</div>
            <NavLink to="/admin/books">
              <span>🗂️</span> Manage Books
            </NavLink>
            <NavLink to="/admin/add-book">
              <span>➕</span> Add New Book
            </NavLink>
            <NavLink to="/admin/borrowers">
              <span>👥</span> Manage Borrowers
            </NavLink>
            <NavLink to="/admin/users">
              <span>👤</span> All Users
            </NavLink>
          </>
        )}
      </nav>

      <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', fontWeight: 600, color: 'white'
          }}>
            {user?.first_name?.[0] || user?.username?.[0]?.toUpperCase()}
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.first_name ? `${user.first_name} ${user.last_name}` : user?.username}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', textTransform: 'capitalize' }}>
              {user?.role}
            </div>
          </div>
        </div>
        <button className="sidebar-nav" onClick={handleLogout}
          style={{ width: '100%', padding: '8px 0', color: '#f87171', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.84rem', textAlign: 'left', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span>🚪</span> Logout
        </button>
      </div>
    </div>
  )
}
