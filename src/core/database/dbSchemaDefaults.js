import { APP_MODES } from '../constants/appModes.js';
import { DEFAULT_THEORY_CONFIG } from '../constants/theoryConstants.js';
import { ACCOUNT_TYPES } from '../constants/accountTypes.js';
import { THEMES } from '../constants/themes.js';
import { createMetaFields } from '../utils/idGenerator.js';
import { toMinorUnits } from '../utils/moneyMath.js';

export const SCHEMA_VERSION = 2;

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
      name: 'হাতের ক্যাশ (Cash)',
      type: ACCOUNT_TYPES.CASH,
      openingBalance: toMinorUnits(25000),
      currency: 'BDT',
      icon: '💵',
      color: '#10b981',
      includeInTheory100: true,
      isArchived: false,
      note: 'দৈনন্দিন নগদ টাকা'
    },
    {
      ...createMetaFields('acc', 'acc_bank'),
      name: 'প্রাইমারি ব্যাংক (Bank)',
      type: ACCOUNT_TYPES.BANK,
      openingBalance: toMinorUnits(120000),
      currency: 'BDT',
      icon: '🏦',
      color: '#3b82f6',
      includeInTheory100: true,
      isArchived: false,
      note: 'মূল সঞ্চয় ও বেতন অ্যাকাউন্ট'
    },
    {
      ...createMetaFields('acc', 'acc_mfs'),
      name: 'বিকাশ / নগদ (MFS)',
      type: ACCOUNT_TYPES.MFS,
      openingBalance: toMinorUnits(15000),
      currency: 'BDT',
      icon: '📱',
      color: '#ec4899',
      includeInTheory100: true,
      isArchived: false,
      note: 'মোবাইল ব্যাংকিং ওয়ালেট'
    }
  ];
}

export function createEmptyDatabase(seedAccounts = true) {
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
