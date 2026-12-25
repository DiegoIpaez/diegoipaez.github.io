import { BadgeList } from '@/components/ui/badge';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Section, SectionHeader } from '@/components/ui/section';

const STEPS = [
  {
    label: '01 / DISCOVER',
    title: 'Relevar',
    description: 'Entender negocio, actores, reglas y objetivos.',
  },
  {
    label: '02 / DESIGN',
    title: 'Diseñar',
    description:
      'Definir responsabilidades, arquitectura, datos e integraciones.',
  },
  {
    label: '03 / BUILD',
    title: 'Construir',
    description: 'Desarrollar, revisar y coordinar entregas.',
  },
  {
    label: '04 / EVOLVE',
    title: 'Evolucionar',
    description: 'Mantener y mejorar sin agregar complejidad que no aporta.',
  },
];

const LEADERSHIP_TAGS = [
  'TEAM COORDINATION',
  'TECHNICAL DECISIONS',
  'CODE REVIEW',
  'CI / CD',
  'PRODUCT DELIVERY',
  'PAIR PROGRAMMING Y ACOMPAÑAMIENTO',
];

export default function Approach() {
  return (
    <Section id="enfoque">
      <SectionHeader
        label="04 / FORMA DE TRABAJO"
        title="De la complejidad a"
        highlight="la claridad."
        description="Liderar no es alejarse del código. Es entender el contexto, dar dirección y facilitar que las decisiones del equipo tengan sentido para el producto."
      />
      <div className="grid gap-8 border-y py-8 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <article key={step.label} className="reveal">
            <Eyebrow highlighted>{step.label}</Eyebrow>
            <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-foreground-secondary">{step.description}</p>
          </article>
        ))}
      </div>
      <div className="reveal mt-10 grid gap-6 md:mt-12 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <h3 className="text-3xl font-semibold">
          Visión global.
          <br />
          <span className="text-primary-text">Criterio técnico.</span>
        </h3>
        <div className="max-w-reading">
          <p className="text-foreground-secondary">
            Combino coordinación y ejecución: planificación, estimaciones,
            análisis funcional y técnico, definición de soluciones, revisiones
            de código y acompañamiento de despliegues. Busco que las decisiones
            sean comprensibles para el equipo y sostenibles para el producto.
          </p>
          <BadgeList items={LEADERSHIP_TAGS} className="mt-6" />
        </div>
      </div>
    </Section>
  );
}
