import { Link, useParams } from 'react-router-dom'
import TicketHistoryTimeline from '../components/TicketHistoryTimeline'

export default function TicketHistoryDetailPage() {
  const { ticketId } = useParams()

  return (
    <section className="section">
      <div className="container stack-gap-lg">
        <div className="panel content-panel">
          <span className="eyebrow">Historial del ticket</span>
          <h2>Ticket #{ticketId}</h2>
          <p>Aquí puedes consultar todos los cambios realizados sobre este ticket.</p>

          <div className="hero-actions">
            <Link className="button secondary" to="/admin/tickets">
              Volver a tickets
            </Link>

            <Link className="button secondary" to="/admin/historico">
              Ver histórico
            </Link>
          </div>
        </div>

        <div className="panel content-panel">
          <TicketHistoryTimeline ticketId={ticketId} />
        </div>
      </div>
    </section>
  )
}