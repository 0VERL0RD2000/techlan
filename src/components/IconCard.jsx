export default function IconCard({ icon: Icon, title, text }) {
  return (
    <article className="panel icon-card">
      <div className="icon-card-badge">
        <Icon size={22} strokeWidth={2.3} />
      </div>

      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}