import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSACTION_TYPES } from '../src/core/constants/transactionTypes.js';
import { LOAN_DIRECTIONS } from '../src/core/constants/loanDirections.js';
import { toMinorUnits } from '../src/core/utils/moneyMath.js';
import { computeAccountBalance } from '../src/modules/accounts/calculators/computeAccountBalance.js';

test('computeAccountBalance accounts for deposits, expenses, transfers, fees, loans, and repayments', () => {
  const account = { id: 'acc_1', openingBalance: toMinorUnits(1000) };
  const transactions = [
    { id: 't1', type: TRANSACTION_TYPES.DEPOSIT, accountId: 'acc_1', amount: toMinorUnits(500), fee: 0 },
    { id: 't2', type: TRANSACTION_TYPES.EXPENSE, accountId: 'acc_1', amount: toMinorUnits(200), fee: 0 },
    { id: 't3', type: TRANSACTION_TYPES.TRANSFER, accountId: 'acc_1', toAccountId: 'acc_2', amount: toMinorUnits(100), fee: toMinorUnits(5) },
    { id: 't4', type: TRANSACTION_TYPES.TRANSFER, accountId: 'acc_2', toAccountId: 'acc_1', amount: toMinorUnits(50), fee: toMinorUnits(2) }
  ];
  const loans = [
    { id: 'l1', direction: LOAN_DIRECTIONS.LENT, accountId: 'acc_1', principalAmount: toMinorUnits(300) },
    { id: 'l2', direction: LOAN_DIRECTIONS.BORROWED, accountId: 'acc_1', principalAmount: toMinorUnits(400) }
  ];
  const repayments = [
    { id: 'r1', loanId: 'l1', accountId: 'acc_1', amount: toMinorUnits(120) },
    { id: 'r2', loanId: 'l2', accountId: 'acc_1', amount: toMinorUnits(100) }
  ];

  // 1000 + 500 - 200 - 105 + 50 - 300 + 400 + 120 - 100 = 1365
  const bal = computeAccountBalance(account, transactions, loans, repayments);
  assert.equal(bal, toMinorUnits(1365));
});
