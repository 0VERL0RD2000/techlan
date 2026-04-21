import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null)
  const [latest, setLatest] = useState([])

  useEffect(() => {
    async function loadDashboard() {
      const res = await fetch('/api/admin-dashboard.php', {
        credentials: 'include',
      })
      const data = await res.json()
      if (data.ok) {
        setStats(data.stats)
        setLatest(data.latest || [])
      }
    }

    loadDashboard()
  }, [])

  if (!stats) {
    return (
      <section className="section">
        <div className="container">
          <div className="panel content-panel">
            <p>Cargando dashboard...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container stack-gap-lg">
        <div className="panel content-panel">
          <span className="eyebrow">Dashboard</span>
          <h2>Resumen general</h2>
          <p>Vista rápida del estado global de tickets.</p>
        </div>

        <div className="cards-grid three">
          <div className="panel icon-card">
            <h3>Total</h3>
            <p>{stats.total}</p>
          </div>
          <div className="panel icon-card">
            <h3>Activos</h3>
            <p>{stats.activos}</p>
          </div>
          <div className="panel icon-card">
            <h3>Histórico</h3>
            <p>{stats.historico}</p>
          </div>
          <div className="panel icon-card">
            <h3>Pendientes</h3>
            <p>{stats.pendientes}</p>
          </div>
          <div className="panel icon-card">
            <h3>En revisión</h3>
            <p>{stats.en_revision}</p>
          </div>
          <div className="panel icon-card">
            <h3>Reparados</h3>
            <p>{stats.reparados}</p>
          </div>
        </div>

        <div className="panel content-panel">
          <h3>Últimos tickets</h3>
          <div className="stack-gap">
            {latest.map((ticket) => (
              <div key={ticket.id} className="panel value-box">
                <strong>{ticket.titulo}</strong>
                <p>{ticket.cliente_nombre || 'Sin nombre'} ({ticket.cliente_email})</p>
                <p>Estado: {ticket.estado}</p>
              </div>
            ))}
          </div>

          <div className="hero-actions">
            <Link className="button primary" to="/admin/tickets">
              Ir a tickets
            </Link>
            <Link className="button secondary" to="/admin/historico">
              Ver histórico
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}