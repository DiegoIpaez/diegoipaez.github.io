'use client';

import { ArrowUp } from 'lucide-react';
import { TextLink } from '@/components/ui/text-link';
import { track } from '@/lib/analytics';
import { CONFIG } from '@/utils/constants/config.constant';
import { REPO_URL } from '@/utils/constants/profile.constant';
import TRACK_EVENTS from '@/utils/constants/track.constant';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="container-page pb-(--dock-clearance)">
      <div className="flex flex-col items-start gap-x-6 border-t border-border-subtle pt-4 text-sm text-foreground-muted md:flex-row md:items-center md:justify-between">
        <span>
          © {CURRENT_YEAR} DIEGO PÁEZ
          {CONFIG.APP_VERSION ? (
            <>
              {' · '}
              <TextLink
                href={`${REPO_URL}/releases/tag/v${CONFIG.APP_VERSION}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`v${CONFIG.APP_VERSION}, ver release en GitHub`}
              >
                v{CONFIG.APP_VERSION}
              </TextLink>
            </>
          ) : null}
        </span>
        <TextLink
          href="#inicio"
          onClick={() =>
            track(TRACK_EVENTS.NAVIGATION_CLICK, {
              section_id: 'inicio',
              cta_location: 'footer',
            })
          }
        >
          VOLVER ARRIBA <ArrowUp aria-hidden="true" size={16} />
        </TextLink>
      </div>
    </footer>
  );
}
