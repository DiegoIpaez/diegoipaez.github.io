export type CapabilityKey =
  | "architecture"
  | "backend"
  | "mobile"
  | "data";

export type Capability = {
  title: string;
  description: string;
  tags: string[];
  connections: string;
};

export const CAPABILITY_ORDER: CapabilityKey[] = [
  "architecture",
  "backend",
  "mobile",
  "data",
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
    title: "Backend y frontend",
    description:
      "Es mi núcleo de desarrollo. Diseño servicios, APIs e integraciones, organizando responsabilidades para mantener reglas de negocio claras y sistemas fáciles de evolucionar. Construyo interfaces orientadas al producto, integradas con servicios y reglas de negocio, priorizando consistencia y mantenibilidad.",
    tags: [
      "NODE.JS",
      "TYPESCRIPT",
      "NESTJS",
      "EXPRESS",
      "LARAVEL",
      "FASTAPI",
      "REACT",
      "NEXT.JS",
      "ANGULAR",
      "HTML / CSS",
      "TANSTACK",
    ],
    connections: "PRODUCT · UX · DATA",
  },
  mobile: {
    title: "Mobile",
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
    title: "Datos e IA",
    description:
      "Modelo información e integro sistemas. Trabajo con bases relacionales y documentales, procesos ETL/ELT, colas, caché, webhooks y servicios externos. Integro modelos y servicios de IA en productos concretos: recuperación aumentada por generación, asistentes con contexto, agentes personalizados y soluciones de visión por computadora.",
    tags: [
      "POSTGRESQL",
      "SQL SERVER",
      "MYSQL",
      "MONGODB",
      "REDIS",
      "RABBITMQ",
      "ETL / ELT",
      "RAG",
      "LLM",
      "EMBEDDINGS",
      "COMPUTER VISION",
      "AI AGENTS",
      "PYTHON",
    ],
    connections: "BACKEND · ARCHITECTURE · AI",
  },
};
