import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import TicketStatusBadge from '../components/TicketStatusBadge'

const ESTADOS = [
  'todos',
  'pendiente',
  'en_revision',
  'esperando_pieza',
  'reparado',
  'entregado',
  'cancelado',
]

export default function AdminTicketsPage() {
  const { user, logout } = useAuth()

  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('todos')
  const [historyMode, setHistoryMode] = useState(false)

  const [comments, setComments] = useState({})
  const [pendingUpdates, setPendingUpdates] = useState({})

  const [createForm, setCreateForm] = useState({
    cliente_email: '',
    cliente_nombre: '',
    titulo: '',
    descripcion: '',
  })

  const [creatingTicket, setCreatingTicket] = useState(false)
  const [deletingTicketId, setDeletingTicketId] = useState(null)
  const [savingTicketId, setSavingTicketId] = useState(null)

  async function loadTickets() {
    setLoading(true)
    setError('')

    try {
      const url = historyMode ? '/api/tickets.php?history=1' : '/api/tickets.php'

      const res = await fetch(url, {
        credentials: 'include',
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudieron cargar los tickets')
      }

      setTickets(data.tickets || [])
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los tickets')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTickets()
  }, [historyMode])

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesStatus =
        statusFilter === 'todos' ? true : ticket.estado === statusFilter

      const q = search.trim().toLowerCase()

      const matchesSearch =
        q === ''
          ? true
          : [
              String(ticket.id ?? ''),
              ticket.titulo ?? '',
              ticket.descripcion ?? '',
              ticket.cliente_nombre ?? '',
              ticket.cliente_email ?? '',
            ].some((value) => value.toLowerCase().includes(q))

      return matchesStatus && matchesSearch
    })
  }, [tickets, search, statusFilter])

  function clearFeedback() {
    setMessage('')
    setError('')
  }

  function handleCreateFormChange(e) {
    const { name, value } = e.target
    setCreateForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleCreateTicket(e) {
    e.preventDefault()
    clearFeedback()
    setCreatingTicket(true)

    try {
      const res = await fetch('/api/tickets.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(createForm),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudo crear el ticket')
      }

      setMessage('Ticket creado correctamente')
      setCreateForm({
        cliente_email: '',
        cliente_nombre: '',
        titulo: '',
        descripcion: '',
      })

      if (historyMode) {
        setHistoryMode(false)
      } else {
        loadTickets()
      }
    } catch (err) {
      setError(err.message || 'No se pudo crear el ticket')
    } finally {
      setCreatingTicket(false)
    }
  }

  function handleCommentChange(ticketId, value) {
    setComments((prev) => ({
      ...prev,
      [ticketId]: value,
    }))
  }

  function handleStatusLocalChange(ticketId, value) {
    setPendingUpdates((prev) => ({
      ...prev,
      [ticketId]: value,
    }))
  }

  async function saveStatus(ticket) {
    clearFeedback()
    setSavingTicketId(ticket.id)

    try {
      const estado = pendingUpdates[ticket.id] || ticket.estado
      const comentario = comments[ticket.id] || ''

      const res = await fetch('/api/update-ticket-status.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ticket_id: ticket.id,
          estado,
          comentario,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudo actualizar el ticket')
      }

      setMessage(`Ticket #${ticket.id} actualizado correctamente`)
      setComments((prev) => ({
        ...prev,
        [ticket.id]: '',
      }))

      loadTickets()
    } catch (err) {
      setError(err.message || 'No se pudo actualizar el ticket')
    } finally {
      setSavingTicketId(null)
    }
  }

  async function deleteTicket(ticketId) {
    const confirmed = window.confirm(
      '¿Seguro que quieres eliminar este ticket? Esta acción no se puede deshacer.'
    )

    if (!confirmed) return

    clearFeedback()
    setDeletingTicketId(ticketId)

    try {
      const res = await fetch('/api/delete-ticket.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ticket_id: ticketId,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudo eliminar el ticket')
      }

      setMessage(`Ticket #${ticketId} eliminado correctamente`)
      loadTickets()
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el ticket')
    } finally {
      setDeletingTicketId(null)
    }
  }

  return (
    <section className="section">
      <div className="container stack-gap-lg">
        <div className="panel content-panel">
          <span className="eyebrow">Administración</span>
          <h2>Gestión de tickets</h2>
          <p>
            Administra tickets activos, revisa el histórico, crea tickets para clientes y controla
            el flujo completo de trabajo.
          </p>

          <div className="hero-actions">
            <Link className="button secondary" to="/admin/dashboard">
              Dashboard
            </Link>

            <button
              className={`button ${!historyMode ? 'primary' : 'secondary'}`}
              type="button"
              onClick={() => setHistoryMode(false)}
            >
              Activos
            </button>

            <button
              className={`button ${historyMode ? 'primary' : 'secondary'}`}
              type="button"
              onClick={() => setHistoryMode(true)}
            >
              Histórico
            </button>

            <Link className="button secondary" to="/admin/historico">
              Ver histórico completo
            </Link>

            <button className="button secondary" type="button" onClick={logout}>
              Cerrar sesión
            </button>
          </div>

          <p style={{ marginTop: '12px' }}>
            Sesión iniciada como: <strong>{user?.nombre}</strong>
          </p>
        </div>

        <div className="panel contact-form-panel">
          <span className="eyebrow">Nuevo ticket</span>
          <h3>Crear ticket como administrador</h3>
          <p>
            Puedes crear tickets para cualquier correo. Si el usuario todavía no tiene cuenta, verá
            sus tickets cuando se registre con ese mismo email.
          </p>

          <form className="contact-form" onSubmit={handleCreateTicket}>
            <div className="two-columns">
              <input
                type="email"
                name="cliente_email"
                placeholder="Correo del cliente"
                value={createForm.cliente_email}
                onChange={handleCreateFormChange}
                required
              />

              <input
                type="text"
                name="cliente_nombre"
                placeholder="Nombre del cliente (opcional)"
                value={createForm.cliente_nombre}
                onChange={handleCreateFormChange}
              />
            </div>

            <input
              type="text"
              name="titulo"
              placeholder="Título del ticket"
              value={createForm.titulo}
              onChange={handleCreateFormChange}
              required
            />

            <textarea
              name="descripcion"
              placeholder="Describe el trabajo, incidencia o solicitud"
              value={createForm.descripcion}
              onChange={handleCreateFormChange}
              rows={6}
              required
            />

            <button
              className="button primary submit-button"
              type="submit"
              disabled={creatingTicket}
            >
              {creatingTicket ? 'Creando ticket...' : 'Crear ticket'}
            </button>
          </form>
        </div>

        <div className="panel content-panel">
          <div className="admin-toolbar">
            <input
              type="text"
              placeholder="Buscar por cliente, email, título o ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {ESTADOS.map((estado) => (
                <option key={estado} value={estado}>
                  {estado === 'todos' ? 'Todos los estados' : estado}
                </option>
              ))}
            </select>
          </div>

          {message && <div className="status-message success">{message}</div>}
          {error && <div className="status-message error">{error}</div>}

          {loading ? (
            <p>Cargando tickets...</p>
          ) : filteredTickets.length === 0 ? (
            <p>
              {historyMode
                ? 'No hay tickets en el histórico que coincidan con los filtros.'
                : 'No hay tickets activos que coincidan con los filtros.'}
            </p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Cliente</th>
                    <th>Título</th>
                    <th>Estado</th>
                    <th>Cambiar estado</th>
                    <th>Comentario</th>
                    <th>Timeline</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTickets.map((ticket) => {
                    const currentStatus = pendingUpdates[ticket.id] || ticket.estado
                    const isSaving = savingTicketId === ticket.id
                    const isDeleting = deletingTicketId === ticket.id

                    return (
                      <tr key={ticket.id}>
                        <td>#{ticket.id}</td>

                        <td>
                          <strong>{ticket.cliente_nombre || 'Sin nombre'}</strong>
                          <span>{ticket.cliente_email}</span>
                        </td>

                        <td>
                          <strong>{ticket.titulo}</strong>
                          <span>{ticket.descripcion}</span>
                        </td>

                        <td>
                          <TicketStatusBadge estado={ticket.estado} />
                        </td>

                        <td>
                          <select
                            value={currentStatus}
                            onChange={(e) => handleStatusLocalChange(ticket.id, e.target.value)}
                          >
                            {ESTADOS.filter((estado) => estado !== 'todos').map((estado) => (
                              <option key={estado} value={estado}>
                                {estado}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td>
                          <textarea
                            rows={3}
                            placeholder="Comentario opcional"
                            value={comments[ticket.id] || ''}
                            onChange={(e) => handleCommentChange(ticket.id, e.target.value)}
                          />
                        </td>

                        <td>
                          <Link
                            className="button secondary small"
                            to={`/ticket/${ticket.id}/historial`}
                          >
                            Ver historial
                          </Link>
                        </td>

                        <td>
                          <div
                            style={{
                              display: 'grid',
                              gap: '10px',
                            }}
                          >
                            <button
                              className="button primary small"
                              type="button"
                              onClick={() => saveStatus(ticket)}
                              disabled={isSaving}
                            >
                              {isSaving ? 'Guardando...' : 'Guardar'}
                            </button>

                            <button
                              className="button secondary small"
                              type="button"
                              onClick={() => deleteTicket(ticket.id)}
                              disabled={isDeleting}
                            >
                              {isDeleting ? 'Eliminando...' : 'Eliminar'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}