import { formatMoney } from '../../../core/utils/moneyMath.js';

export function buildGoalCardSnapshot(goal, readiness, symbol = '৳', numberLocale = 'bn') {
  const fmt = (v) => formatMoney(v, { symbol, numberLocale });
  return [
    `Goal: ${goal.title} (${goal.status})`,
    `Target: ${fmt(goal.targetAmount)} | Allocated: ${fmt(readiness.totalAllocatedToGoal)}`,
    `Price Ready: ${readiness.directPriceReady ? 'YES' : 'NO'} | 100% Theory Safe: ${readiness.theorySafeReady ? 'YES' : 'NO'}`
  ].join('\n');
}
