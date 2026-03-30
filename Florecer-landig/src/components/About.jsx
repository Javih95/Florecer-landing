export default function About() {
  return (
    <section className="about">
       <span className="section-tag">🌱 Nosotros</span>
             <div className="about-container">

        {/* TEXTO */}
       
        <div className="about-text">
          

          <h2>Somos una empresa familiar con 15 años de experiencia en brindar servicios al sector
            publico y privado
          </h2>
          <p>
            Nos encontramos radicados en Lomas de Zamora.
          </p>

          <p>
            Crecemos día a día incorporando equipamiento,
            maquinaria y unidades para poder ofrecer servicios mas eficientes
            y de mejor calidad.
          </p>
        </div>

        {/* STATS */}
        <div className="about-stats">
          <a href="#trabajos" className="stat-card">
            <h3>+15</h3>
            <p>Años de experiencia</p>
          </a>


          <a href="#equipamiento" className="stat-card">
            <h3>100%</h3>
            <p>Equipamiento propio</p>
          </a>

          <a href="#clientes" className="stat-card">
            <h3>Clientes</h3>
            <p>Públicos y privados</p>
          </a>
        </div>

      </div>
    </section>
  );
}