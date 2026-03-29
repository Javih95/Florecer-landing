export default function Footer() {

  const whatsappNumber = "541161751709";
  const message = "Hola, quiero hacer una consulta";
  const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* MARCA */}
        <div className="footer-brand">
          <h3>🌱 Florecer</h3>
          <p>Servicios ambientales profesionales con más de 15 años de experiencia.</p>
        </div>

        {/* NAVEGACION */}
        <div className="footer-links">
          <h4>Navegación</h4>
          <ul>
            <li>Inicio</li>
            <li>Servicios</li>
            <li>Equipamiento</li>
            <li>Contacto</li>
          </ul>
        </div>

        {/* CONTACTO */}
        <div className="footer-contact">
          <h4>Contacto</h4>
          <p>📍 Lomas de Zamora</p>
          <p>📞 11 6175-1709</p>
          <p>✉️ matiasadrianalbornoz@gmail.com</p>

          <a href={link} target="_blank" rel="noopener noreferrer">
            <button className="footer-btn">
              WhatsApp
            </button>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Florecer Servicios Ambientales</p>
      </div>

    </footer>
  );
}