// 1. Importamos todas las imágenes
import fotoPoda from "../assets/imagenes/PODA3.png";
import fotoRaices from "../assets/imagenes/raices1.png";
import fotoGrua from "../assets/imagenes/gruaroja.png";
import fotoEspacios from "../assets/imagenes/EV1.png";
import fotoGrama from "../assets/imagenes/gr2.png";
import fotoLaguna from "../assets/imagenes/lye1.png";

export default function Gallery() {
  // 2. Usamos las variables importadas en el array
  const works = [
    {
      title: "Poda en altura",
      img: fotoPoda,
    },
    {
      title: "Extracción de raíces",
      img: fotoRaices,
    },
    {
      title: "Trabajos con hidrogrúa",
      img: fotoGrua,
    },
    {
      title: "Mantenimiento de espacios verdes",
      img: fotoEspacios,
    },
    {
      title: "Grama bahiana",
      img: fotoGrama,
    },
    {
      title: "Lagunas y estanques",
      img: fotoLaguna,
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