export default function Hero() {
  const whatsappNumber = "541156057897";
  const message = "Hola, quiero consultar por sus servicios";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">🌱 Servicios ambientales</span>

        <h2>
          Cuidamos y transformamos espacios verdes
        </h2>

        <p>
          Más de 15 años de experiencia en poda en altura, trabajos con hidrogrúas
          y diseño de espacios naturales para hogares, empresas y municipios.
        </p>

        <div className="hero-buttons">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <button className="btn-primary">
              Pedir presupuesto
            </button>
          </a>
          <a href="#servicios">
            <button className="btn-secondary">
              Ver servicios
            </button>
          </a>

        </div>
      </div>
    </section>
  );
}