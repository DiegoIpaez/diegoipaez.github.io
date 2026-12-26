import { ArrowUpRight } from 'lucide-react';
import { BadgeList } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Section, SectionHeader } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';

type Project = {
  id: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  repoUrl?: string;
};

/** `id` is sent to analytics, see `docs/analytics.md`. */
const PROJECTS: Project[] = [
  {
    id: 'industrial_operations',
    category: 'INDUSTRIAL SYSTEMS',
    title: 'Operaciones y gestión industrial',
    description:
      'Sistema web para seguimiento operativo en planta. Integra fuentes de datos y automatiza procesos con Node-RED.',
    stack: ['Next.js', 'Prisma', 'SQL Server', 'Node-RED'],
  },
  {
    id: 'service_billing',
    category: 'BUSINESS MANAGEMENT',
    title: 'Gestión de servicios y facturación',
    description:
      'Aplicación de gestión de clientes, servicios, órdenes de trabajo y facturación.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
  },
  {
    id: 'ai_assistant',
    category: 'ARTIFICIAL INTELLIGENCE',
    title: 'Asistente de conocimiento con IA',
    description:
      'Proyecto interno: asistente conversacional con buscador RAG, OCR para leer documentos y un modelo de audio para consultas por voz.',
    stack: ['Python', 'FastAPI', 'MongoDB', 'RAG', 'OCR'],
  },
  {
    id: 'mobile_apps',
    category: 'MOBILE DELIVERY',
    title: 'Más de 15 apps publicadas en tiendas',
    description:
      'Aplicaciones para Google Play y App Store con notificaciones, funciones nativas del dispositivo y Firebase.',
    stack: ['Ionic', 'Angular', 'Capacitor', 'Firebase', 'Expo'],
  },
  {
    id: 'pr_review_pulse',
    category: 'OPEN SOURCE',
    title: 'PR Review Pulse',
    description:
      'Dashboard de métricas de Pull Requests en tiempo real mediante webhooks de GitHub: tiempos de review, tasa de merge y ciclo de vida de los PRs.',
    stack: ['Next.js', 'React Query', 'Tailwind CSS', 'Bun'],
    repoUrl: 'https://github.com/DiegoIpaez/pr-review-pulse',
  },
  {
    id: 'nba_analytics',
    category: 'DATA ENGINEERING',
    title: 'NBA Analytics Lakehouse',
    description:
      'Arquitectura lakehouse con ETL automatizado hacia un data warehouse en PostgreSQL, modelado con dbt, orquestación con Airflow y dashboards en Superset.',
    stack: ['Python', 'PostgreSQL', 'dbt', 'Airflow', 'Superset', 'Docker'],
    repoUrl: 'https://github.com/DiegoIpaez/nba-analytics-lakehouse',
  },
];

export default function Proyects() {
  return (
    <Section id="proyectos">
      <SectionHeader
        label="03 / PROYECTOS"
        title={
          <>
            Problemas reales.
            <br />
          </>
        }
        highlight="Casos concretos."
        description="Una selección de dominios y desafíos en los que participé. Cada caso representa distintas decisiones de producto, arquitectura e implementación."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <Card
            key={project.id}
            data-project-id={project.id}
            className="reveal flex flex-col"
          >
            <div className="flex justify-between gap-3">
              <Eyebrow>{`CASE / ${String(index + 1).padStart(3, '0')}`}</Eyebrow>
              <Eyebrow className="text-right">{project.category}</Eyebrow>
            </div>
            <div className="my-6 grid size-12 place-items-center rounded-md border font-heading text-lg font-medium text-primary-text">
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="text-2xl font-semibold">{project.title}</h3>
            <p className="mt-3 mb-6 text-foreground-secondary">
              {project.description}
            </p>
            <BadgeList items={project.stack} className="mt-auto" />
            {project.repoUrl ? (
              <TextLink
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver código de ${project.title} en GitHub`}
                className="mt-4 self-start"
              >
                Ver código <ArrowUpRight aria-hidden="true" size={16} />
              </TextLink>
            ) : null}
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-foreground-muted">
        Los casos se describen sin información confidencial de clientes o
        productos.
      </p>
    </Section>
  );
}
