export default function HeroFeature({ icon: Icon, title, text }) {
  return (
    <article className="panel feature-card">
      <div className="feature-icon-wrap">
        <div className="feature-icon">
          <Icon size={20} strokeWidth={2.4} />
        </div>
      </div>

      <div className="feature-copy">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  )
}