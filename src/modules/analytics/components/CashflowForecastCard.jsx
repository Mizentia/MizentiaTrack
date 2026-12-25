import React from 'react';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function CashflowForecastCard({ forecast }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  return (
    <div className="card flex-col">
      <h3 className="font-bold">🔮 {t('analytics.forecast30')}</h3>
      <div className="grid-2 text-sm">
        <div>{t('analytics.avgDailyBurn')}: <strong className="text-danger">{format(forecast.avgDailyBurn)}</strong></div>
        <div>{t('analytics.projectedBalance')}: <strong className={forecast.projectedBalance >= 0 ? 'text-success' : 'text-danger'}>{format(forecast.projectedBalance)}</strong></div>
      </div>
    </div>
  );
}
