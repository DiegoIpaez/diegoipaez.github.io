'use client';

import { useEffect } from 'react';
import { getFirebaseAnalytics } from '@/lib/firebase/analytics.firebase';
import { CONFIG } from '@/utils/constants/config.constant';

export function AnalyticsProvider() {
  useEffect(() => {
    if (CONFIG.ENV !== 'production') return;
    void getFirebaseAnalytics().catch(() => {});
  }, []);

  return null;
}
