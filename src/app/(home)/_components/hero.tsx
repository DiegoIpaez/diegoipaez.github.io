'use client';

import { track, type SocialPlatform } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';
import { PROFILE } from '@/utils/constants/profile.constant';
import {
  CAPABILITIES,
  type CapabilityKey,
} from '@/utils/constants/capabilities.constant';
import { BackgroundBeamsWithCollision } from '@/components/ui/background-beams-with-collision';

type Props = {
  onSelectCapability: (key: CapabilityKey) => void;
};

export default function Hero({ onSelectCapability }: Props) {
  const links: { href: string; label: string; platform: SocialPlatform }[] = [
    PROFILE.github
      ? { href: PROFILE.github, label: 'GitHub ↗', platform: 'github' as const }
      : null,
    PROFILE.linkedin
      ? {
          href: PROFILE.linkedin,
          label: 'LinkedIn ↗',
          platform: 'linkedin' as const,
        }
      : null,
  ].filter((link) => link !== null);

  function activateNode(key: string) {
    const isLeadership = key === 'leadership';
    if (!isLeadership && !(key in CAPABILITIES)) return;
    if (isLeadership) {
      track(TRACK_EVENTS.NAVIGATION_CLICK, {
        section_id: 'enfoque',
        cta_location: 'hero_map',
      });
    } else {
      const capability = key as CapabilityKey;
      onSelectCapability(capability);
      track(TRACK_EVENTS.CAPABILITY_SELECT, {
        capability,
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

  function nodeProps(key: string, label: string) {
    return {
      className: 'map-node',
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': label,
      onClick: () => activateNode(key),
      onKeyDown: (event: React.KeyboardEvent<SVGGElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activateNode(key);
        }
      },
    };
  }

  return (
    <BackgroundBeamsWithCollision>
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="hero-location mono">Tucumán, Argentina</div>
          <h1>
            <span>Diego</span>
            <span className="surname">Paez.</span>
          </h1>
          <p className="hero-role">Full Stack Developer · Tech Lead</p>
          <p className="hero-availability mono">
            Abierto a freelance y consultoras · Remoto, híbrido o reubicación
          </p>
          <p className="hero-intro">
            Más de 4 años de experiencia en consultoría de software,
            desarrollando sistemas web, móviles y de inteligencia artificial
            para clientes de distintas industrias.
          </p>
          <div className="hero-actions">
            <a
              className="button primary"
              href="#experiencia"
              onClick={() =>
                track(TRACK_EVENTS.NAVIGATION_CLICK, {
                  section_id: 'experiencia',
                  cta_location: 'hero',
                })
              }
            >
              Ver experiencia <span className="arrow">↘</span>
            </a>
            <a
              className="button"
              href="#proyectos"
              onClick={() =>
                track(TRACK_EVENTS.NAVIGATION_CLICK, {
                  section_id: 'proyectos',
                  cta_location: 'hero',
                })
              }
            >
              Proyectos <span className="arrow">↗</span>
            </a>
            <a
              className="button"
              href="/assets/documents/cv-diego-ivan-paez.pdf"
              download
              onClick={() =>
                track(TRACK_EVENTS.CV_DOWNLOAD, { cta_location: 'hero' })
              }
            >
              Descargar CV <span className="arrow">↓</span>
            </a>
          </div>
          {links.length > 0 ? (
            <div className="hero-links" id="heroLinks">
              {links.map((link) => (
                <a
                  key={link.href}
                  className="text-link"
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
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div
          className="hero-visual"
          id="heroVisual"
          aria-label="Visualización interactiva de relaciones entre áreas de desarrollo"
        >
          <div className="visual-grid"></div>
          <span className="visual-note top mono">SYSTEM MAP / 001</span>
          <div className="system-map">
            <svg
              viewBox="0 0 500 460"
              role="img"
              aria-label="Backend, frontend, datos, mobile e IA alrededor de arquitectura y liderazgo técnico"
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
                {...nodeProps(
                  'architecture',
                  'Explorar análisis y arquitectura'
                )}
              >
                <circle cx="250" cy="75" r="22" />
                <circle className="core" cx="250" cy="75" r="4" />
                <text x="250" y="42" textAnchor="middle">
                  ARCHITECTURE
                </text>
              </g>
              <g {...nodeProps('backend', 'Explorar backend y frontend')}>
                <circle cx="410" cy="145" r="20" />
                <circle className="core" cx="410" cy="145" r="4" />
                <text x="441" y="149">
                  BACKEND
                </text>
              </g>
              <g {...nodeProps('backend', 'Explorar backend y frontend')}>
                <circle cx="415" cy="330" r="20" />
                <circle className="core" cx="415" cy="330" r="4" />
                <text x="446" y="334">
                  FRONTEND
                </text>
              </g>
              <g {...nodeProps('mobile', 'Explorar desarrollo mobile')}>
                <circle cx="250" cy="390" r="20" />
                <circle className="core" cx="250" cy="390" r="4" />
                <text x="250" y="430" textAnchor="middle">
                  MOBILE
                </text>
              </g>
              <g {...nodeProps('data', 'Explorar datos e IA')}>
                <circle cx="83" cy="330" r="20" />
                <circle className="core" cx="83" cy="330" r="4" />
                <text x="52" y="334" textAnchor="end">
                  DATA
                </text>
              </g>
              <g {...nodeProps('data', 'Explorar datos e IA')}>
                <circle cx="88" cy="145" r="20" />
                <circle className="core" cx="88" cy="145" r="4" />
                <text x="58" y="149" textAnchor="end">
                  AI / ML
                </text>
              </g>
              <g
                {...nodeProps(
                  'leadership',
                  'Explorar forma de trabajo y liderazgo técnico'
                )}
              >
                <circle cx="150" cy="52" r="13" />
                <circle className="core" cx="150" cy="52" r="3" />
                <text x="108" y="25" textAnchor="middle">
                  LEADERSHIP
                </text>
              </g>
              <g {...nodeProps('data', 'Explorar datos, IA e integraciones')}>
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
      </section>
    </BackgroundBeamsWithCollision>
  );
}
