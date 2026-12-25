import React, { useState } from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { listRecurringRules } from '../services/recurringRepository.js';
import { processDueRecurring } from '../services/processDueRecurring.js';
import { RecurringList } from '../components/RecurringList.jsx';
import { RecurringFormModal } from '../components/RecurringFormModal.jsx';

export function RecurringPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [showAdd, setShowAdd] = useState(false);
  const rules = listRecurringRules();

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h3 className="text-lg font-bold">🔁 {t('recurring.title')}</h3>
        {canWrite ? (
          <div className="flex-row">
            <Button onClick={() => processDueRecurring()}>{t('recurring.processDue')}</Button>
            <Button variant="primary" onClick={() => setShowAdd(true)}>{t('recurring.newRule')}</Button>
          </div>
        ) : null}
      </div>
      <RecurringList rules={rules} />
      <RecurringFormModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
    </div>
  );
}
