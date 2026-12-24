'use client';

import { useState } from 'react';
import { track, type SocialPlatform } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';
import { PROFILE } from '@/utils/constants/profile.constant';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const socialLinks: {
    href: string;
    label: string;
    platform: SocialPlatform;
  }[] = [
    PROFILE.linkedin
      ? {
          href: PROFILE.linkedin,
          label: 'LinkedIn ↗',
          platform: 'linkedin' as const,
        }
      : null,
    PROFILE.github
      ? { href: PROFILE.github, label: 'GitHub ↗', platform: 'github' as const }
      : null,
  ].filter((link) => link !== null);

  async function copyEmail() {
    if (!PROFILE.email) return;
    track(TRACK_EVENTS.CONTACT_CLICK, {
      contact_method: 'email_copy',
      cta_location: 'contact',
    });
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      setCopied(false);
      window.prompt('Copiá el email:', PROFILE.email);
    }
  }

  return (
    <section className="contact-section" id="contacto">
      <div className="contact-block reveal">
        <div>
          <span className="section-kicker mono">05 / CONTACTO</span>
          <h2>
            Construyamos algo <span>que conecte.</span>
          </h2>
        </div>
        <div className="contact-side">
          <p>
            Busco proyectos freelance o sumarme a una consultora como Full Stack
            Developer o Tech Lead. Remoto, híbrido o presencial (me puedo
            reubicar). Escribime.
          </p>
          <div className="contact-actions" id="contactActions">
            {PROFILE.email ? (
              <>
                <a
                  className="button primary"
                  id="emailLink"
                  href={`mailto:${PROFILE.email}`}
                  onClick={() =>
                    track(TRACK_EVENTS.CONTACT_CLICK, {
                      contact_method: 'email_link',
                      cta_location: 'contact',
                    })
                  }
                >
                  Hablemos <span className="arrow">↗</span>
                </a>
                <button
                  className="button"
                  id="copyEmail"
                  type="button"
                  onClick={copyEmail}
                >
                  {copied ? 'Copiado' : 'Copiar email'}
                </button>
              </>
            ) : null}
          </div>
          {socialLinks.length > 0 ? (
            <div className="contact-links" id="socialLinks">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    track(TRACK_EVENTS.SOCIAL_CLICK, {
                      platform: link.platform,
                      cta_location: 'contact',
                    })
                  }
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
