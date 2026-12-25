import bnCommon from './bn/common.json';
import bnDashboard from './bn/dashboard.json';
import bnTheory100 from './bn/theory100.json';
import bnGoals from './bn/goals.json';
import bnAccounts from './bn/accounts.json';
import bnPersonal from './bn/personal.json';
import bnProject from './bn/project.json';
import bnFamilyFriends from './bn/familyFriends.json';
import bnCategories from './bn/categories.json';
import bnRecurring from './bn/recurring.json';
import bnAnalytics from './bn/analytics.json';
import bnNotifications from './bn/notifications.json';
import bnAuditLog from './bn/auditLog.json';
import bnSettings from './bn/settings.json';
import bnToggles from './bn/toggles.json';
import bnModes from './bn/modes.json';

import enCommon from './en/common.json';
import enDashboard from './en/dashboard.json';
import enTheory100 from './en/theory100.json';
import enGoals from './en/goals.json';
import enAccounts from './en/accounts.json';
import enPersonal from './en/personal.json';
import enProject from './en/project.json';
import enFamilyFriends from './en/familyFriends.json';
import enCategories from './en/categories.json';
import enRecurring from './en/recurring.json';
import enAnalytics from './en/analytics.json';
import enNotifications from './en/notifications.json';
import enAuditLog from './en/auditLog.json';
import enSettings from './en/settings.json';
import enToggles from './en/toggles.json';
import enModes from './en/modes.json';

export const LOCALES = {
  bn: {
    common: bnCommon,
    dashboard: bnDashboard,
    theory100: bnTheory100,
    goals: bnGoals,
    accounts: bnAccounts,
    personal: bnPersonal,
    project: bnProject,
    familyFriends: bnFamilyFriends,
    categories: bnCategories,
    recurring: bnRecurring,
    analytics: bnAnalytics,
    notifications: bnNotifications,
    auditLog: bnAuditLog,
    settings: bnSettings,
    toggles: bnToggles,
    modes: bnModes
  },
  en: {
    common: enCommon,
    dashboard: enDashboard,
    theory100: enTheory100,
    goals: enGoals,
    accounts: enAccounts,
    personal: enPersonal,
    project: enProject,
    familyFriends: enFamilyFriends,
    categories: enCategories,
    recurring: enRecurring,
    analytics: enAnalytics,
    notifications: enNotifications,
    auditLog: enAuditLog,
    settings: enSettings,
    toggles: enToggles,
    modes: enModes
  }
};

export function translate(lang, keyPath) {
  const [ns, key] = String(keyPath).split('.');
  const bundle = LOCALES[lang] || LOCALES.bn;
  return bundle?.[ns]?.[key] ?? LOCALES.en?.[ns]?.[key] ?? keyPath;
}
