export default function CTA() {

  const whatsappNumber = "541156057897";
  const message = "Hola, quiero solicitar un presupuesto";
  const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section className="cta">
      <div className="tag-izq">
        <span className="cta-tag">🚀 Atención rápida</span>
      </div>

      <div className="cta-content">

        <div className="cta-center">
          <h2>
            ¿Necesitás un servicio profesional y seguro?
          </h2>

          <p>
            Respondemos al instante y te asesoramos sin compromiso.
            Más de 15 años de experiencia nos respaldan.
          </p>

          <a href={link} target="_blank" rel="noopener noreferrer">
            <button className="cta-button">
              Solicitar presupuesto por WhatsApp
            </button>
          </a>

          <small className="cta-extra">
            ✔ Respuesta rápida &nbsp;&nbsp; ✔ Sin compromiso
          </small>
        </div>
      </div>

    </section>
  );
}