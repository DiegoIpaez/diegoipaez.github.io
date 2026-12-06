export default function Capabilities() {
  return (
    <section className="section" id="capacidades">
      <div className="section-header">
        <div className="reveal">
          <span className="section-kicker mono">02 / CAPACIDADES</span>
          <h2>
            Áreas distintas.
            <br />
            <span style={{ color: "var(--accent)" }}>Una visión integral.</span>
          </h2>
        </div>
        <p className="reveal">
          Las tecnologías son herramientas. Lo importante es entender cómo se
          relacionan y cuándo tiene sentido utilizar cada una.
        </p>
      </div>
      <div className="capability-layout">
        <div
          className="capability-tabs reveal"
          role="group"
          aria-label="Áreas de conocimiento"
        >
          <button
            className="capability-tab"
            data-capability="architecture"
            aria-pressed="true"
          >
            <span className="number mono">01</span>
            <strong>Análisis & arquitectura</strong>
            <span className="plus">↗</span>
          </button>
          <button
            className="capability-tab"
            data-capability="backend"
            aria-pressed="false"
          >
            <span className="number mono">02</span>
            <strong>Backend engineering</strong>
            <span className="plus">↗</span>
          </button>
          <button
            className="capability-tab"
            data-capability="frontend"
            aria-pressed="false"
          >
            <span className="number mono">03</span>
            <strong>Frontend development</strong>
            <span className="plus">↗</span>
          </button>
          <button
            className="capability-tab"
            data-capability="mobile"
            aria-pressed="false"
          >
            <span className="number mono">04</span>
            <strong>Mobile applications</strong>
            <span className="plus">↗</span>
          </button>
          <button
            className="capability-tab"
            data-capability="data"
            aria-pressed="false"
          >
            <span className="number mono">05</span>
            <strong>Datos & integraciones</strong>
            <span className="plus">↗</span>
          </button>
          <button
            className="capability-tab"
            data-capability="ai"
            aria-pressed="false"
          >
            <span className="number mono">06</span>
            <strong>IA aplicada</strong>
            <span className="plus">↗</span>
          </button>
          <button
            className="capability-tab"
            data-capability="leadership"
            aria-pressed="false"
          >
            <span className="number mono">07</span>
            <strong>Liderazgo técnico</strong>
            <span className="plus">↗</span>
          </button>
        </div>
        <article className="capability-detail reveal" aria-live="polite">
          <div className="detail-index mono" id="capabilityIndex">
            AREA 01 / 07
          </div>
          <h3 id="capabilityTitle">Análisis & arquitectura</h3>
          <p id="capabilityDescription">
            Traduzco necesidades de negocio en soluciones técnicas. Participo en
            relevamientos, análisis funcional y técnico, modelado de datos y
            definición de estructuras que puedan evolucionar sin complejidad
            innecesaria.
          </p>
          <div className="tags" id="capabilityTags">
            <span>ANÁLISIS FUNCIONAL</span>
            <span>DDD-LITE</span>
            <span>MODELADO</span>
            <span>YAGNI</span>
          </div>
          <div className="detail-footer mono">
            <span>CONNECTED DISCIPLINES</span>
            <span id="capabilityConnections">PRODUCT · BACKEND · DATA</span>
          </div>
        </article>
      </div>
    </section>
  );
}
