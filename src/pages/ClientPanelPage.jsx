import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import TicketStatusBadge from '../components/TicketStatusBadge'

export default function ClientPanelPage() {
  const { user, logout } = useAuth()
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [form, setForm] = useState({
    titulo: '',
    descripcion: '',
  })

  async function loadTickets() {
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/tickets.php', {
        credentials: 'include',
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudieron cargar los tickets')
      }

      setTickets(data.tickets)
    } catch (err) {
      setError(err.message || 'Error cargando tickets')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTickets()
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleCreateTicket(e) {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const res = await fetch('/api/tickets.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudo crear el ticket')
      }

      setMessage('Ticket creado correctamente')
      setForm({ titulo: '', descripcion: '' })
      loadTickets()
    } catch (err) {
      setError(err.message || 'No se pudo crear el ticket')
    }
  }

  return (
    <section className="section">
      <div className="container stack-gap-lg">
        <div className="panel content-panel">
          <span className="eyebrow">Mi panel</span>
          <h2>Hola, {user?.nombre}</h2>
          <p>Aquí puedes crear tickets y seguir su estado.</p>

          <div className="hero-actions">
            <button className="button secondary" onClick={logout}>
              Cerrar sesión
            </button>
          </div>
        </div>

        <div className="panel contact-form-panel">
          <h3>Crear nuevo ticket</h3>

          <form className="contact-form" onSubmit={handleCreateTicket}>
            <input
              type="text"
              name="titulo"
              placeholder="Título del ticket"
              value={form.titulo}
              onChange={handleChange}
              required
            />

            <textarea
              name="descripcion"
              placeholder="Describe el problema o la solicitud"
              value={form.descripcion}
              onChange={handleChange}
              required
              rows={6}
            />

            <button className="button primary submit-button" type="submit">
              Crear ticket
            </button>
          </form>

          {message && <div className="status-message success">{message}</div>}
          {error && <div className="status-message error">{error}</div>}
        </div>

        <div className="panel content-panel">
          <h3>Mis tickets</h3>

          {loading ? (
            <p>Cargando tickets...</p>
          ) : tickets.length === 0 ? (
            <p>No tienes tickets todavía.</p>
          ) : (
            <div className="stack-gap">
              {tickets.map((ticket) => (
                <article key={ticket.id} className="panel value-box">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '16px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '1.3rem', color: 'var(--text)' }}>
                        {ticket.titulo}
                      </strong>
                      <p style={{ marginTop: '10px' }}>{ticket.descripcion}</p>
                    </div>

                    <div>
                      <TicketStatusBadge estado={ticket.estado} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}