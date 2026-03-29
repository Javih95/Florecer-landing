export default function Gallery() {
  const works = [
    {
      title: "Poda en altura",
      img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    },
    {
      title: "Extracción de raíces",
      img: "https://images.unsplash.com/photo-1599059813005-11265ba4b4ce",
    },
    {
      title: "Trabajos con hidrogrúa",
      img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    },
    {
      title: "Mantenimiento de espacios verdes",
      img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    },
    {
      title: "Tala controlada",
      img: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f",
    },
    {
      title: "Limpieza de terrenos",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
  ];

  return (
    <section className="gallery" id="trabajos">
      <span className="section-tag">Trabajos realizados</span>
      <h2>Galería</h2>

      <div className="gallery-container">
        {works.map((work, index) => (
          <div className="gallery-item" key={index}>
            <img src={work.img} alt={work.title} />
            <div className="gallery-overlay">
              <p>{work.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}