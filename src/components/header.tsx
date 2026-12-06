export default function Header() {
  return (
    <header className="site-header" id="top">
      <div className="shell nav">
        <a className="brand" href="#inicio" aria-label="Diego Páez, inicio">
          <span className="brand-mark">DP.</span>
          <span>Diego Páez</span>
        </a>
        <button
          className="menu-toggle"
          id="menuToggle"
          type="button"
          aria-label="Abrir menú"
          aria-expanded="false"
        >
          <span></span>
          <span></span>
        </button>
        <div className="nav-right" id="navRight">
          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#experiencia">Experiencia</a>
            <a href="#capacidades">Capacidades</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <span className="nav-locale mono" aria-label="Idioma del sitio">
            ES
          </span>
        </div>
      </div>
    </header>
  );
}
