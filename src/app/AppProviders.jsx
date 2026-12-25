import React, { useEffect } from 'react';
import { getDb } from '../core/database/dbInterface.js';
import { cloudSyncAdapter } from '../core/database/cloudSyncAdapter.js';
import {
  applyIncomingSnapshot,
  LOCAL_CLIENT_ID,
  pushLocalToCloud,
  smartSyncWithCloud
} from '../core/database/cloudSyncService.js';
import { subscribeFirebaseRealtime } from '../core/database/firebaseRealtimeStream.js';
import { subscribeAllRecalculators } from '../core/events/subscribeAllRecalculators.js';
import { applyThemeTokens } from '../modules/toggles/theme/applyThemeTokens.js';
import { applyFontTokens } from '../modules/toggles/font/applyFontTokens.js';
import { ensureDefaultCategories } from '../modules/categories/services/categoryRepository.js';
import { generateSmartAlerts } from '../modules/notifications/services/generateSmartAlerts.js';

export function AppProviders({ children }) {
  useEffect(() => {
    const db = getDb();
    ensureDefaultCategories();
    const s = db.appSettings || {};
    applyThemeTokens(s.theme);
    applyFontTokens(s.fontFamily, s.fontScale);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', s.language || 'bn');
      document.documentElement.setAttribute('data-mode', s.appMode || 'BOTH');
    }
    generateSmartAlerts();

    let pushTimer = null;
    let stopRealtime = () => {};

    const startRealtime = () => {
      stopRealtime();
      stopRealtime = subscribeFirebaseRealtime({
        localClientId: LOCAL_CLIENT_ID,
        onRemoteData: (payload) => applyIncomingSnapshot(payload, 'firebase-realtime')
      });
    };

    const scheduleAutoPush = (payload) => {
      if (payload?.cloudSync) { startRealtime(); return; }
      if (payload?.source?.startsWith?.('firebase')) return;
      const cfg = cloudSyncAdapter.getConfig();
      if (!cfg.enabled || !cfg.autoSync) return;
      if (pushTimer) clearTimeout(pushTimer);
      pushTimer = setTimeout(() => { pushLocalToCloud().catch(() => {}); }, 400);
    };

    const handleResumeOrOnline = () => {
      const cfg = cloudSyncAdapter.getConfig();
      if (cfg.enabled && cfg.autoSync) {
        smartSyncWithCloud().catch(() => {});
        startRealtime();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') handleResumeOrOnline();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleResumeOrOnline);
      document.addEventListener('visibilitychange', handleVisibility);
      handleResumeOrOnline();
    }

    const unsub = subscribeAllRecalculators({
      onRefreshAll: scheduleAutoPush,
      onGenerateAlerts: () => generateSmartAlerts()
    });

    return () => {
      if (pushTimer) clearTimeout(pushTimer);
      stopRealtime();
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleResumeOrOnline);
        document.removeEventListener('visibilitychange', handleVisibility);
      }
      unsub();
    };
  }, []);

  return children;
}
