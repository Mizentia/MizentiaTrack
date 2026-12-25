import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSACTION_TYPES } from '../src/core/constants/transactionTypes.js';
import { toMinorUnits } from '../src/core/utils/moneyMath.js';
import { calculateProjectProfitLoss } from '../src/modules/projects/calculators/calculateProjectProfitLoss.js';

test('calculateProjectProfitLoss handles profit, loss, break-even, and ROI%', () => {
  const txs = [
    { id: '1', projectId: 'p1', type: TRANSACTION_TYPES.DEPOSIT, amount: toMinorUnits(1500) },
    { id: '2', projectId: 'p1', type: TRANSACTION_TYPES.EXPENSE, amount: toMinorUnits(1000) },
    { id: '3', projectId: 'p2', type: TRANSACTION_TYPES.DEPOSIT, amount: toMinorUnits(400) },
    { id: '4', projectId: 'p2', type: TRANSACTION_TYPES.EXPENSE, amount: toMinorUnits(1000) },
    { id: '5', projectId: 'p3', type: TRANSACTION_TYPES.DEPOSIT, amount: toMinorUnits(500) },
    { id: '6', projectId: 'p3', type: TRANSACTION_TYPES.EXPENSE, amount: toMinorUnits(500) }
  ];

  const p1 = calculateProjectProfitLoss('p1', txs);
  assert.equal(p1.outcome, 'PROFIT');
  assert.equal(p1.netResult, toMinorUnits(500));
  assert.equal(p1.roiPercent, 50);

  const p2 = calculateProjectProfitLoss('p2', txs);
  assert.equal(p2.outcome, 'LOSS');
  assert.equal(p2.netResult, toMinorUnits(-600));
  assert.equal(p2.roiPercent, -60);

  const p3 = calculateProjectProfitLoss('p3', txs);
  assert.equal(p3.outcome, 'BREAK_EVEN');
  assert.equal(p3.netResult, 0);
  assert.equal(p3.roiPercent, 0);
});
