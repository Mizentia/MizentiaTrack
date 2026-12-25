import test from 'node:test';
import assert from 'node:assert/strict';
import { toMinorUnits } from '../src/core/utils/moneyMath.js';
import { findReadyAccounts } from '../src/modules/goals-engine/calculators/findReadyAccounts.js';

const ACCOUNTS = [
  { id: 'a1', name: 'Bank', openingBalance: toMinorUnits(20000), isArchived: false, isDeleted: false },
  { id: 'a2', name: 'bKash', openingBalance: toMinorUnits(15000), isArchived: false, isDeleted: false }
];

test('findReadyAccounts detects single-account and combined-account readiness', () => {
  const smallGoal = { id: 'g1', targetAmount: toMinorUnits(18000) };
  const r1 = findReadyAccounts({
    goal: smallGoal,
    accounts: ACCOUNTS,
    eligibleBalance: toMinorUnits(35000)
  });
  assert.equal(r1.singleReadyAccounts.length, 1);
  assert.equal(r1.singleReadyAccounts[0].account.id, 'a1');
  assert.equal(r1.directPriceReady, true);
  assert.equal(r1.theorySafeReady, false);

  const bigGoal = { id: 'g2', targetAmount: toMinorUnits(30000) };
  const r2 = findReadyAccounts({
    goal: bigGoal,
    accounts: ACCOUNTS,
    eligibleBalance: toMinorUnits(35000)
  });
  assert.equal(r2.singleReadyAccounts.length, 0);
  assert.equal(r2.combinedMatch.isReady, true);
  assert.equal(r2.combinedMatch.selected.length, 2);
});

test('findReadyAccounts respects locked allocations of other goals & theory readiness', () => {
  const goal = { id: 'g3', targetAmount: toMinorUnits(1000) };
  const r = findReadyAccounts({
    goal,
    accounts: ACCOUNTS,
    goalAllocations: [{ id: 'al1', goalId: 'other', accountId: 'a1', allocatedAmount: toMinorUnits(19500) }],
    eligibleBalance: toMinorUnits(101000)
  });
  assert.equal(r.singleReadyAccounts.length, 1);
  assert.equal(r.singleReadyAccounts[0].account.id, 'a2');
  assert.equal(r.theorySafeReady, true);
});
