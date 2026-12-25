import { APP_MODES } from '../constants/appModes.js';
import { DEFAULT_THEORY_CONFIG } from '../constants/theoryConstants.js';
import { ACCOUNT_TYPES } from '../constants/accountTypes.js';
import { THEMES } from '../constants/themes.js';
import { createMetaFields } from '../utils/idGenerator.js';

export const SCHEMA_VERSION = 3;

export function createDefaultSettings() {
  return {
    schemaVersion: SCHEMA_VERSION,
    language: 'bn',
    numberLocale: 'bn',
    theme: THEMES.DARK,
    fontFamily: 'hind',
    fontScale: 100,
    appMode: APP_MODES.BOTH,
    currencyCode: 'BDT',
    currencySymbol: '৳',
    pinHash: null,
    pinSalt: null,
    autoLockMinutes: 0,
    lastBackupAt: null,
    onboardingCompleted: true
  };
}

export function createDefaultAccounts() {
  return [
    {
      ...createMetaFields('acc', 'acc_cash'),
      name: 'ক্যাশ (Cash)',
      type: ACCOUNT_TYPES.CASH,
      openingBalance: 0,
      currency: 'BDT',
      icon: '💵',
      color: '#10b981',
      includeInTheory100: true,
      isArchived: false,
      note: ''
    }
  ];
}

export function createEmptyDatabase(seedAccounts = false) {
  return {
    accounts: seedAccounts ? createDefaultAccounts() : [],
    transactions: [],
    projects: [],
    people: [],
    loans: [],
    loanRepayments: [],
    goals: [],
    goalAllocations: [],
    goalMilestones: [],
    categories: [],
    recurringRules: [],
    notifications: [],
    auditLogs: [],
    theoryViolations: [],
    theoryConfig: { ...createMetaFields('tcfg', 'theory_cfg_main'), ...DEFAULT_THEORY_CONFIG },
    appSettings: { ...createMetaFields('set', 'app_settings_main'), ...createDefaultSettings() }
  };
}
