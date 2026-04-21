import SectionHeading from '../components/SectionHeading'
import ImagePanel from '../components/ImagePanel'
import IconCard from '../components/IconCard'
import { Wrench, Monitor, Cpu, Rocket } from 'lucide-react'

const highlights = [
  'Asesoría técnica adaptada a cada cliente',
  'Presupuestos claros y fáciles de entender',
  'Atención a reparaciones, compras y mantenimiento',
  'Imagen profesional con experiencia tecnológica',
]

const services = [
  {
    title: 'Reparación de ordenadores',
    text: 'Diagnóstico completo, sustitución de componentes, limpieza interna y mejora del rendimiento general.',
    variant: 'laptop-help',
    icon: '🛠️',
  },
  {
    title: 'Montaje de PCs a medida',
    text: 'Configuraciones personalizadas para gaming, oficina, edición de vídeo, 3D y estaciones de trabajo.',
    variant: 'rgb-pc',
    icon: '💻',
  },
  {
    title: 'Actualización de componentes',
    text: 'Ampliación de RAM, cambio de SSD, instalación de gráficas y mejoras para alargar la vida útil del equipo.',
    variant: 'gpu',
    icon: '🧰',
  },
  {
    title: 'Mantenimiento y optimización',
    text: 'Revisión preventiva, limpieza de software, mejora térmica y optimización del sistema operativo.',
    variant: 'maintenance',
    icon: '🖥️',
  },
]

const extras = [
  ['🛡️', 'Soporte técnico', 'Resolución de dudas, asistencia y orientación técnica antes y después del servicio.'],
  ['🛒', 'Compra gestionada', 'Solicitud de componentes y equipos completos con validación manual por parte de la tienda.'],
  ['🖥️', 'Mantenimiento continuo', 'Revisiones periódicas y mejoras preventivas para empresas o clientes habituales.'],
]

export default function ServicesPage() {
  return (
    <>

      <section className="section">
        <div className="container">
          <SectionHeading
            title="Servicios"
            text="Impulsa tu negocio con servicios informáticos rápidos, fiables y pensados para crecer contigo."
          />

          <div className="split-grid top-space">
            <div className="panel content-panel large-copy">
              <span className="eyebrow">Servicio técnico profesional</span>
              <h2>Mucho más que una tienda</h2>

              <div className="mini-grid">
                {highlights.map((item) => (
                  <div className="mini-pill" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <ImagePanel
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
              alt="Ordenador gaming RGB"
            />
          </div>
        </div>
      </section>

<section className="section">
  <div className="container stack-gap-lg">
    <div className="service-row">
      <ImagePanel
        src="https://images.unsplash.com/photo-1588632901974-5ae3618d967b?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Reparación de ordenadores"
      />

      <div className="panel content-panel">
      <div className="icon-badge">
        <Wrench size={22} strokeWidth={2.2} />
          </div>

      <h2>Reparación de ordenadores</h2>

      <p>
        Diagnóstico completo, sustitución de componentes, limpieza interna y mejora del
        rendimiento general.
      </p>

      <ul className="check-list compact">
        <li>Revisión de hardware y software.</li>
        <li>Limpieza interna y mantenimiento preventivo.</li>
        <li>Sustitución de piezas y optimización del sistema.</li>
      </ul>
    </div>
    </div>

    <div className="service-row reverse">
      <ImagePanel
        src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80"
        alt="Montaje de PCs a medida"
      />

      <div className="panel content-panel">
            <div className="icon-badge">
        <Monitor size={22} strokeWidth={2.2} />
          </div>
        <h2>Montaje de PCs a medida</h2>
        <p>
          Configuraciones personalizadas para gaming, oficina, edición de vídeo, 3D o estaciones
          de trabajo.
        </p>
        <ul className="check-list compact">
          <li>Asesoramiento según uso y presupuesto.</li>
          <li>Selección de componentes compatibles.</li>
          <li>Montaje, testeo y puesta a punto.</li>
        </ul>
      </div>
    </div>

    <div className="service-row">
      <ImagePanel
        src="https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80"
        alt="Actualización de componentes"
      />

      <div className="panel content-panel">
            <div className="icon-badge">
        <Cpu size={22} strokeWidth={2.2} />
          </div>
        <h2>Actualización de componentes</h2>
        <p>
          Ampliación de RAM, cambio de SSD, instalación de gráficas y mejoras para alargar la vida
          útil del equipo.
        </p>
        <ul className="check-list compact">
          <li>Mejoras orientadas a rendimiento real.</li>
          <li>Instalación segura y verificación posterior.</li>
          <li>Asesoría para evitar compras innecesarias.</li>
        </ul>
      </div>
    </div>

    <div className="service-row reverse">
      <ImagePanel
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
        alt="Mantenimiento y optimización"
      />

      <div className="panel content-panel">
            <div className="icon-badge">
        <Rocket size={22} strokeWidth={2.2} />
          </div>
        <h2>Mantenimiento y optimización</h2>
        <p>
          Revisión preventiva, limpieza de software, mejora térmica y optimización del sistema
          operativo.
        </p>
        <ul className="check-list compact">
          <li>Eliminación de archivos y procesos innecesarios.</li>
          <li>Revisión térmica y control de temperaturas.</li>
          <li>Mejora de arranque y fluidez general.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

      <section className="section muted-band">
        <div className="container">
          <SectionHeading eyebrow="Servicios complementarios" title="Otras áreas que puedes destacar" />
          <div className="cards-grid three top-space">
            {extras.map(([icon, title, text]) => (
              <IconCard key={title} icon={icon} title={title} text={text} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
