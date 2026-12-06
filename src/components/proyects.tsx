export default function Proyects() {
  return (
    <section className="section" id="proyectos">
      <div className="section-header">
        <div className="reveal">
          <span className="section-kicker mono">03 / PROYECTOS</span>
          <h2>
            Problemas reales.
            <br />
            <span style={{ color: "var(--accent)" }}>
              Sistemas en producción.
            </span>
          </h2>
        </div>
        <p className="reveal">
          Una selección de dominios y desafíos en los que participé. Cada caso
          representa distintas decisiones de producto, arquitectura e
          implementación.
        </p>
      </div>
      <div className="projects-grid">
        <article className="project-card reveal">
          <div>
            <div className="project-head mono">
              <span>CASE / 001</span>
              <span>INDUSTRIAL SYSTEMS</span>
            </div>
            <div className="project-symbol">
              <span>01</span>
            </div>
            <h3>Operaciones y gestión industrial</h3>
            <p>
              Sistemas para seguimiento operativo, integración de fuentes de
              datos y automatización de procesos en entornos industriales.
            </p>
          </div>
          <div className="project-footer">
            <span>Next.js</span>
            <span>Prisma</span>
            <span>SQL Server</span>
            <span>Node-RED</span>
          </div>
        </article>
        <article className="project-card reveal delay-1">
          <div>
            <div className="project-head mono">
              <span>CASE / 002</span>
              <span>BUSINESS MANAGEMENT</span>
            </div>
            <div className="project-symbol">
              <span>02</span>
            </div>
            <h3>Gestión de servicios y facturación</h3>
            <p>
              Aplicaciones de gestión con reglas de negocio relacionadas a
              clientes, servicios, facturación y órdenes de trabajo.
            </p>
          </div>
          <div className="project-footer">
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>Prisma</span>
            <span>PostgreSQL</span>
          </div>
        </article>
        <article className="project-card reveal">
          <div>
            <div className="project-head mono">
              <span>CASE / 003</span>
              <span>ARTIFICIAL INTELLIGENCE</span>
            </div>
            <div className="project-symbol">
              <span>03</span>
            </div>
            <h3>Asistente de conocimiento con IA</h3>
            <p>
              API de consulta sobre conocimiento propio, con ingesta de
              información, embeddings y recuperación contextual para respuestas
              fundamentadas.
            </p>
          </div>
          <div className="project-footer">
            <span>Python</span>
            <span>FastAPI</span>
            <span>MongoDB</span>
            <span>RAG</span>
          </div>
        </article>
        <article className="project-card reveal delay-1">
          <div>
            <div className="project-head mono">
              <span>CASE / 004</span>
              <span>MOBILE DELIVERY</span>
            </div>
            <div className="project-symbol">
              <span>04</span>
            </div>
            <h3>Aplicaciones móviles multiplataforma</h3>
            <p>
              Desarrollo y mantenimiento de aplicaciones híbridas, integración
              de capacidades del dispositivo, notificaciones y entregas para
              Android e iOS.
            </p>
          </div>
          <div className="project-footer">
            <span>Ionic</span>
            <span>Angular</span>
            <span>Capacitor</span>
            <span>Firebase</span>
          </div>
        </article>
      </div>
      <p className="project-note mono">
        Los casos se describen sin información confidencial de clientes o
        productos.
      </p>
    </section>
  );
}
