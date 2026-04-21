import SectionHeading from '../components/SectionHeading'
import IconCard from '../components/IconCard'
import ImagePanel from '../components/ImagePanel'

const values = [
  ['Nuevo', 'Proyecto en crecimiento'],
  ['Actual', 'Enfoque moderno'],
  ['Cercano', 'Trato personalizado'],
]

const principles = [
  ['👥', 'Cercanía', 'Queremos ofrecer una atención clara, directa y fácil de entender para cada cliente.'],
  ['💻', 'Enfoque técnico', 'Trabajamos con una visión práctica y actual para reparaciones, montajes y asesoría informática.'],
  ['🛡️', 'Compromiso', 'Aunque estamos empezando, nuestra prioridad es hacer las cosas bien desde el primer día.'],
]

export default function AboutPage() {
  return (
    <>
      <section className="section about-hero">
        <div className="container">
          <SectionHeading
            title="Sobre nosotros"
            text="Una tienda informática nueva, con imagen moderna y vocación de servicio."
          />

          <div className="split-grid top-space">
            <div className="panel content-panel large-copy">
              <span className="eyebrow">Quiénes somos</span>
              <h2>Un proyecto con mentalidad tecnológica y profesional</h2>
              <p>
                TechLAN nace con la intención de ofrecer un servicio técnico cercano, moderno y claro. Apostamos por una forma de trabajar más directa, profesional y adaptada a lo que necesita cada cliente.
              </p>
              <p>
                Queremos ayudarte con reparaciones, montaje de equipos, actualización de componentes y gestión de compras tecnológicas, cuidando tanto la parte técnica como la atención al cliente.
              </p>
              <ul className="check-list compact">
                <li>Atención personalizada desde el primer contacto.</li>
                <li>Imagen actual, tecnológica y profesional.</li>
                <li>Compromiso con un servicio claro y bien explicado.</li>
              </ul>
            </div>
            <ImagePanel
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
              alt="Entorno tecnológico moderno"
                      />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stats-row">
          {values.map(([title, text]) => (
            <div key={title} className="panel value-box">
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section muted-band">
        <div className="container">
          <SectionHeading eyebrow="Nuestra forma de trabajar" title="Lo que queremos transmitir" />
          <div className="cards-grid three top-space">
            {principles.map(([icon, title, text]) => (
              <IconCard key={title} icon={icon} title={title} text={text} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <ImagePanel
                        src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80"
              alt="Reparación de equipo informático"
                      />
          <div className="panel content-panel large-copy">
            <span className="eyebrow">Nuestro objetivo</span>
            <h2>Crecer ofreciendo confianza desde el primer servicio</h2>
            <ul className="check-list compact">
              <li>Empezamos con ilusión, ganas de crecer y una imagen cuidada.</li>
              <li>Queremos que cada reparación o gestión de compra transmita profesionalidad.</li>
              <li>Nuestra prioridad es construir confianza paso a paso con cada cliente.</li>
            </ul>
            <p>
              Esta página puede evolucionar con fotos reales de la tienda, del equipo y de trabajos realizados, para que la web refleje cada vez mejor quiénes sois y cómo queréis posicionaros.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
