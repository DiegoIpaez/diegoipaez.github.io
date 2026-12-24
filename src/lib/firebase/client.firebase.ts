import { getApp, getApps, initializeApp } from 'firebase/app';

import { CONFIG } from '@/utils/constants/config.constant';

export const app = getApps().length
  ? getApp()
  : initializeApp(CONFIG.FIREBASE);