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
          Consultoría, productos web y mobile, integraciones e IA aplicada.
        </p>
      </div>
      <div className="experience-list">
        <article className="experience-item reveal">
          <span className="experience-number mono">01</span>
          <div className="experience-role">
            <h3>Tech Lead</h3>
            <p>Rolling Code Studio · 2024 – actualidad</p>
          </div>
          <p className="experience-description">
            Lidero un equipo de 5 a 10 personas (desarrollo, QA y diseño).
            Análisis funcional y técnico, estimaciones, decisiones de
            arquitectura, code review, pair programming y entregas con CI/CD
            (GitHub Actions y Jenkins).
          </p>
          <span className="experience-arrow">↗</span>
        </article>
        <article className="experience-item reveal">
          <span className="experience-number mono">02</span>
          <div className="experience-role">
            <h3>Full Stack Developer</h3>
            <p>Rolling Code Studio · mar 2022 – 2024</p>
          </div>
          <p className="experience-description">
            Aplicaciones web con MERN y PERN, luego mobile con Expo e Ionic,
            con despliegue en Android e iOS. Ya organizaba proyectos y revisaba
            código, lo que derivó en el rol de lead.
          </p>
          <span className="experience-arrow">↗</span>
        </article>
      </div>
    </section>
  );
}
