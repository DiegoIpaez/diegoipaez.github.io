export default function Approach() {
  return (
    <section className="section" id="enfoque">
      <div className="section-header">
        <div className="reveal">
          <span className="section-kicker mono">04 / FORMA DE TRABAJO</span>
          <h2>
            De la complejidad a{" "}
            <span style={{ color: "var(--accent)" }}>la claridad.</span>
          </h2>
          <h2>
            De la complejidad a{" "}
            <span style={{ color: "var(--accent)" }}>la claridad.</span>
          </h2>
        </div>
        <p className="reveal">
          Liderar no es alejarse del código. Es entender el contexto, dar
          dirección y facilitar que las decisiones del equipo tengan sentido
          para el producto.
        </p>
      </div>
      <div className="method-grid">
        <article className="method-step reveal">
          <span className="num mono">01 / DISCOVER</span>
          <h3>Relevar</h3>
          <p>
            Entender el negocio, sus actores, reglas, restricciones y objetivos.
          </p>
        </article>
        <article className="method-step reveal delay-1">
          <span className="num mono">02 / DESIGN</span>
          <h3>Diseñar</h3>
          <p>Definir responsabilidades, arquitectura, datos e integraciones.</p>
        </article>
        <article className="method-step reveal delay-2">
          <span className="num mono">03 / BUILD</span>
          <h3>Construir</h3>
          <p>Desarrollar, revisar, validar y coordinar entregas.</p>
        </article>
        <article className="method-step reveal delay-1">
          <span className="num mono">04 / EVOLVE</span>
          <h3>Evolucionar</h3>
          <p>Mantener y mejorar sin sumar complejidad innecesaria.</p>
        </article>
      </div>
      <div className="leadership-note reveal">
        <h3>
          Visión global.
          <br />
          <span style={{ color: "var(--accent)" }}>Criterio técnico.</span>
        </h3>
        <div>
          <p>
            Combino coordinación y ejecución: planificación, estimaciones,
            análisis funcional y técnico, definición de soluciones, revisiones
            de código y acompañamiento de despliegues. Busco que las decisiones
            sean comprensibles para el equipo y sostenibles para el producto.
          </p>
          <div className="leadership-tags">
            <span>TEAM COORDINATION</span>
            <span>TECHNICAL DECISIONS</span>
            <span>CODE REVIEW</span>
            <span>CI / CD</span>
            <span>PRODUCT DELIVERY</span>
            <span>MENTORING</span>
          </div>
        </div>
      </div>
    </section>
  );
}
