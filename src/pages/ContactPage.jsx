import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { ShoppingBag, Wrench, MessageCircle   } from 'lucide-react'

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/php/contact.php'

const initialForm = {
  nombre: '',
  email: '',
  telefono: '',
  asunto: '',
  mensaje: '',
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSending(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok || !data.ok) {
        throw new Error(data.message || 'No se pudo enviar la solicitud.')
      }

      setStatus({ type: 'success', message: data.message || 'Solicitud enviada correctamente.' })
      setForm(initialForm)
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Ha ocurrido un error inesperado.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="TechLAN informática"
          title="Contacto"
          text="Estamos aquí para ayudarte con reparaciones, compras y cualquier consulta tecnológica."
        />

        <div className="contact-grid top-space">
          <div className="panel contact-info">
            <span className="eyebrow">Información de la tienda</span>
            <h2>Cómo encontrarnos</h2>

            <div className="contact-blocks">
              <div>
                <h4>Ubicación</h4>
                <p>Barcelona y Área Metropolitana</p>
              </div>
              <div>
                <h4>Teléfono</h4>
                <p>+34 644 07 76 67</p>
              </div>
              <div>
                <h4>Correo</h4>
                <p>contacto@techlan.es</p>
              </div>
              <div>
                <h4>Horario</h4>
                <p>Lunes a viernes: 10:00 - 14:00</p>
                <p>Lunes a viernes: 16:30 - 20:00</p>
                <p>Sábados: 10:00 - 13:30</p>
              </div>
            </div>

            <div className="map-card">
              <iframe
                className="map-frame"
                title="Mapa de TechLAN"
                src="https://www.google.com/maps?q=Barcelona&z=13&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="panel contact-form-panel">
            <span className="eyebrow">Formulario de contacto</span>
            <h2>Envíanos tu consulta</h2>
            <p>
              Escríbenos para pedir información, solicitar una reparación o consultar la compra de componentes.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="two-columns">
                <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Correo electrónico" value={form.email} onChange={handleChange} required />
              </div>
              <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} />
              <input name="asunto" placeholder="Asunto" value={form.asunto} onChange={handleChange} required />
              <textarea
                name="mensaje"
                placeholder="Cuéntanos qué necesitas"
                rows="7"
                value={form.mensaje}
                onChange={handleChange}
                required
              />
              <button className="button primary submit-button" type="submit" disabled={sending}>
                {sending ? 'Enviando...' : 'Enviar solicitud'}
              </button>
            </form>

            {status.message && <div className={`status-message ${status.type}`}>{status.message}</div>}
          </div>
        </div>

        <div className="cards-grid three top-space-lg">
          <article className="panel icon-card">
            <div className="icon-badge">
        <Wrench size={22} strokeWidth={2.2} />
          </div>
            <h3>Solicitar reparación</h3>
            <p>Cuéntanos qué le ocurre a tu equipo y te orientamos sobre el siguiente paso.</p>
          </article>
          <article className="panel icon-card">
            <div className="icon-badge">
        <ShoppingBag size={22} strokeWidth={2.2} />
          </div>
            <h3>Pedir componentes</h3>
            <p>Solicita piezas o configuraciones y gestionamos la compra contigo.</p>
          </article>
          <article className="panel icon-card">
                <div className="icon-badge">
        <MessageCircle size={22} strokeWidth={2.2} />
          </div>
            <h3>Resolver dudas</h3>
            <p>También puedes usar el formulario para consultas generales, soporte o asesoramiento.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
