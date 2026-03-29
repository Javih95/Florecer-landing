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

        <div className="equipment-card">
          <div className="equipment-icon">🚛</div>
          <h3>Hidrogrúa 14m</h3>
          <p>Ford 14000 con grúa y barquilla. Ideal para posteo y trabajos urbanos.</p>
        </div>

        <div className="equipment-card">
          <div className="equipment-icon">🏗️</div>
          <h3>Hidrogrúa 19m</h3>
          <p>Gran alcance para trabajos en altura como antenas y estructuras.</p>
        </div>

        <div className="equipment-card">
          <div className="equipment-icon">🔧</div>
          <h3>Hidroelevador 12m</h3>
          <p>Equipo versátil para mantenimiento, cableado y tareas técnicas.</p>
        </div>

        <div className="equipment-card">
          <div className="equipment-icon">♻️</div>
          <h3>Camión volcador</h3>
          <p>Retiro de residuos, limpieza de obra y soporte logístico.</p>
        </div>

      </div>
    </section>
  );
}