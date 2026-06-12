import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import MyBooks from './pages/MyBooks'
import BookForm from './pages/BookForm'
import ManageBooks from './pages/ManageBooks'
import ManageBorrowers from './pages/ManageBorrowers'
import Users from './pages/Users'

function PrivateRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}><div className="spinner-border text-primary" /></div>
  if (!user) return <Navigate to="/login" />
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" />
  return children
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (user) return <Navigate to="/dashboard" />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/books" element={<PrivateRoute><Books /></PrivateRoute>} />
      <Route path="/my-books" element={<PrivateRoute><MyBooks /></PrivateRoute>} />
      <Route path="/admin/books" element={<PrivateRoute adminOnly><ManageBooks /></PrivateRoute>} />
      <Route path="/admin/add-book" element={<PrivateRoute adminOnly><BookForm /></PrivateRoute>} />
      <Route path="/admin/edit-book/:id" element={<PrivateRoute adminOnly><BookForm /></PrivateRoute>} />
      <Route path="/admin/borrowers" element={<PrivateRoute adminOnly><ManageBorrowers /></PrivateRoute>} />
      <Route path="/admin/users" element={<PrivateRoute adminOnly><Users /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
