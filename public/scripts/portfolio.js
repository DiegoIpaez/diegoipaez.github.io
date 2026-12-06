// Datos que se completan al definir los canales públicos del portfolio.
const PROFILE = { email: "", linkedin: "", github: "" };
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#year").textContent = new Date().getFullYear();

// Social links are omitted until real URLs are provided.
const linkMarkup = [];
if (PROFILE.github)
  linkMarkup.push(
    `<a class="text-link" href="${PROFILE.github}" target="_blank" rel="noreferrer">GitHub ↗</a>`,
  );
if (PROFILE.linkedin)
  linkMarkup.push(
    `<a class="text-link" href="${PROFILE.linkedin}" target="_blank" rel="noreferrer">LinkedIn ↗</a>`,
  );
$("#heroLinks").innerHTML = linkMarkup.join("");
if (!linkMarkup.length) $("#heroLinks").hidden = true;
if (PROFILE.email) {
  $("#emailLink").href = `mailto:${PROFILE.email}`;
  $("#contactActions").insertAdjacentHTML(
    "beforeend",
    `<button class="button" id="copyEmail" type="button">Copiar email</button>`,
  );
  $("#copyEmail").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      $("#copyEmail").textContent = "Copiado";
    } catch {
      $("#copyEmail").textContent = PROFILE.email;
    }
  });
} else {
  $("#emailLink").hidden = true;
}
const social = [];
if (PROFILE.linkedin)
  social.push(
    `<a href="${PROFILE.linkedin}" target="_blank" rel="noreferrer">LinkedIn ↗</a>`,
  );
if (PROFILE.github)
  social.push(
    `<a href="${PROFILE.github}" target="_blank" rel="noreferrer">GitHub ↗</a>`,
  );
$("#socialLinks").innerHTML = social.join("");
if (!social.length) $("#socialLinks").hidden = true;

// Lightweight interactive neural field contained to the hero.
function initNetwork() {
  const canvas = $("#neural-canvas"),
    visual = $("#heroVisual"),
    ctx = canvas.getContext("2d");
  if (!ctx || reducedMotion) return;
  let width = 0,
    height = 0,
    points = [],
    pointer = { x: -1000, y: -1000 };
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  function resize() {
    const rect = visual.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    points = Array.from(
      { length: Math.min(32, Math.max(18, Math.floor(width / 16))) },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }),
    );
  }
  visual.addEventListener(
    "pointermove",
    (e) => {
      const r = visual.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    },
    { passive: true },
  );
  visual.addEventListener("pointerleave", () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });
  function draw() {
    ctx.clearRect(0, 0, width, height);
    points.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      const dx = p.x - pointer.x,
        dy = p.y - pointer.y,
        dist = Math.hypot(dx, dy);
      if (dist < 100 && dist > 0) {
        p.x += (dx / dist) * 0.15;
        p.y += (dy / dist) * 0.15;
      }
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j],
          d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(40,89,232,${(1 - d / 100) * 0.12})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(40,89,232,.28)";
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  resize();
  draw();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(visual);
  else addEventListener("resize", resize);
}
initNetwork();

