'use client';

import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/eyebrow';
import { TextLink } from '@/components/ui/text-link';
import { track, type SocialPlatform } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';
import { PROFILE } from '@/utils/constants/profile.constant';
import type { CapabilityKey } from '@/utils/constants/capabilities.constant';

type Props = {
  onSelectCapability: (key: CapabilityKey) => void;
};

type MapNode = {
  key: CapabilityKey | 'leadership';
  text: string;
  label: string;
  position: { x: number; y: number };
  radius: number;
  textY: number;
};

const MAP_NODES: MapNode[] = [
  {
    key: 'architecture',
    text: 'ARCHITECTURE',
    label: 'Explorar análisis y arquitectura',
    position: { x: 250, y: 75 },
    radius: 22,
    textY: 40,
  },
  {
    key: 'backend',
    text: 'BACKEND',
    label: 'Explorar backend y frontend',
    position: { x: 410, y: 145 },
    radius: 20,
    textY: 186,
  },
  {
    key: 'backend',
    text: 'FRONTEND',
    label: 'Explorar backend y frontend',
    position: { x: 415, y: 330 },
    radius: 20,
    textY: 371,
  },
  {
    key: 'mobile',
    text: 'MOBILE',
    label: 'Explorar desarrollo mobile',
    position: { x: 250, y: 390 },
    radius: 20,
    textY: 431,
  },
  {
    key: 'data',
    text: 'DATA',
    label: 'Explorar datos e IA',
    position: { x: 83, y: 330 },
    radius: 20,
    textY: 371,
  },
  {
    key: 'data',
    text: 'AI / ML',
    label: 'Explorar datos e IA',
    position: { x: 88, y: 145 },
    radius: 20,
    textY: 186,
  },
  {
    key: 'leadership',
    text: 'LEADERSHIP',
    label: 'Explorar forma de trabajo y liderazgo técnico',
    position: { x: 130, y: 52 },
    radius: 13,
    textY: 26,
  },
  {
    key: 'data',
    text: 'INTEGRATIONS',
    label: 'Explorar datos, IA e integraciones',
    position: { x: 355, y: 410 },
    radius: 13,
    textY: 444,
  },
];

export default function Hero({ onSelectCapability }: Props) {
  const links: { href: string; label: string; platform: SocialPlatform }[] = [
    PROFILE.github
      ? { href: PROFILE.github, label: 'GitHub', platform: 'github' as const }
      : null,
    PROFILE.linkedin
      ? {
          href: PROFILE.linkedin,
          label: 'LinkedIn',
          platform: 'linkedin' as const,
        }
      : null,
  ].filter((link) => link !== null);

  function activateNode(key: MapNode['key']) {
    const isLeadership = key === 'leadership';
    if (isLeadership) {
      track(TRACK_EVENTS.NAVIGATION_CLICK, {
        section_id: 'enfoque',
        cta_location: 'hero_map',
      });
    } else {
      onSelectCapability(key);
      track(TRACK_EVENTS.CAPABILITY_SELECT, {
        capability: key,
        cta_location: 'hero_map',
      });
    }
    const target = document.getElementById(
      isLeadership ? 'enfoque' : 'capacidades'
    );
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  return (
    <section
      id="inicio"
      className="grid items-center gap-12 py-16 lg:min-h-svh lg:grid-cols-2 lg:pb-24"
    >
      <div className="animate-entrance">
        <Eyebrow className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-primary"
          ></span>
          Tucumán, Argentina
        </Eyebrow>
        <h1 className="mt-6 text-6xl font-bold">
          <span className="block">Diego</span>
          <span className="block text-primary-text">Paez.</span>
        </h1>
        <p className="mt-6 font-heading text-xl font-medium">
          Full Stack Developer · Tech Lead
        </p>
        <p className="mt-2 text-sm font-medium text-foreground-muted">
          Abierto a freelance y consultoras · Remoto, híbrido o reubicación
        </p>
        <p className="mt-6 max-w-reading text-lg text-foreground-secondary">
          Más de 4 años de experiencia en consultoría de software, desarrollando
          sistemas web, móviles y de inteligencia artificial para clientes de
          distintas industrias.
        </p>
        <div className="mt-8 flex flex-wrap gap-3" data-mascot-avoid>
          <ButtonLink
            href="#experiencia"
            onClick={() =>
              track(TRACK_EVENTS.NAVIGATION_CLICK, {
                section_id: 'experiencia',
                cta_location: 'hero',
              })
            }
          >
            Ver experiencia <ArrowDown aria-hidden="true" size={18} />
          </ButtonLink>
          <ButtonLink
            variant="secondary"
            href="#proyectos"
            onClick={() =>
              track(TRACK_EVENTS.NAVIGATION_CLICK, {
                section_id: 'proyectos',
                cta_location: 'hero',
              })
            }
          >
            Proyectos <ArrowDown aria-hidden="true" size={18} />
          </ButtonLink>
          <ButtonLink
            variant="secondary"
            href="/assets/documents/cv-diego-ivan-paez.pdf"
            download
            onClick={() =>
              track(TRACK_EVENTS.CV_DOWNLOAD, { cta_location: 'hero' })
            }
          >
            Descargar CV <Download aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        {links.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-6">
            {links.map((link) => (
              <TextLink
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  track(TRACK_EVENTS.SOCIAL_CLICK, {
                    platform: link.platform,
                    cta_location: 'hero',
                  })
                }
              >
                {link.label} <ArrowUpRight aria-hidden="true" size={16} />
              </TextLink>
            ))}
          </div>
        ) : null}
      </div>
      <SystemMap onActivate={activateNode} />
    </section>
  );
}

