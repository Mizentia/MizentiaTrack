import { useCallback } from 'react';
import { getDb } from '../../core/database/dbInterface.js';
import { formatMoney } from '../../core/utils/moneyMath.js';
import { EVENT_NAMES } from '../../core/events/eventNames.js';
import { useDbTick } from './useDbTick.js';

export function useCurrency() {
  useDbTick([EVENT_NAMES.SETTINGS_CHANGED, EVENT_NAMES.DATA_IMPORTED_OR_RESET]);
  const s = getDb().appSettings || {};
  const symbol = s.currencySymbol || '৳';
  const code = s.currencyCode || 'BDT';
  const numberLocale = s.numberLocale || s.language || 'bn';

  const format = useCallback(
    (minorAmount, opts = {}) =>
      formatMoney(minorAmount, { symbol, numberLocale, ...opts }),
    [symbol, numberLocale]
  );

  return { symbol, code, numberLocale, format };
}
