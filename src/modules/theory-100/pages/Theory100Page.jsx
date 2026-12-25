import React from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { calculateDailySpent } from '../calculators/calculateDailySpent.js';
import { calculateSafeToSpend } from '../calculators/calculateSafeToSpend.js';
import { calculateTheoryStreak } from '../calculators/calculateTheoryStreak.js';
import { getTheoryConfig } from '../services/theoryConfigStore.js';
import { getTheoryEligibleBalance } from '../services/enforceTheoryOnExpense.js';
import { listTheoryViolations } from '../services/violationLogRepository.js';
import { SafeToSpendGauge } from '../components/SafeToSpendGauge.jsx';
import { PreSpendSimulator } from '../components/PreSpendSimulator.jsx';
import { TheoryStreakCard } from '../components/TheoryStreakCard.jsx';
import { TheoryConfigPanel } from '../components/TheoryConfigPanel.jsx';
import { ViolationLogList } from '../components/ViolationLogList.jsx';

export function Theory100Page() {
  useDbTick();
  const { t } = useTranslation();
  const config = getTheoryConfig();
  const transactions = listCollection('transactions');
  const violations = listTheoryViolations();
  const eligibleBalance = getTheoryEligibleBalance();
  const spentToday = calculateDailySpent(transactions, todayIsoDate());
  const theory = calculateSafeToSpend({ eligibleBalance, spentToday, multiplier: config.reserveMultiplier });
  const streak = calculateTheoryStreak(transactions, violations);

  return (
    <div className="flex-col">
      <div>
        <h2 className="text-xl font-bold">🛡️ {t('theory100.title')}</h2>
        <p className="text-muted text-sm">{t('theory100.subtitle')}</p>
      </div>
      <div className="grid-2">
        <SafeToSpendGauge theory={theory} />
        <TheoryStreakCard streak={streak} />
      </div>
      <PreSpendSimulator eligibleBalance={eligibleBalance} spentToday={spentToday} config={config} />
      <TheoryConfigPanel config={config} />
      <ViolationLogList violations={violations} />
    </div>
  );
}
