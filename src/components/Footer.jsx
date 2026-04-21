import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <div className="brand-mark">
              <img src={logo} alt="TechLAN logo" />
            </div>
            <div>
              <strong>TechLAN</strong>
              <small>Tecnología y soporte</small>
            </div>
          </div>
          <p>
            Tienda informática orientada a reparación, montaje de equipos y gestión de compra de
            componentes.
          </p>
        </div>

        <div>
          <h4>Navegación</h4>
          <div className="footer-links">
            <Link to="/">Inicio</Link>
            <Link to="/sobre-nosotros">Sobre nosotros</Link>
            <Link to="/servicios">Servicios</Link>
            <Link to="/contacto">Contacto</Link>
          </div>
        </div>

        <div>
          <h4>Legal</h4>
          <div className="footer-links">
            <a href="#">Política de privacidad</a>
            <a href="#">Aviso legal</a>
            <a href="#">Cookies</a>
          </div>
        </div>

        <div>
          <h4>Contacto</h4>
          <div className="footer-links footer-contact">
            <span>Barcelona y Área Metropolitana</span>
            <span>+34 644 07 76 67</span>
            <span>contacto@techlan.es</span>
          </div>
        </div>
      </div>
      <div className="container footer-copy">© 2026 TechLAN Informática. Todos los derechos reservados.</div>
    </footer>
  )
}
