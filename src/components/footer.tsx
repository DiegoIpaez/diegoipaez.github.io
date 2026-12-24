'use client';

import { track } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="shell footer mono">
      <span>
        © <span id="year">{CURRENT_YEAR}</span> DIEGO PÁEZ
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
