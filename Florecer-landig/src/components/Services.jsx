import { useState } from 'react';

export default function Services() {
  const [activeCard, setActiveCard] = useState(null);

  const servicesData = [
    {
      icon: "🚜",
      title: "Alquiler de hidrogruas e hidroelevadores",
      desc: "hidroelevadores de 12 metros, hidrogruas de 14 y 19 metros, ambas cuentan con su respectiva barquilla. Las mismas pueden realizar trabajos de izaje de cargas o elevación de operarios para diversos trabajos.",
      extra: "Asimismo, pueden contar con personal para distintos tipos de trabajos como: posteo, transferencias, pintura o poda en altura, entre otros."
    },
    {
      icon: "🌳",
      title: "Poda en altura",
      desc: "Nos encontramos especializados en poda en altura y extracciones de raíz, si bien contamos con equipos de elevación propios para la mayor eficiencia del trabajo también realizamos trabajos mediante trepa para poder resolver trabajos donde no existe accesos para camiones.",
      extra: "Además, contamos con camión volcador para retiros de residuos si asi fuese necesario."
    },
    {
      icon: "🪵",
      title: "Extracción de raíces",
      desc: "Remoción completa con maquinaria profesional.",
      extra: "Incluye el trozado, la carga y el traslado de residuos verdes a centros de disposición final."
    },
    {
      icon: "🎍",
      title: "Diseño de espacios verdes",
      desc: "Realizamos diseño de espacios verdes tanto en espacios públicos como privados",
      extra: "llevando a cabo trabajos de paisaijismo, forestación, jardines verticales, movimiento de suelo, sistemas de riego, construccion de estanques, lagunas y piletas naturales, entre otros."
    },
    {
      icon: "🎋",
      title: "Jardines verticales",
      desc: "Construimos jardines verticales con la tecnología europea de la firma Paisajismo Urbano, la cual es posible montarlos hasta en edificios enteros.",
      extra: "Ofrecemos soluciones personalizadas para integrar espacios verdes en cualquier tipo de estructura."
    },
    {
      icon: "🏞️",
      title: "Lagunas y estanques",
      desc: "Construimos lagunas y estanques para integrar espacios verdes en cualquier tipo de estructura.",
      extra: "Ofrecemos soluciones personalizadas para integrar espacios verdes en cualquier tipo de estructura."
    },
    {
      icon: "🛖",
      title: "Diseños con madera",
      desc: "Creamos diseños únicos con madera para integrar espacios verdes en cualquier tipo de estructura.",
      extra: "Ofrecemos soluciones personalizadas para integrar espacios verdes en cualquier tipo de estructura."
    },
    {
      icon: "🖼️",
      title: "Venta y colocación de Grama bahiana",
      desc: "Vendemos e instalamos grama bahiana para integrar espacios verdes en cualquier tipo de estructura.",
      extra: "Ofrecemos soluciones personalizadas para integrar espacios verdes en cualquier tipo de estructura."
    },
    {
      icon: "⛲",
      title: "Sistema de riego",
      desc: "Implementamos sistemas de riego eficientes para mantener tus espacios verdes en óptimas condiciones.",
      extra: "Ofrecemos soluciones personalizadas para integrar espacios verdes en cualquier tipo de estructura."
    }
  ];

  const toggleCard = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  return (
    <section className="services" id="servicios">
      <span className="section-tag">🌱 Servicios</span>
      <h2>Soluciones ambientales integrales</h2>

      <div className="services-container">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className={`service-card card-${index} ${activeCard === index ? 'active' : ''}`}
            onClick={() => toggleCard(index)}
          >
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>

            <div className="extra-content">
              <p>{service.extra}</p>
              <span className="close-hint">Haz clic para cerrar</span>
            </div>

            <div className="expand-icon">{activeCard === index ? '−' : '+'}</div>
          </div>
        ))}
      </div>
    </section>
  );
}