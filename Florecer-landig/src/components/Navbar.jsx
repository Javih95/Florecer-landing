export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🌱 Florecer
      </div>

      <ul className="nav-links">
        <li>Inicio</li>
        <li>Servicios</li>
        <li>Trabajos</li>
        <li>Contacto</li>
      </ul>

      <button className="nav-btn">
        Pedir presupuesto
      </button>
    </nav>
  );
}