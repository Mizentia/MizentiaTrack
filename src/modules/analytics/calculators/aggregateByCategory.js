import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';

export function aggregateByCategory(transactions = [], categories = []) {
  const byCat = new Map();
  const catLookup = new Map(categories.map((c) => [c.id, c]));
  let total = 0;

  for (const tx of transactions) {
    if (tx.isDeleted || tx.type !== TRANSACTION_TYPES.EXPENSE) continue;
    const key = tx.categoryId || 'cat_misc';
    const next = (byCat.get(key) || 0) + (tx.amount || 0);
    byCat.set(key, next);
    total += tx.amount || 0;
  }

  return Array.from(byCat.entries())
    .map(([categoryId, amount]) => {
      const cat = catLookup.get(categoryId);
      return {
        categoryId,
        nameBn: cat?.nameBn || categoryId,
        nameEn: cat?.nameEn || categoryId,
        color: cat?.color || '#6366f1',
        amount,
        percent: total > 0 ? Math.round((amount / total) * 100) : 0
      };
    })
    .sort((a, b) => b.amount - a.amount);
}
