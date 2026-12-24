import { trackEvent } from '@/lib/firebase/analytics.firebase';
import type { CapabilityKey } from '@/utils/constants/capabilities.constant';
import { CONFIG } from '@/utils/constants/config.constant';
import TRACK_EVENTS from '@/utils/constants/track.constant';

export type CtaLocation =
  'hero' | 'hero_map' | 'capabilities' | 'contact' | 'dock' | 'footer';

export type SocialPlatform = 'linkedin' | 'github';

type AnalyticsEvents = {
  [TRACK_EVENTS.CONTACT_CLICK]: {
    contact_method: 'email_link' | 'email_copy';
    cta_location: CtaLocation;
  };
  [TRACK_EVENTS.CV_DOWNLOAD]: { cta_location: CtaLocation };
  [TRACK_EVENTS.SOCIAL_CLICK]: {
    platform: SocialPlatform;
    cta_location: CtaLocation;
  };
  [TRACK_EVENTS.NAVIGATION_CLICK]: {
    section_id: string;
    cta_location: CtaLocation;
  };
  [TRACK_EVENTS.CAPABILITY_SELECT]: {
    capability: CapabilityKey;
    cta_location: CtaLocation;
  };
  [TRACK_EVENTS.SECTION_VIEW]: { section_id: string };
  [TRACK_EVENTS.PROJECT_VIEW]: { project_id: string };
  [TRACK_EVENTS.THEME_CHANGE]: { theme: 'light' | 'dark' };
};

export function track<E extends keyof AnalyticsEvents>(
  name: E,
  params: AnalyticsEvents[E]
): void {
  if (typeof window === 'undefined') return;
  if (CONFIG.ENV !== 'production') return;

  void trackEvent(name, params).catch(() => {});
}
