import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { setUser } = useAuth()

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudo iniciar sesión')
      }

      setUser(data.user)

      if (data.user.role === 'admin') {
        navigate('/admin/tickets')
      } else {
        navigate('/panel')
      }
    } catch (err) {
      setError(err.message || 'Ha ocurrido un error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '640px' }}>
        <div className="panel contact-form-panel">
          <span className="eyebrow">Acceso</span>
          <h2>Iniciar sesión</h2>
          <p>Accede a tu panel para consultar el estado de tus tickets.</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button className="button primary submit-button" type="submit" disabled={loading}>
              {loading ? 'Accediendo...' : 'Entrar'}
            </button>
          </form>

          {error && <div className="status-message error">{error}</div>}

          <p style={{ marginTop: '18px' }}>
            ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
          </p>
        </div>
      </div>
    </section>
  )
}