function SystemMap({
  onActivate,
}: {
  onActivate: (key: MapNode['key']) => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col">
      <Eyebrow>SYSTEM MAP / 001</Eyebrow>
      <svg
        viewBox="0 0 500 460"
        role="group"
        aria-label="Backend, frontend, datos, mobile e IA alrededor de arquitectura y liderazgo técnico"
        className="my-4 w-full overflow-visible"
      >
        <circle
          cx="250"
          cy="230"
          r="195"
          className="fill-none stroke-border-subtle"
        />
        <path
          className="fill-none stroke-border-strong"
          strokeDasharray="4 7"
          d="M250 220 L250 75 M250 220 L410 145 M250 220 L415 330 M250 220 L250 390 M250 220 L83 330 M250 220 L88 145 M250 220 L130 52 M250 220 L355 410"
        />
        <path
          className="fill-none stroke-border"
          strokeDasharray="4 7"
          d="M88 145 L130 52 L250 75 L355 410 L415 330"
        />
        {MAP_NODES.map(({ key, text, label, position, radius, textY }) => (
          <g
            key={text}
            className="group cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`${text}: ${label}`}
            onClick={() => onActivate(key)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onActivate(key);
              }
            }}
          >
            {/* Keeps the touch area at 44px when the map shrinks on mobile. */}
            <circle
              cx={position.x}
              cy={position.y}
              r="34"
              className="fill-transparent"
            />
            <circle
              cx={position.x}
              cy={position.y}
              r={radius}
              className="fill-surface stroke-primary transition-colors duration-(--duration-base) group-hover:fill-surface-hover"
            />
            <circle
              cx={position.x}
              cy={position.y}
              r="4"
              className="fill-primary"
            />
            <text
              x={position.x}
              y={textY}
              textAnchor="middle"
              className="fill-foreground-secondary stroke-background stroke-4 text-xl font-medium [paint-order:stroke] md:text-sm"
            >
              {text}
            </text>
          </g>
        ))}
        <rect
          x="177"
          y="190"
          width="146"
          height="60"
          rx="8"
          className="fill-foreground"
        />
        <text
          textAnchor="middle"
          className="fill-foreground-inverted font-heading text-xl font-semibold md:text-base"
        >
          <tspan x="250" y="216">
            SYSTEM
          </tspan>
          <tspan x="250" y="237">
            THINKING
          </tspan>
        </text>
      </svg>
      <Eyebrow className="text-right">ANALYZE · CONNECT · BUILD</Eyebrow>
    </div>
  );
}
