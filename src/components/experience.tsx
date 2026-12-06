export default function Experience() {
  return (
    <section className="section" id="experiencia">
      <div className="section-header">
        <div className="reveal">
          <span className="section-kicker mono">01 / EXPERIENCIA</span>
          <h2>
            Una trayectoria construida desde{" "}
            <span style={{ color: "var(--accent)" }}>distintas capas.</span>
          </h2>
        </div>
        <p className="reveal">
          Del desarrollo full stack al liderazgo técnico. Experiencia en
          consultoría, productos web y mobile, integraciones y soluciones
          aplicadas a necesidades reales.
        </p>
      </div>
      <div className="experience-list">
        <article className="experience-item reveal">
          <span className="experience-number mono">01</span>
          <div className="experience-role">
            <h3>Tech Lead</h3>
            <p>Rolling Code Studio</p>
          </div>
          <p className="experience-description">
            Coordinación técnica de proyectos, análisis funcional y técnico,
            estimaciones, planificación, decisiones de arquitectura, revisiones
            de código y acompañamiento de entregas.
          </p>
          <span className="experience-arrow">↗</span>
        </article>
        <article className="experience-item reveal">
          <span className="experience-number mono">02</span>
          <div className="experience-role">
            <h3>Full Stack Development</h3>
            <p>Web applications & APIs</p>
          </div>
          <p className="experience-description">
            Diseño y desarrollo de aplicaciones completas. Trabajo con
            interfaces, servicios, APIs, bases de datos e integraciones, desde
            el relevamiento hasta la puesta en producción.
          </p>
          <span className="experience-arrow">↗</span>
        </article>
        <article className="experience-item reveal">
          <span className="experience-number mono">03</span>
          <div className="experience-role">
            <h3>Mobile Development</h3>
            <p>Android & iOS</p>
          </div>
          <p className="experience-description">
            Desarrollo y mantenimiento de aplicaciones móviles, integración con
            capacidades nativas, notificaciones y preparación de versiones para
            publicación en tiendas.
          </p>
          <span className="experience-arrow">↗</span>
        </article>
        <article className="experience-item reveal">
          <span className="experience-number mono">04</span>
          <div className="experience-role">
            <h3>IA, datos y automatización</h3>
            <p>Applied AI & Data</p>
          </div>
          <p className="experience-description">
            Integración de LLM, RAG y agentes personalizados; experiencias con
            visión por computadora y construcción de procesos ETL/ELT para
            conectar y aprovechar información.
          </p>
          <span className="experience-arrow">↗</span>
        </article>
      </div>
    </section>
  );
}
