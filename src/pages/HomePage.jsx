import { Link } from 'react-router-dom'
import {
  Wrench,
  ShoppingCart,
  ShieldCheck,
  Cpu,
  MonitorSmartphone,
  HardDrive,
  ArrowRight,
} from 'lucide-react'
import HeroFeature from '../components/HeroFeature'
import SectionHeading from '../components/SectionHeading'
import IconCard from '../components/IconCard'
import ImagePanel from '../components/ImagePanel'
import Seo from '../components/Seo'

const features = [
  {
    icon: Wrench,
    title: 'Reparaciones avanzadas',
    text: 'Diagnóstico profesional, sustitución de piezas, limpieza interna y optimización del rendimiento.',
  },
  {
    icon: ShoppingCart,
    title: 'Gestión de compra de componentes',
    text: 'El cliente solicita el producto y nosotros confirmamos stock, precio y compra final.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguimiento y control',
    text: 'Consulta del estado de reparaciones, pedidos y solicitudes desde una zona privada futura.',
  },
]

const categories = [
  {
    icon: Cpu,
    title: 'Procesadores',
    text: 'Intel y AMD para equipos gaming, oficina y alto rendimiento.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Tarjetas gráficas',
    text: 'Opciones para gaming, diseño 3D, edición de vídeo e IA.',
  },
  {
    icon: HardDrive,
    title: 'Almacenamiento',
    text: 'SSD NVMe, discos duros y soluciones de ampliación de capacidad.',
  },
]

export default function HomePage() {
  return (
    <>
      <Seo
        title="TechLAN | Reparación, montaje y tienda informática"
        description="TechLAN: reparación de ordenadores, montaje de PCs, venta de componentes y seguimiento de tickets con atención profesional."
        path="/"
        image="https://techlan.es/og/techlan-home.jpg"
      />
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">TechLAN informática</span>

            <h1 className="hero-title">
              Tecnología, reparación y gestión de compra en una sola plataforma.
            </h1>

            <p className="hero-copy">
              Tienda informática orientada a reparación, montaje de equipos y gestión de compra de
              componentes.
            </p>

            <div className="hero-actions">


              <Link className="button secondary" to="/servicios">
                Ver servicios
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-box">
                <strong>Nuevo</strong>
                <span>Proyecto en crecimiento</span>
              </div>

              <div className="stat-box">
                <strong>Actual</strong>
                <span>Enfoque moderno</span>
              </div>

              <div className="stat-box">
                <strong>Cercano</strong>
                <span>Atención personalizada</span>
              </div>
            </div>
          </div>

          <div className="hero-side">
            {features.map((item) => (
              <HeroFeature
                key={item.title}
                icon={item.icon}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section muted-band">
        <div className="container">
          <SectionHeading
            eyebrow="Sobre nosotros"
            title="Un servicio cercano con imagen profesional"
            text="En TechLAN combinamos reparación, montaje, soporte y asesoría para ofrecer una experiencia moderna tanto en tienda como en la web."
          />

          <div className="split-grid top-space">
            <ImagePanel
                          src="https://plus.unsplash.com/premium_photo-1726863026105-b320133454e7?q=80&w=1132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Técnico trabajando en un ordenador"
                        />

            <div className="panel content-panel">
              <h3>Lo que hace diferente a la tienda</h3>

              <ul className="check-list">
                <li>Atención técnica real, no solo venta de productos.</li>
                <li>Gestión de compras personalizada para evitar errores de compatibilidad.</li>
                <li>Seguimiento visual del estado de reparaciones y solicitudes.</li>
                <li>Diseño tecnológico con imagen moderna y profesional.</li>
              </ul>

              <Link className="button secondary" to="/sobre-nosotros">
                Conocer más
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>


    </>
  )
}