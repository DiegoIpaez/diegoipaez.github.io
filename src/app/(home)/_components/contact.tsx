'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Section } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';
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
          label: 'LinkedIn',
          platform: 'linkedin' as const,
        }
      : null,
    PROFILE.github
      ? { href: PROFILE.github, label: 'GitHub', platform: 'github' as const }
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
    <Section id="contacto">
      <div className="reveal grid gap-8 py-6 md:py-12 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-12">
        <div>
          <Eyebrow highlighted className="mb-4 block">
            05 / CONTACTO
          </Eyebrow>
          <h2 className="text-5xl font-bold">
            Construyamos algo{' '}
            <span className="text-primary-text">que conecte.</span>
          </h2>
        </div>
        <div>
          <p className="text-foreground-secondary">
            Busco proyectos freelance o sumarme a una consultora como Full Stack
            Developer o Tech Lead. Remoto, híbrido o presencial (me puedo
            reubicar). Escribime.
          </p>
          {PROFILE.email ? (
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink
                href={`mailto:${PROFILE.email}`}
                onClick={() =>
                  track(TRACK_EVENTS.CONTACT_CLICK, {
                    contact_method: 'email_link',
                    cta_location: 'contact',
                  })
                }
              >
                Hablemos <ArrowUpRight aria-hidden="true" size={18} />
              </ButtonLink>
              <Button variant="secondary" onClick={copyEmail}>
                {copied ? 'Copiado' : 'Copiar email'}
              </Button>
            </div>
          ) : null}
          {socialLinks.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-6">
              {socialLinks.map((link) => (
                <TextLink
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
                  {link.label} <ArrowUpRight aria-hidden="true" size={16} />
                </TextLink>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
