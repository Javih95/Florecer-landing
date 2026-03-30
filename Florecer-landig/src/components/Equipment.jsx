// 1. Importa tus imágenes primero (asegúrate de que las rutas sean correctas)
import fotoCamionFord from '../assets/imagenes/f14000A.png';
import fotoCamionMB from '../assets/imagenes/mb1.png';
import fotoCamionDeutz from '../assets/imagenes/cd1.png';
import fotoVolcador from '../assets/imagenes/cv1.png';


export default function Equipment() {
  return (
    <section className="equipment" id="equipamiento">
      <span className="section-tag">🚜 Equipamiento</span>

      <h2>Maquinaria propia para trabajos exigentes</h2>

      <p className="equipment-intro">
        Contamos con unidades y equipos especializados que nos permiten
        realizar trabajos de forma segura, eficiente y sin depender de terceros.
      </p>

      <div className="equipment-container">

        {/* --- CARD 1 --- */}
        <div className="equipment-card">
          <h3>Camión Ford 14000 con hidrogrua</h3>
          
          {/* NUEVA FOTO */}
          <div className="equipment-card-photo">
            <img 
              src={fotoCamionFord} 
              alt="Camión Ford 14000 con hidrogrúa N10000" 
            />
          </div>

          <p>
            Modelo hidrogrubert N10000 con un alcance de 14 metros.
            Esta unidad se encuentra con una cuadrilla llevando acabo trabajos 
            de posteo en la localidad de Cordoba Capital para CIS GROUP S.A, 
            a través de una empresa tercerizada.
            La misma también cuenta con barquilla para otro tipo de trabajos 
            y una caja playa de 4 metros para traslado de maquinarias o cargas.
          </p>
        </div>

        {/* --- CARD 2 --- */}
        <div className="equipment-card">
          <h3>Camion Mercedez benz 1517 con hidrogrua</h3>

          {/* NUEVA FOTO */}
          <div className="equipment-card-photo">
            <img 
              src={fotoCamionMB}
              alt="Camión MB 1517 con hidrogrúa T15000" 
            />
          </div>

          <p>
            Modelo hidroguber T15000 con alcance de 19 metros.
            La misma cuenta con barquilla y postera, por lo que permite el 
            armado de una cuadrilla, para realizar trabajos de posteo o traspaso en zona AMBA.
            Asimismo, esta unidad es alquilada por la empresa PFP Telecomuniones S.A. 
            para llevar a cabo arreglos en antenas de TELECOM.
          </p>
        </div>

        {/* --- CARD 3 --- */}
        <div className="equipment-card">
          <h3>Camion Deutz dinamic con hidroelevador</h3>

          {/* NUEVA FOTO */}
          <div className="equipment-card-photo">
            <img 
              src={fotoCamionDeutz}
              alt="Camión Deutz Dynamic con hidroelevador BL12" 
            />
          </div>

          <p>
            Modelo hidrogrubert BL12 de 12 metros de altura.
            El mismo cuenta con comando en barquilla, ideal para trabajos de 
            mantenimiento, tendido de cables, entre otros.
          </p>
        </div>

        {/* --- CARD 4 --- */}
        <div className="equipment-card">
          <h3>Camión volcador</h3>

          {/* NUEVA FOTO */}
          <div className="equipment-card-photo">
            <img 
              src={fotoVolcador}
              alt="Camión volcador para retiro de residuos" 
            />
          </div>

          <p>
            Retiro de residuos, limpieza de obra y soporte logístico.
          </p>
        </div>

      </div>
    </section>
  );
}