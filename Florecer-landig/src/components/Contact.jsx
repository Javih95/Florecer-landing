export default function Contact() {

  const whatsappNumber = "541161751709";
  const message = "Hola, quiero hacer una consulta";
  const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section className="contact" id="contacto">
      <span className="section-tag">📞 Contacto</span>

      <h2>Estamos listos para ayudarte</h2>

      <p className="contact-intro">
        Comunicate con nosotros y recibí asesoramiento rápido y personalizado.
      </p>

      <div className="contact-container">

        <div className="contact-item">
          <div className="contact-icon">📱</div>
          <h3>Teléfono</h3>
          <a href="tel:+541161751709">11 6175-1709</a>
        </div>

        <div className="contact-item">
          <div className="contact-icon">✉️</div>
          <h3>Email</h3>
          <a href="mailto:matiasadrianalbornoz@gmail.com">
            matiasadrianalbornoz@gmail.com
          </a>
        </div>

        <div className="contact-item">
          <div className="contact-icon">📍</div>
          <h3>Ubicación</h3>
          <p>Lomas de Zamora, Buenos Aires</p>
        </div>

      </div>

      <a href={link} target="_blank" rel="noopener noreferrer">
        <button className="contact-button">
          Escribir por WhatsApp
        </button>
      </a>

    </section>
  );
}