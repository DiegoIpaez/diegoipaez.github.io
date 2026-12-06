export default function Contact() {
  return (
    <section className="contact-section" id="contacto">
      <div className="contact-block reveal">
        <div>
          <span className="section-kicker mono">05 / CONTACTO</span>
          <h2>
            Construyamos algo <span>que conecte.</span>
          </h2>
        </div>
        <div className="contact-side">
          <p>
            Estoy abierto a conversar sobre desafíos técnicos, desarrollo de
            productos y equipos que necesiten conectar visión de negocio con
            ejecución.
          </p>
          <div className="contact-actions" id="contactActions">
            <a className="button primary" id="emailLink" href="#">
              Hablemos <span className="arrow">↗</span>
            </a>
          </div>
          <div className="contact-links" id="socialLinks"></div>
        </div>
      </div>
    </section>
  );
}
