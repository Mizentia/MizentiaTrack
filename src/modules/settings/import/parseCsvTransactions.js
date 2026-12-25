import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { TRANSACTION_SCOPES, TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { THEORY_STATUS } from '../../../core/constants/theoryConstants.js';

export function parseCsvTransactions(csvText, defaultAccountId = 'acc_cash') {
  const lines = String(csvText || '').trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const results = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(',').map((c) => c.replace(/^"|"$/g, '').trim());
    const [date, typeRaw, amountRaw, note] = cols;
    const amount = toMinorUnits(amountRaw);
    if (amount <= 0) continue;
    const type = String(typeRaw || '').toUpperCase() === 'DEPOSIT'
      ? TRANSACTION_TYPES.DEPOSIT
      : TRANSACTION_TYPES.EXPENSE;
    results.push({
      ...createMetaFields('tx'),
      scope: TRANSACTION_SCOPES.PERSONAL,
      type,
      amount,
      fee: 0,
      accountId: defaultAccountId,
      toAccountId: null,
      categoryId: 'cat_misc',
      projectId: null,
      personId: null,
      goalId: null,
      tags: ['csv-import'],
      date: date || new Date().toISOString().slice(0, 10),
      note: note || 'CSV Import',
      receiptRef: null,
      theoryStatus: type === TRANSACTION_TYPES.DEPOSIT ? THEORY_STATUS.EXEMPT : THEORY_STATUS.PASSED
    });
  }
  return results;
}
