import React from 'react';
import { DateInput } from '../../../shared/components/DateInput.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function DateRangeFilter({ startDate, setStartDate, endDate, setEndDate }) {
  const { t } = useTranslation();
  return (
    <div className="card flex-row">
      <span className="font-bold text-sm">{t('analytics.dateRange')}:</span>
      <DateInput value={startDate} onChange={setStartDate} />
      <span>→</span>
      <DateInput value={endDate} onChange={setEndDate} />
    </div>
  );
}
