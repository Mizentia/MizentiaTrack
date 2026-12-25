import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function PersonalTabs({ activeTab, setActiveTab }) {
  const { t } = useTranslation();
  const tabs = [
    { id: 'deposit', label: t('personal.tabDeposit') },
    { id: 'expense', label: t('personal.tabExpense') },
    { id: 'target', label: t('personal.tabTarget') },
    { id: 'budget', label: t('personal.tabBudget') }
  ];

  return (
    <div className="flex-row">
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant={activeTab === tab.id ? 'primary' : 'default'}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
}
