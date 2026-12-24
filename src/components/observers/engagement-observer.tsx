'use client';

import { useEffect } from 'react';
import { track } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';

/** Minimum time in view, in milliseconds, for a view to count. */
const DWELL_MS = 1000;

/**
 * Tracks which sections and projects the visitor actually looked at.
 * Renders nothing.
 *
 * Observes every `main section[id]` and every element with `data-project-id`.
 * A view counts once the element stays in the central band of the viewport
 * (10% of its height) for `DWELL_MS` straight; leaving earlier discards it.
 *
 * Sends `project_view` when the element has `data-project-id`, `section_view`
 * otherwise, at most once per element per mount.
 *
 * Elements are queried only on mount: any added later are not observed.
 */
export default function EngagementObserver() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const timers = new Map<Element, number>();

    const observerOptions = { rootMargin: '-45% 0px -45% 0px' };
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(({ target, isIntersecting }) => {
        window.clearTimeout(timers.get(target));
        timers.delete(target);
        if (!isIntersecting) return;

        const handleSectionView = () => {
          observer.unobserve(target);
          timers.delete(target);
          const projectId = (target as HTMLElement).dataset.projectId;
          if (projectId)
            track(TRACK_EVENTS.PROJECT_VIEW, { project_id: projectId });
          else track(TRACK_EVENTS.SECTION_VIEW, { section_id: target.id });
        };

        timers.set(target, window.setTimeout(handleSectionView, DWELL_MS));
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    document
      .querySelectorAll('main section[id], [data-project-id]')
      .forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return null;
}
