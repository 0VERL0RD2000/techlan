import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useAuth } from '../context/AuthContext'
import NotificationBell from '../components/NotificationBell'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <div className="brand-mark">
            <img src={logo} alt="TechLAN logo" />
          </div>

          <div>
            <strong>TechLAN</strong>
            <small>Tecnología y soporte</small>
          </div>
        </Link>

        <nav className="nav">
          <Link className="nav-link" to="/">
            Inicio
          </Link>
          <Link className="nav-link" to="/servicios">
            Servicios
          </Link>
          <Link className="nav-link" to="/sobre-nosotros">
            Sobre nosotros
          </Link>
          <Link className="nav-link" to="/contacto">
            Contacto
          </Link>

          {!user && (
            <>
              <Link className="button secondary" to="/login">
                Acceder
              </Link>
              <Link className="button primary" to="/registro">
                Crear cuenta
              </Link>
            </>
          )}

          {user && (
            <>
              <NotificationBell />

              {user.role === 'admin' ? (
                <Link className="button primary" to="/admin/tickets">
                  Panel admin
                </Link>
              ) : (
                <Link className="button primary" to="/panel">
                  Mi panel
                </Link>
              )}

              <button className="button secondary" onClick={logout}>
                Salir
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}