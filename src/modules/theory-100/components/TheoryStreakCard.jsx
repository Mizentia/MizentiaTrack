import React from 'react';
import { StatCard } from '../../../shared/components/StatCard.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { localizeDigits } from '../../../core/utils/numberLocalizer.js';

export function TheoryStreakCard({ streak }) {
  const { t, numberLocale } = useTranslation();
  return (
    <div className="grid-2">
      <StatCard
        icon="🔥"
        label={t('theory100.streakDays')}
        value={`${localizeDigits(streak.streakDays, numberLocale)} ${t('theory100.days')}`}
        tone="success"
      />
      <StatCard
        icon="🛡️"
        label={t('theory100.complianceScore')}
        value={`${localizeDigits(streak.complianceScore, numberLocale)}%`}
        tone={streak.complianceScore >= 80 ? 'success' : 'warning'}
      />
    </div>
  );
}
