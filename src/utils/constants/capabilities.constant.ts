export type CapabilityKey =
  | "architecture"
  | "backend"
  | "frontend"
  | "mobile"
  | "data"
  | "ai"
  | "leadership";

export type Capability = {
  title: string;
  description: string;
  tags: string[];
  connections: string;
};

export const CAPABILITY_ORDER: CapabilityKey[] = [
  "architecture",
  "backend",
  "frontend",
  "mobile",
  "data",
  "ai",
  "leadership",
];

export const CAPABILITIES: Record<CapabilityKey, Capability> = {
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
