import { addDays, daysBetween, todayIsoDate } from '../../../core/utils/dateFormatter.js';

export function calculateGoalEta({
  shortfall = 0,
  deadline = null,
  avgMonthlySavings = 0,
  today = todayIsoDate()
}) {
  const gap = Math.max(0, Math.trunc(Number(shortfall) || 0));
  if (gap === 0) {
    return { daysRemaining: 0, requiredPerDay: 0, requiredPerWeek: 0, estimatedDate: today };
  }

  let requiredPerDay = 0;
  let requiredPerWeek = 0;
  let daysRemaining = null;
  if (deadline) {
    daysRemaining = Math.max(1, daysBetween(today, deadline));
    requiredPerDay = Math.ceil(gap / daysRemaining);
    requiredPerWeek = Math.ceil((gap / daysRemaining) * 7);
  }

  let estimatedDate = null;
  if (avgMonthlySavings > 0) {
    const dailyRate = avgMonthlySavings / 30;
    const estDays = Math.ceil(gap / dailyRate);
    estimatedDate = addDays(today, Math.min(estDays, 3650));
  }

  return { daysRemaining, requiredPerDay, requiredPerWeek, estimatedDate };
}
