import SectionHeading from '../components/SectionHeading'
import IconCard from '../components/IconCard'

const items = [
  ['🧠', 'Procesadores', 'Selección de CPU para gaming, creación de contenido y oficina.'],
  ['🎮', 'Tarjetas gráficas', 'Opciones para jugar, editar vídeo o trabajar con software 3D.'],
  ['💾', 'Almacenamiento', 'SSD, NVMe y discos duros con asesoramiento de compatibilidad.'],
  ['🧩', 'Memoria RAM', 'Kits para ampliar equipos y mejorar fluidez en multitarea.'],
  ['⚡', 'Fuentes y cajas', 'Montajes fiables con estética moderna y buena ventilación.'],
  ['🔌', 'Periféricos', 'Monitores, teclados, ratones y accesorios para completar tu setup.'],
]

export default function StorePage() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Tienda"
          title="Catálogo preparado para crecer"
          text="He dejado una página de tienda sencilla para mantener la estructura de navegación vista en las capturas, pero sin acceso ni registro."
        />
        <div className="cards-grid three top-space">
          {items.map(([icon, title, text]) => (
            <IconCard key={title} icon={icon} title={title} text={text} />
          ))}
        </div>
      </div>
    </section>
  )
}
