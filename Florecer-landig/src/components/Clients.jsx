// 1. Importa cada logo con un nombre
import logoLDZ from '../assets/imagenes/clientes/ldz.png';
import logoEE from '../assets/imagenes/clientes/ee.png';
import logoAS from '../assets/imagenes/clientes/as.png';
import logoVE from '../assets/imagenes/clientes/ve.png';
import logoBriales from '../assets/imagenes/clientes/br.png';
import logoUxel from '../assets/imagenes/clientes/up.png';
import logoBiotech from '../assets/imagenes/clientes/bt.png';
import logoVasa from '../assets/imagenes/clientes/vs.png';
import logoGiannoni from '../assets/imagenes/clientes/pg.png';
import logoSemeniuk from '../assets/imagenes/clientes/sm.png';
import logoGendarmeria from '../assets/imagenes/clientes/gn.png';
import logoSolana from '../assets/imagenes/clientes/sn.png';
import logoSwissMedical from '../assets/imagenes/clientes/smed.png';
import logoSiukStudio from '../assets/imagenes/clientes/ss.png';
import logoCountry from '../assets/imagenes/clientes/cmr.png';
import logoKioshi from '../assets/imagenes/clientes/ks.png';
export default function Clients() {
  const clients = [
    { name: "Municipalidad de Lomas de Zamora", logo: logoLDZ }, // Usas la variable, no el string
    { name: "Municipalidad de Esteban Etcheverría", logo: logoEE },
    { name: "as", logo: logoAS },
    { name: "Vidrieria Española", logo: logoVE },
    { name: "Briales", logo: logoBriales },
    { name: "Uxell Pinturas", logo: logoUxel },
    { name: "Biotech", logo: logoBiotech },
    { name: "Vasa", logo: logoVasa },
    { name: "Pintureria Giannoni", logo: logoGiannoni },
    { name: "Semeniuk", logo: logoSemeniuk },
    { name: "Gendarmería Nacional", logo: logoGendarmeria },
    { name: "Solana Natural", logo: logoSolana },
    { name: "Swiss Medical", logo: logoSwissMedical },
    { name: "Siuk Studio", logo: logoSiukStudio },
    { name: "Country Mi Refugio", logo: logoCountry },
    { name: "Kioshi", logo: logoKioshi }
  ];

  return (
    <section className="clients" id="clientes">
      <span className="section-tag">Clientes</span>
      <h2>Algunos de nuestros clientes</h2>
      <div className="clients-container">
        {clients.map((client, index) => (
          <div className="client-card" key={index}>
            <img 
              src={client.logo} 
              alt={client.name} 
              className="client-logo"
            />
          </div>
        ))}
      </div>
    </section>
  );
}