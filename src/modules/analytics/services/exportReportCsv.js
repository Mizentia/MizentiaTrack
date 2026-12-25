import { fromMinorUnits } from '../../../core/utils/moneyMath.js';

function escapeCsv(val) {
  const s = String(val ?? '');
  return s.includes(',') || s.includes('"') || s.includes('\n')
    ? `"${s.replace(/"/g, '""')}"`
    : s;
}

export function buildCsvRows(transactions = []) {
  const headers = ['id', 'date', 'scope', 'type', 'amount', 'fee', 'accountId', 'categoryId', 'theoryStatus', 'note'];
  const lines = [headers.join(',')];
  for (const tx of transactions) {
    lines.push(
      [
        tx.id,
        tx.date,
        tx.scope,
        tx.type,
        fromMinorUnits(tx.amount).toFixed(2),
        fromMinorUnits(tx.fee || 0).toFixed(2),
        tx.accountId,
        tx.categoryId,
        tx.theoryStatus,
        tx.note
      ]
        .map(escapeCsv)
        .join(',')
    );
  }
  return lines.join('\n');
}
