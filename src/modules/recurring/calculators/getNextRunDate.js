import { addDays, toDateOnly } from '../../../core/utils/dateFormatter.js';

export function getNextRunDate(currentIso, frequency = 'MONTHLY') {
  const clean = toDateOnly(currentIso);
  if (frequency === 'DAILY') return addDays(clean, 1);
  if (frequency === 'WEEKLY') return addDays(clean, 7);
  const dt = new Date(`${clean}T00:00:00Z`);
  if (frequency === 'YEARLY') {
    dt.setUTCFullYear(dt.getUTCFullYear() + 1);
    return dt.toISOString().slice(0, 10);
  }
  dt.setUTCMonth(dt.getUTCMonth() + 1);
  return dt.toISOString().slice(0, 10);
}
