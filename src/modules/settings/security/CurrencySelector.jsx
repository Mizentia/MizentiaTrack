import React from 'react';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { CURRENCIES } from '../../../core/constants/currencies.js';
import { updateSingleton } from '../../../core/database/dbInterface.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';

export function CurrencySelector() {
  const { t } = useTranslation();
  const { code } = useCurrency();

  function handleChange(nextCode) {
    const c = CURRENCIES[nextCode] || CURRENCIES.BDT;
    updateSingleton('appSettings', { currencyCode: c.code, currencySymbol: c.symbol });
    emit(EVENT_NAMES.SETTINGS_CHANGED, { currency: c.code });
  }

  return (
    <SelectDropdown
      label={t('settings.currency')}
      value={code}
      onChange={handleChange}
      options={Object.values(CURRENCIES).map((c) => ({
        value: c.code,
        label: `${c.symbol} ${c.code} — ${c.name}`
      }))}
    />
  );
}
