import { listCollection } from '../../../core/database/dbInterface.js';
import { formatMoney } from '../../../core/utils/moneyMath.js';
import { calculateProjectProfitLoss } from '../../projects/calculators/calculateProjectProfitLoss.js';

export function buildProjectSnapshot(project, symbol = '৳', numberLocale = 'bn') {
  const pl = calculateProjectProfitLoss(project.id, listCollection('transactions'));
  const fmt = (v) => formatMoney(v, { symbol, numberLocale });
  return [
    `Project Snapshot: ${project.name} [${project.status}]`,
    `Revenue: ${fmt(pl.revenue)} | Expense: ${fmt(pl.expense)}`,
    `Net (${pl.outcome}): ${fmt(pl.netResult)} | ROI: ${pl.roiPercent}%`
  ].join('\n');
}
