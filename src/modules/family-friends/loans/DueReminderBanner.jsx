import React from 'react';
import { LOAN_STATUSES } from '../../../core/constants/loanDirections.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function DueReminderBanner({ loans = [] }) {
  const { t } = useTranslation();
  const today = todayIsoDate();
  const overdue = loans.filter((l) => l.status !== LOAN_STATUSES.SETTLED && l.dueDate && l.dueDate <= today);
  if (!overdue.length) return null;

  return (
    <div className="theory-alert-box text-sm">
      <strong>⏰ {t('familyFriends.overdueWarning')} ({overdue.length})</strong>
    </div>
  );
}
