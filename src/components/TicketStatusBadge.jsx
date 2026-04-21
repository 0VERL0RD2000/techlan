export default function TicketStatusBadge({ estado }) {
  const labels = {
    pendiente: 'Pendiente',
    en_revision: 'En revisión',
    esperando_pieza: 'Esperando pieza',
    reparado: 'Reparado',
    entregado: 'Entregado',
    cancelado: 'Cancelado',
  }

  return (
    <span className={`ticket-badge ticket-${estado}`}>
      {labels[estado] || estado}
    </span>
  )
}