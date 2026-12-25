import React from 'react';
import { StatCard } from '../../../shared/components/StatCard.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function ProjectSummaryCard({ projectCount, projectNetTotal }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  return (
    <StatCard
      icon="💼"
      label={`${t('dashboard.projectsSummary')} (${projectCount})`}
      value={format(projectNetTotal, { signed: true })}
      tone={projectNetTotal >= 0 ? 'success' : 'danger'}
    />
  );
}
