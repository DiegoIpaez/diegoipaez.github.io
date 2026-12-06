export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <div className="hero-location mono">Tucumán, Argentina</div>
        <h1>
          <span>Diego</span>
          <span className="surname">Páez.</span>
        </h1>
        <p className="hero-role">Tech Lead · Full Stack Developer</p>
        <div className="hero-status mono">Rolling Code Studio · GMT-3</div>
        <p className="hero-intro">
          Conecto análisis, arquitectura y desarrollo para transformar problemas
          complejos en productos digitales. Trabajo entre backend, web, mobile e
          inteligencia artificial, sin perder de vista el sistema completo.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#experiencia">
            Ver experiencia <span className="arrow">↘</span>
          </a>
          <a className="button" href="#proyectos">
            Proyectos <span className="arrow">↗</span>
          </a>
        </div>
        <div className="hero-links" id="heroLinks"></div>
      </div>
      <div
        className="hero-visual"
        id="heroVisual"
        aria-label="Visualización interactiva de conexiones entre áreas de desarrollo"
      >
        <div className="visual-grid"></div>
        <canvas id="neural-canvas" aria-hidden="true"></canvas>
        <span className="visual-note top mono">SYSTEM MAP / 001</span>
        <div className="system-map">
          <svg
            viewBox="0 0 500 460"
            role="img"
            aria-label="Backend, frontend, datos, mobile e IA conectados a arquitectura y liderazgo"
          >
            <path
              className="map-line"
              d="M250 220 L250 75 M250 220 L410 145 M250 220 L415 330 M250 220 L250 390 M250 220 L83 330 M250 220 L88 145 M250 220 L150 52 M250 220 L355 410"
            />
            <path
              className="map-line"
              d="M88 145 L150 52 L250 75 L355 410 L415 330"
              opacity=".35"
            />
            <g
              className="map-node"
              data-node="architecture"
              role="button"
              tabIndex={0}
              aria-label="Explorar análisis y arquitectura"
            >
              <circle cx="250" cy="75" r="22" />
              <circle className="core" cx="250" cy="75" r="4" />
              <text x="250" y="42" textAnchor="middle">
                ARCHITECTURE
              </text>
            </g>
            <g
              className="map-node"
              data-node="backend"
              role="button"
              tabIndex={0}
              aria-label="Explorar backend engineering"
            >
              <circle cx="410" cy="145" r="20" />
              <circle className="core" cx="410" cy="145" r="4" />
              <text x="441" y="149">
                BACKEND
              </text>
            </g>
            <g
              className="map-node"
              data-node="frontend"
              role="button"
              tabIndex={0}
              aria-label="Explorar frontend development"
            >
              <circle cx="415" cy="330" r="20" />
              <circle className="core" cx="415" cy="330" r="4" />
              <text x="446" y="334">
                FRONTEND
              </text>
            </g>
            <g
              className="map-node"
              data-node="mobile"
              role="button"
              tabIndex={0}
              aria-label="Explorar desarrollo mobile"
            >
              <circle cx="250" cy="390" r="20" />
              <circle className="core" cx="250" cy="390" r="4" />
              <text x="250" y="430" textAnchor="middle">
                MOBILE
              </text>
            </g>
            <g
              className="map-node"
              data-node="data"
              role="button"
              tabIndex={0}
              aria-label="Explorar datos e integraciones"
            >
              <circle cx="83" cy="330" r="20" />
              <circle className="core" cx="83" cy="330" r="4" />
              <text x="52" y="334" textAnchor="end">
                DATA
              </text>
            </g>
            <g
              className="map-node"
              data-node="ai"
              role="button"
              tabIndex={0}
              aria-label="Explorar inteligencia artificial"
            >
              <circle cx="88" cy="145" r="20" />
              <circle className="core" cx="88" cy="145" r="4" />
              <text x="58" y="149" textAnchor="end">
                AI / ML
              </text>
            </g>
            <g
              className="map-node"
              data-node="leadership"
              role="button"
              tabIndex={0}
              aria-label="Explorar liderazgo técnico"
            >
              <circle cx="150" cy="52" r="13" />
              <circle className="core" cx="150" cy="52" r="3" />
              <text x="108" y="25" textAnchor="middle">
                LEADERSHIP
              </text>
            </g>
            <g
              className="map-node"
              data-node="integrations"
              role="button"
              tabIndex={0}
              aria-label="Explorar integraciones"
            >
              <circle cx="355" cy="410" r="13" />
              <circle className="core" cx="355" cy="410" r="3" />
              <text x="399" y="427" textAnchor="middle">
                INTEGRATIONS
              </text>
            </g>
            <g className="map-center">
              <rect x="177" y="190" width="146" height="60" />
              <text x="250" y="215">
                SYSTEM
              </text>
              <text x="250" y="232">
                THINKING
              </text>
            </g>
          </svg>
        </div>
        <span className="visual-note bottom mono">
          ANALYZE · CONNECT · BUILD
        </span>
      </div>
      <div className="hero-scroll mono">SCROLL TO EXPLORE</div>
    </section>
  );
}
