import { useEffect, useState } from 'react'

export default function TicketHistoryTimeline({ ticketId }) {
  const [history, setHistory] = useState([])
  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadHistory() {
      setLoading(true)
      setError('')

      try {
        const res = await fetch(`/api/ticket-history.php?ticket_id=${ticketId}`, {
          credentials: 'include',
        })

        const data = await res.json()

        if (!res.ok || !data.ok) {
          throw new Error(data.message || 'No se pudo cargar el historial')
        }

        setTicket(data.ticket || null)
        setHistory(data.history || [])
      } catch (err) {
        setError(err.message || 'Error cargando historial')
      } finally {
        setLoading(false)
      }
    }

    if (ticketId) {
      loadHistory()
    }
  }, [ticketId])

  if (loading) return <p>Cargando historial...</p>
  if (error) return <div className="status-message error">{error}</div>

  return (
    <div className="stack-gap">
      {ticket && (
        <div className="panel value-box">
          <strong style={{ fontSize: '1.2rem', color: 'var(--text)' }}>{ticket.titulo}</strong>
          <p style={{ marginTop: '10px' }}>{ticket.descripcion}</p>
          <p>
            <strong>Cliente:</strong> {ticket.cliente_nombre || 'Sin nombre'} ({ticket.cliente_email})
          </p>
          <p>
            <strong>Estado actual:</strong> {ticket.estado}
          </p>
        </div>
      )}

      {!history.length ? (
        <p>No hay historial todavía.</p>
      ) : (
        <div className="ticket-timeline">
          {history.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content panel">
                <strong>{item.actor_nombre || 'Sistema'}</strong>

                <p>
                  {item.estado_anterior
                    ? `Cambió de "${item.estado_anterior}" a "${item.estado_nuevo}"`
                    : `Estado inicial: "${item.estado_nuevo}"`}
                </p>

                {item.comentario && <p>{item.comentario}</p>}

                <span>{item.created_at}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}