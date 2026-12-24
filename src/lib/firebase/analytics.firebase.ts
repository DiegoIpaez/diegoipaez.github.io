import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from 'firebase/analytics';
import { app } from './client.firebase';

let analyticsInstance: Analytics | null = null;

export async function getFirebaseAnalytics() {
  if (typeof window === 'undefined') return null;
  if (analyticsInstance) return analyticsInstance;
  const supported = await isSupported();
  if (!supported) return null;

  analyticsInstance = getAnalytics(app);
  return analyticsInstance;
}

export async function trackEvent(
  eventName: string,
  parameters?: Record<string, string | number | boolean>
) {
  const analytics = await getFirebaseAnalytics();
  if (!analytics) return;

  logEvent(analytics, eventName, parameters);
}
