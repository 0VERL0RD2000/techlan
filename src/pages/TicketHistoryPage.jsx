import { useEffect, useState } from 'react'
import TicketStatusBadge from '../components/TicketStatusBadge'

export default function TicketHistoryPage() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadHistory() {
      try {
        const res = await fetch('/api/tickets.php?history=1', {
          credentials: 'include',
        })
        const data = await res.json()
        if (data.ok) {
          setTickets(data.tickets || [])
        }
      } finally {
        setLoading(false)
      }
    }

    loadHistory()
  }, [])

  return (
    <section className="section">
      <div className="container stack-gap-lg">
        <div className="panel content-panel">
          <span className="eyebrow">Histórico</span>
          <h2>Histórico de tickets</h2>
          <p>Aquí puedes consultar los tickets completados o cancelados.</p>
        </div>

        <div className="stack-gap">
          {loading ? (
            <div className="panel content-panel">
              <p>Cargando histórico...</p>
            </div>
          ) : tickets.length === 0 ? (
            <div className="panel content-panel">
              <p>No hay tickets en histórico.</p>
            </div>
          ) : (
            tickets.map((ticket) => (
              <article key={ticket.id} className="panel content-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                  <div>
                    <h3>{ticket.titulo}</h3>
                    <p>{ticket.descripcion}</p>
                    <p>
                      <strong>Cliente:</strong> {ticket.cliente_nombre || 'Sin nombre'} ({ticket.cliente_email})
                    </p>
                  </div>

                  <div>
                    <TicketStatusBadge estado={ticket.estado} />
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  )
}