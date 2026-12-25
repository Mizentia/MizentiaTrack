import { THEORY_MULTIPLIER } from '../../../core/constants/theoryConstants.js';

export function calculateSafeToSpend({
  eligibleBalance = 0,
  spentToday = 0,
  multiplier = THEORY_MULTIPLIER
}) {
  const safeBalance = Math.trunc(Number(eligibleBalance) || 0);
  const safeSpent = Math.trunc(Number(spentToday) || 0);
  const mult = Math.max(1, Math.trunc(Number(multiplier) || THEORY_MULTIPLIER));
  const factor = mult + 1;

  const maxDailyIfZeroSpent = Math.max(0, Math.floor(safeBalance / factor));
  const remainingSafeToday = Math.max(0, Math.floor((safeBalance - safeSpent * mult) / factor));

  return {
    eligibleBalance: safeBalance,
    spentToday: safeSpent,
    multiplier: mult,
    factor,
    maxDailyIfZeroSpent,
    remainingSafeToday
  };
}
