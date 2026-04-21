import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [open, setOpen] = useState(false)

  async function loadNotifications() {
    try {
      const res = await fetch('/api/notifications.php', {
        credentials: 'include',
      })

      if (!res.ok) return

      const data = await res.json()
      if (data.ok) {
        setNotifications(data.notifications || [])
        setUnreadCount(data.unread_count || 0)
      }
    } catch {
      // ignore
    }
  }

  async function markAllRead() {
    try {
      await fetch('/api/mark-notification-read.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({}),
      })

      setUnreadCount(0)
      setNotifications((prev) =>
        prev.map((item) => ({ ...item, is_read: 1 }))
      )
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    loadNotifications()
    const interval = setInterval(loadNotifications, 20000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="notification-wrapper">
      <button
        className="notification-button"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
      >
        <Bell size={18} />
        {unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
      </button>

      {open && (
        <div className="notification-dropdown panel">
          <div className="notification-dropdown-header">
            <strong>Notificaciones</strong>
            <button className="button secondary small" onClick={markAllRead}>
              Marcar leídas
            </button>
          </div>

          <div className="notification-list">
            {notifications.length === 0 ? (
              <p>No tienes notificaciones.</p>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className={`notification-item ${item.is_read ? '' : 'unread'}`}
                >
                  <strong>{item.title}</strong>
                  <p>{item.message}</p>

                  {item.related_ticket_id && (
                    <Link to="/panel" className="notification-link">
                      Ver ticket
                    </Link>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}