import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminRoute({ children }) {
  const { user, loadingAuth } = useAuth()

  if (loadingAuth) {
    return <div className="container section">Cargando...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== 'admin') {
    return <Navigate to="/panel" replace />
  }

  return children
}