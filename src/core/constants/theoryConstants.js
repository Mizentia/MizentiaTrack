export const THEORY_MULTIPLIER = 100;
export const THEORY_PRE_SPEND_FACTOR = THEORY_MULTIPLIER + 1;

export const EVALUATION_MODES = Object.freeze({
  CUMULATIVE_DAILY: 'CUMULATIVE_DAILY',
  PER_TRANSACTION: 'PER_TRANSACTION'
});

export const ENFORCEMENT_MODES = Object.freeze({
  STRICT_BLOCK: 'STRICT_BLOCK',
  SOFT_WARN: 'SOFT_WARN',
  ADVISORY_ONLY: 'ADVISORY_ONLY'
});

export const BALANCE_SCOPES = Object.freeze({
  ALL_ACCOUNTS: 'ALL_ACCOUNTS',
  PERSONAL_ONLY: 'PERSONAL_ONLY'
});

export const THEORY_STATUS = Object.freeze({
  PASSED: 'PASSED',
  OVERRIDDEN: 'OVERRIDDEN',
  EXEMPT: 'EXEMPT'
});

export const DEFAULT_THEORY_CONFIG = Object.freeze({
  enabled: true,
  reserveMultiplier: THEORY_MULTIPLIER,
  evaluationMode: EVALUATION_MODES.CUMULATIVE_DAILY,
  enforcementMode: ENFORCEMENT_MODES.SOFT_WARN,
  balanceScope: BALANCE_SCOPES.ALL_ACCOUNTS,
  excludeLockedGoalFunds: false,
  streakDays: 0,
  lastCheckedDate: null
});
