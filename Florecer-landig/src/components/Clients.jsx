export default function Clients() {
  const clients = [
    "Municipalidad de Lomas de Zamora",
    "Gobierno de la Ciudad",
    "Empresas constructoras",
    "Consorcios",
    "Particulares",
  ];

  return (
    <section className="clients" id="clientes">
      <span className="section-tag">Confianza</span>
      <h2>Algunos de nuestros clientes</h2>

      <p className="clients-intro">
        Empresas, organismos públicos y clientes particulares que confían en nuestro trabajo.
      </p>

      <div className="clients-container">
        {clients.map((client, index) => (
          <div className="client-card" key={index}>
            <p>{client}</p>
          </div>
        ))}
      </div>
    </section>
  );
}