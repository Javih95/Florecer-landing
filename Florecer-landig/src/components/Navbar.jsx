import logoImg from '../assets/imagenes/logoProvisorio.png';
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src={logoImg}
          alt="Logo Florecer"
          className="logo-image"
        />
        <div className="logo-text">
          Florecer
        </div>
      </div>


      <ul className="nav-links">
        <li><a href="#hero">Inicio</a></li>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#trabajos">Trabajos</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>

      <button className="nav-btn">
        Pedir presupuesto
      </button>
    </nav>
  );
}