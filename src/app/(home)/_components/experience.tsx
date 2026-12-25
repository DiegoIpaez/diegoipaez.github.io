import { Eyebrow } from '@/components/ui/eyebrow';
import { Section, SectionHeader } from '@/components/ui/section';

const JOBS = [
  {
    role: 'Tech Lead',
    place: 'Rolling Code Studio · 2024 – actualidad',
    description:
      'Lidero un equipo de 5 a 10 personas (desarrollo, QA y diseño). Análisis funcional y técnico, estimaciones, decisiones de arquitectura, code review, pair programming y entregas con CI/CD (GitHub Actions y Jenkins).',
  },
  {
    role: 'Full Stack Developer',
    place: 'Rolling Code Studio · mar 2022 – 2024',
    description:
      'Aplicaciones web con MERN y PERN, luego mobile con Expo e Ionic, con despliegue en Android e iOS. Ya organizaba proyectos y revisaba código, lo que derivó en el rol de lead.',
  },
];

export default function Experience() {
  return (
    <Section id="experiencia">
      <SectionHeader
        label="01 / EXPERIENCIA"
        title="Una trayectoria construida desde"
        highlight="distintas capas."
        description="Consultoría, productos web y mobile, integraciones e IA aplicada."
      />
      <div className="border-t">
        {JOBS.map((job, index) => (
          <article
            key={job.role}
            className="reveal grid gap-3 border-b py-6 last:border-b-0 md:grid-cols-[2rem_2fr_3fr] md:gap-6 md:py-8"
          >
            <Eyebrow className="md:pt-1">
              {String(index + 1).padStart(2, '0')}
            </Eyebrow>
            <div>
              <h3 className="text-2xl font-semibold">{job.role}</h3>
              <p className="mt-2 text-sm font-medium text-primary-text">
                {job.place}
              </p>
            </div>
            <p className="text-foreground-secondary">{job.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
