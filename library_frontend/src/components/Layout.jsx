import Sidebar from './Sidebar'
import { useAuth } from '../context/AuthContext'

export default function Layout({ title, children }) {
  const { user } = useAuth()
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div className="main-layout" style={{ flex: 1 }}>
        <div className="topbar">
          <h5>{title}</h5>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <span>👋 Welcome,</span>
            <strong style={{ color: 'var(--primary)' }}>{user?.first_name || user?.username}</strong>
          </div>
        </div>
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  )
}
