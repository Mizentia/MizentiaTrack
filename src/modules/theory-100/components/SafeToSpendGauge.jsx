import React from 'react';
import { CircularGauge } from '../../../shared/components/CircularGauge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function SafeToSpendGauge({ theory }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const maxSafe = theory?.maxDailyIfZeroSpent || 0;
  const remaining = theory?.remainingSafeToday || 0;
  const pct = maxSafe > 0 ? Math.round((remaining / maxSafe) * 100) : 0;

  return (
    <div className="card flex-between" style={{ flexWrap: 'nowrap', gap: 12 }}>
      <div className="flex-col" style={{ gap: 4, minWidth: 0 }}>
        <span className="text-muted text-sm font-bold">{t('theory100.safeToSpend')}</span>
        <div className="text-xl font-bold text-success tabular-nums">{format(remaining)}</div>
        <div className="text-sm text-muted tabular-nums">
          {t('theory100.spentToday')}: <strong>{format(theory?.spentToday || 0)}</strong>
        </div>
        <div className="text-sm text-muted tabular-nums">
          {t('theory100.eligibleBalance')}: <strong>{format(theory?.eligibleBalance || 0)}</strong>
        </div>
      </div>
      <CircularGauge percent={pct} label={t('theory100.remainingSafe')} size={86} />
    </div>
  );
}
