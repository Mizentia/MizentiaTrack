import { createMetaFields } from '../utils/idGenerator.js';
import { toMinorUnits } from '../utils/moneyMath.js';
import { TRANSACTION_SCOPES, TRANSACTION_TYPES } from '../constants/transactionTypes.js';
import { THEORY_STATUS } from '../constants/theoryConstants.js';
import { PROJECT_STATUSES } from '../constants/projectStatuses.js';
import { PERSON_RELATIONS } from '../constants/loanDirections.js';
import { createEmptyDatabase, SCHEMA_VERSION } from './dbSchemaDefaults.js';

function mapLegacyMode(mode) {
  if (mode === 'input') return 'MANUAL_INPUT';
  if (mode === 'view') return 'VIEW_ONLY';
  return 'BOTH';
}

export function migrateLegacyV1(legacy) {
  const db = createEmptyDatabase(true);
  const cashId = 'acc_cash';
  const bankId = 'acc_bank';

  (legacy?.personal?.transactions || []).forEach((tx) => {
    const isDep = tx.type === 'DEPOSIT';
    db.transactions.push({
      ...createMetaFields('tx', tx.id),
      scope: TRANSACTION_SCOPES.PERSONAL,
      type: isDep ? TRANSACTION_TYPES.DEPOSIT : TRANSACTION_TYPES.EXPENSE,
      amount: toMinorUnits(tx.amount),
      fee: 0,
      accountId: tx.method === 'Bank' ? bankId : cashId,
      toAccountId: null,
      categoryId: tx.category || 'cat_misc',
      projectId: null,
      personId: null,
      goalId: null,
      tags: [],
      date: tx.date,
      note: tx.title || tx.note || '',
      receiptRef: null,
      theoryStatus: isDep ? THEORY_STATUS.EXEMPT : THEORY_STATUS.PASSED
    });
  });

  (legacy?.projects || []).forEach((p) => {
    db.projects.push({
      ...createMetaFields('prj', p.id),
      name: p.name,
      description: p.desc || '',
      capital: 0,
      status: PROJECT_STATUSES.ACTIVE,
      startDate: new Date().toISOString().slice(0, 10),
      endDate: null,
      budgetLimit: p.targetCost ? toMinorUnits(p.targetCost) : null,
      targetProfit: p.targetRevenue ? toMinorUnits(p.targetRevenue) : null,
      partners: []
    });
  });

  (legacy?.family?.people || []).forEach((person) => {
    db.people.push({
      ...createMetaFields('per', person.id),
      name: person.name,
      relation: PERSON_RELATIONS[String(person.relation || 'OTHER').toUpperCase()] || 'OTHER',
      phone: person.phone || '',
      avatarColor: '#6366f1',
      monthlyTarget: person.targetLimit ? toMinorUnits(person.targetLimit) : null,
      note: ''
    });
  });

  if (legacy?.settings) {
    db.appSettings.language = legacy.settings.lang === 'en' ? 'en' : 'bn';
    db.appSettings.theme = legacy.settings.theme === 'light' ? 'LIGHT' : 'DARK';
    db.appSettings.appMode = mapLegacyMode(legacy.settings.mode);
  }
  return db;
}

export function ensureLatestSchema(db) {
  const base = createEmptyDatabase(false);
  const merged = { ...base, ...db };
  merged.appSettings = {
    ...base.appSettings,
    ...(db?.appSettings || {}),
    schemaVersion: SCHEMA_VERSION
  };
  merged.theoryConfig = { ...base.theoryConfig, ...(db?.theoryConfig || {}) };
  return merged;
}
