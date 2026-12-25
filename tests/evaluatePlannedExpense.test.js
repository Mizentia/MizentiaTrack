import test from 'node:test';
import assert from 'node:assert/strict';
import { EVALUATION_MODES } from '../src/core/constants/theoryConstants.js';
import { toMinorUnits } from '../src/core/utils/moneyMath.js';
import { evaluatePlannedExpense } from '../src/modules/theory-100/calculators/evaluatePlannedExpense.js';
import { calculateSafeToSpend } from '../src/modules/theory-100/calculators/calculateSafeToSpend.js';

test('100% Theory: 1 BDT requires 101 BDT, 10 BDT requires 1010 BDT', () => {
  const res1Pass = evaluatePlannedExpense({
    eligibleBalance: toMinorUnits(101),
    plannedAmount: toMinorUnits(1)
  });
  assert.equal(res1Pass.passed, true);
  assert.equal(res1Pass.requiredBalance, toMinorUnits(101));
  assert.equal(res1Pass.requiredReserve, toMinorUnits(100));

  const res1Fail = evaluatePlannedExpense({
    eligibleBalance: toMinorUnits(100),
    plannedAmount: toMinorUnits(1)
  });
  assert.equal(res1Fail.passed, false);
  assert.equal(res1Fail.shortfall, toMinorUnits(1));

  const res10 = evaluatePlannedExpense({
    eligibleBalance: toMinorUnits(1010),
    plannedAmount: toMinorUnits(10)
  });
  assert.equal(res10.passed, true);
  assert.equal(res10.requiredReserve, toMinorUnits(1000));
});

test('100% Theory: cumulative daily check & remaining safe-to-spend', () => {
  const safe = calculateSafeToSpend({
    eligibleBalance: toMinorUnits(1008),
    spentToday: toMinorUnits(2)
  });
  assert.equal(safe.remainingSafeToday, toMinorUnits(8));

  const passSecond = evaluatePlannedExpense({
    eligibleBalance: toMinorUnits(1008),
    plannedAmount: toMinorUnits(8),
    spentOnDate: toMinorUnits(2),
    evaluationMode: EVALUATION_MODES.CUMULATIVE_DAILY
  });
  assert.equal(passSecond.passed, true);
  assert.equal(passSecond.balanceAfter, toMinorUnits(1000));

  const failSecond = evaluatePlannedExpense({
    eligibleBalance: toMinorUnits(1008),
    plannedAmount: toMinorUnits(9),
    spentOnDate: toMinorUnits(2),
    evaluationMode: EVALUATION_MODES.CUMULATIVE_DAILY
  });
  assert.equal(failSecond.passed, false);
});
