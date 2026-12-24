export default function Proyects() {
  return (
    <section className="section" id="proyectos">
      <div className="section-header">
        <div className="reveal">
          <span className="section-kicker mono">03 / PROYECTOS</span>
          <h2>
            Problemas reales.
            <br />
            <span style={{ color: 'var(--accent)' }}>Casos concretos.</span>
          </h2>
        </div>
        <p className="reveal">
          Una selección de dominios y desafíos en los que participé. Cada caso
          representa distintas decisiones de producto, arquitectura e
          implementación.
        </p>
      </div>
      <div className="projects-grid">
        <article
          className="project-card reveal"
          data-project-id="industrial_operations"
        >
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
              Sistema web para seguimiento operativo en planta. Integra fuentes
              de datos y automatiza procesos con Node-RED.{' '}
            </p>
          </div>
          <div className="project-footer">
            <span>Next.js</span>
            <span>Prisma</span>
            <span>SQL Server</span>
            <span>Node-RED</span>
          </div>
        </article>
        <article
          className="project-card reveal delay-1"
          data-project-id="service_billing"
        >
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
              Aplicación de gestión de clientes, servicios, órdenes de trabajo y
              facturación.{' '}
            </p>
          </div>
          <div className="project-footer">
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>Prisma</span>
            <span>PostgreSQL</span>
          </div>
        </article>
        <article className="project-card reveal" data-project-id="ai_assistant">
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
              Proyecto interno: asistente conversacional con buscador RAG, OCR
              para leer documentos y un modelo de audio para consultas por voz.
            </p>
          </div>
          <div className="project-footer">
            <span>Python</span>
            <span>FastAPI</span>
            <span>MongoDB</span>
            <span>RAG</span>
            <span>OCR</span>
          </div>
        </article>
        <article
          className="project-card reveal delay-1"
          data-project-id="mobile_apps"
        >
          <div>
            <div className="project-head mono">
              <span>CASE / 004</span>
              <span>MOBILE DELIVERY</span>
            </div>
            <div className="project-symbol">
              <span>04</span>
            </div>
            <h3>Más de 15 apps publicadas en tiendas</h3>
            <p>
              Aplicaciones para Google Play y App Store con notificaciones,
              funciones nativas del dispositivo y Firebase.
            </p>
          </div>
          <div className="project-footer">
            <span>Ionic</span>
            <span>Angular</span>
            <span>Capacitor</span>
            <span>Firebase</span>
            <span>Expo</span>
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
