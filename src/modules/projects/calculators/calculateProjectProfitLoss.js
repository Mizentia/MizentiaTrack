import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';

export function calculateProjectProfitLoss(projectId, transactions = []) {
  let revenue = 0;
  let expense = 0;

  for (const tx of transactions) {
    if (tx.isDeleted || tx.projectId !== projectId) continue;
    const amt = Math.trunc(Number(tx.amount) || 0);
    if (tx.type === TRANSACTION_TYPES.DEPOSIT) revenue += amt;
    if (tx.type === TRANSACTION_TYPES.EXPENSE) expense += amt;
  }

  const netResult = revenue - expense;
  const roiPercent = expense > 0 ? Math.round((netResult / expense) * 10000) / 100 : 0;
  const outcome = netResult > 0 ? 'PROFIT' : netResult < 0 ? 'LOSS' : 'BREAK_EVEN';

  return { revenue, expense, netResult, roiPercent, outcome };
}
