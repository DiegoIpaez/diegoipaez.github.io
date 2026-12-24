'use client';

import { track } from '@/lib/analytics';
import { CONFIG } from '@/utils/constants/config.constant';
import { REPO_URL } from '@/utils/constants/profile.constant';
import TRACK_EVENTS from '@/utils/constants/track.constant';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="shell footer mono">
      <span>
        © <span id="year">{CURRENT_YEAR}</span> DIEGO PÁEZ
        {CONFIG.APP_VERSION ? (
          <>
            {' · '}
            <a
              href={`${REPO_URL}/releases/tag/v${CONFIG.APP_VERSION}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`v${CONFIG.APP_VERSION}, ver release en GitHub`}
            >
              v{CONFIG.APP_VERSION}
            </a>
          </>
        ) : null}
      </span>
      <a
        href="#inicio"
        onClick={() =>
          track(TRACK_EVENTS.NAVIGATION_CLICK, {
            section_id: 'inicio',
            cta_location: 'footer',
          })
        }
      >
        VOLVER ARRIBA ↑
      </a>
    </footer>
  );
}
