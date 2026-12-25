import React from 'react';
import { Button } from '../../shared/components/Button.jsx';
import { useTranslation } from '../../shared/hooks/useTranslation.js';

export function GlobalGoalDrawerTrigger({ onOpen }) {
  const { t } = useTranslation();
  return (
    <Button variant="reserve" onClick={onOpen} title={t('goals.drawerTitle')}>
      🎯 {t('goals.drawerTitle')}
    </Button>
  );
}
