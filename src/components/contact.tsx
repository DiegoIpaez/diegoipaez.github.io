'use client';

import { useState } from 'react';
import { PROFILE } from '../utils/constants/profile.constant';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const socialLinks = [
    PROFILE.linkedin ? { href: PROFILE.linkedin, label: 'LinkedIn ↗' } : null,
    PROFILE.github ? { href: PROFILE.github, label: 'GitHub ↗' } : null,
  ].filter((x) => x !== null);

  async function copyEmail() {
    if (!PROFILE.email) return;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      // Fallback: show the email as the button label (matches previous behavior)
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
