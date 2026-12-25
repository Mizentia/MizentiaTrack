import React, { useEffect } from 'react';
import { getDb } from '../core/database/dbInterface.js';
import { cloudSyncAdapter } from '../core/database/cloudSyncAdapter.js';
import { pushLocalToCloud, smartSyncWithCloud } from '../core/database/cloudSyncService.js';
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
    const scheduleAutoPush = () => {
      const cfg = cloudSyncAdapter.getConfig();
      if (!cfg.enabled || !cfg.autoSync) return;
      if (pushTimer) clearTimeout(pushTimer);
      pushTimer = setTimeout(() => { pushLocalToCloud().catch(() => {}); }, 2000);
    };

    const handleOnline = () => {
      const cfg = cloudSyncAdapter.getConfig();
      if (cfg.enabled && cfg.autoSync) smartSyncWithCloud().catch(() => {});
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline);
      handleOnline();
    }

    const unsub = subscribeAllRecalculators({
      onRefreshAll: scheduleAutoPush,
      onGenerateAlerts: () => generateSmartAlerts()
    });

    return () => {
      if (pushTimer) clearTimeout(pushTimer);
      if (typeof window !== 'undefined') window.removeEventListener('online', handleOnline);
      unsub();
    };
  }, []);

  return children;
}