// Capability selector: update the detail panel when a discipline is selected.
const CAPABILITIES = {
  architecture: {
    title: "Análisis & arquitectura",
    description:
      "Traduzco necesidades de negocio en soluciones técnicas. Participo en relevamientos, análisis funcional y técnico, modelado de datos y definición de estructuras que puedan evolucionar sin complejidad innecesaria.",
    tags: [
      "ANÁLISIS FUNCIONAL",
      "DDD-LITE",
      "MODELADO",
      "YAGNI",
      "DISEÑO TÉCNICO",
    ],
    connections: "PRODUCT · BACKEND · DATA",
  },
  backend: {
    title: "Backend engineering",
    description:
      "Es mi núcleo de desarrollo. Diseño servicios, APIs e integraciones, organizando responsabilidades para mantener reglas de negocio claras y sistemas fáciles de evolucionar.",
    tags: ["NODE.JS", "TYPESCRIPT", "NESTJS", "EXPRESS", "LARAVEL", "FASTAPI"],
    connections: "ARCHITECTURE · DATA · INTEGRATIONS",
  },
  frontend: {
    title: "Frontend development",
    description:
      "Construyo interfaces orientadas al producto, conectadas con servicios y reglas de negocio. Trabajo con aplicaciones web y soluciones full stack, priorizando consistencia y mantenibilidad.",
    tags: [
      "REACT",
      "NEXT.JS",
      "ANGULAR",
      "TYPESCRIPT",
      "HTML / CSS",
      "TANSTACK",
    ],
    connections: "PRODUCT · BACKEND · UX",
  },
  mobile: {
    title: "Mobile applications",
    description:
      "Desarrollo y mantengo aplicaciones móviles híbridas. Trabajo con capacidades del dispositivo, integraciones, notificaciones y procesos de preparación y publicación en tiendas.",
    tags: [
      "IONIC",
      "ANGULAR",
      "CAPACITOR",
      "REACT NATIVE",
      "FIREBASE",
      "ANDROID / IOS",
    ],
    connections: "FRONTEND · APIS · DELIVERY",
  },
  data: {
    title: "Datos & integraciones",
    description:
      "Modelo información y conecto sistemas. Trabajo con bases relacionales y documentales, procesos ETL/ELT, colas, caché, webhooks y servicios externos.",
    tags: [
      "POSTGRESQL",
      "SQL SERVER",
      "MYSQL",
      "MONGODB",
      "REDIS",
      "RABBITMQ",
      "ETL / ELT",
    ],
    connections: "BACKEND · ARCHITECTURE · AI",
  },
  ai: {
    title: "IA aplicada",
    description:
      "Integro modelos y servicios de IA en productos concretos: recuperación aumentada por generación, asistentes con contexto, agentes personalizados y soluciones de visión por computadora.",
    tags: [
      "RAG",
      "LLM",
      "EMBEDDINGS",
      "COMPUTER VISION",
      "AI AGENTS",
      "PYTHON",
    ],
    connections: "DATA · BACKEND · PRODUCT",
  },
  leadership: {
    title: "Liderazgo técnico",
    description:
      "Coordino trabajo entre proyectos y equipos, participo en estimaciones y planificación, reviso soluciones y acompaño la entrega. Mantengo una mirada técnica sin perder el contexto del producto.",
    tags: [
      "TEAM COORDINATION",
      "PLANNING",
      "CODE REVIEW",
      "CI / CD",
      "DELIVERY",
      "MENTORING",
    ],
    connections: "PEOPLE · PRODUCT · ARCHITECTURE",
  },
};
function selectCapability(key) {
  const item = CAPABILITIES[key];
  if (!item) return;
  $$("[data-capability]").forEach((button) =>
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.capability === key),
    ),
  );
  $("#capabilityIndex").textContent =
    `AREA ${String(Object.keys(CAPABILITIES).indexOf(key) + 1).padStart(2, "0")} / 07`;
  $("#capabilityTitle").textContent = item.title;
  $("#capabilityDescription").textContent = item.description;
  $("#capabilityTags").innerHTML = item.tags
    .map((tag) => `<span>${tag}</span>`)
    .join("");
  $("#capabilityConnections").textContent = item.connections;
}
$$("[data-capability]").forEach((button) =>
  button.addEventListener("click", () =>
    selectCapability(button.dataset.capability),
  ),
);
$$("[data-node]").forEach((node) => {
  const activate = () => {
    const key = node.dataset.node;
    if (CAPABILITIES[key]) {
      selectCapability(key);
      document
        .querySelector("#capacidades")
        .scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };
  node.addEventListener("click", activate);
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
});

// Reveal on scroll.
const reveals = $$(".reveal");
if (reducedMotion || !("IntersectionObserver" in window))
  reveals.forEach((el) => el.classList.add("visible"));
else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
  );
  reveals.forEach((el) => revealObserver.observe(el));
}

// Navigation, progress and active section state.
const header = $(".site-header"),
  navRight = $("#navRight"),
  menuToggle = $("#menuToggle");
menuToggle.addEventListener("click", () => {
  const open = navRight.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
$$(".nav-links a").forEach((link) =>
  link.addEventListener("click", () => {
    navRight.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }),
);
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty(
    "--progress",
    max > 0 ? scrollY / max : 0,
  );
  header.classList.toggle("scrolled", scrollY > 10);
}
addEventListener("scroll", updateScroll, { passive: true });
updateScroll();
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting)
          $$(".nav-links a").forEach((link) =>
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`,
            ),
          );
      }),
    { rootMargin: "-40% 0px -50% 0px" },
  );
  ["experiencia", "capacidades", "proyectos", "enfoque", "contacto"].forEach(
    (id) => sectionObserver.observe(document.getElementById(id)),
  );
}
