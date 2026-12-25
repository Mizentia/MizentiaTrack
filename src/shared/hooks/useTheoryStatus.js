import { getDb, listCollection } from '../../core/database/dbInterface.js';
import { THEORY_MULTIPLIER, THEORY_PRE_SPEND_FACTOR } from '../../core/constants/theoryConstants.js';
import { TRANSACTION_TYPES } from '../../core/constants/transactionTypes.js';
import { isSameDay, todayIsoDate } from '../../core/utils/dateFormatter.js';
import { useDbTick } from './useDbTick.js';

export function useTheoryStatus() {
  useDbTick();
  const db = getDb();
  const cfg = db.theoryConfig || {};
  const mult = cfg.reserveMultiplier || THEORY_MULTIPLIER;
  const factor = mult + 1 || THEORY_PRE_SPEND_FACTOR;
  const txs = listCollection('transactions');
  const today = todayIsoDate();

  const spentToday = txs
    .filter((tx) => isSameDay(tx.date, today))
    .reduce((sum, tx) => {
      if (tx.type === TRANSACTION_TYPES.EXPENSE) return sum + (tx.amount || 0);
      if (tx.type === TRANSACTION_TYPES.TRANSFER) return sum + (tx.fee || 0);
      return sum;
    }, 0);

  return { config: cfg, multiplier: mult, factor, spentToday };
}
