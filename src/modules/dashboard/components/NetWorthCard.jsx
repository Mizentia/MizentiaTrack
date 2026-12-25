import React from 'react';
import { StatCard } from '../../../shared/components/StatCard.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function NetWorthCard({ netWorth, freeBalance, reservedBalance }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  return (
    <div className="grid-3">
      <StatCard icon="💎" label={t('dashboard.netWorth')} value={format(netWorth)} />
      <StatCard icon="🟢" label={t('dashboard.freeBalance')} value={format(freeBalance)} tone="success" />
      <StatCard icon="🎯" label={t('dashboard.reservedBalance')} value={format(reservedBalance)} tone="reserve" />
    </div>
  );
}
