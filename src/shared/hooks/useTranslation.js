import { useCallback } from 'react';
import { getDb } from '../../core/database/dbInterface.js';
import { translate } from '../../locales/index.js';
import { useDbTick } from './useDbTick.js';
import { EVENT_NAMES } from '../../core/events/eventNames.js';

export function useTranslation() {
  useDbTick([EVENT_NAMES.SETTINGS_CHANGED, EVENT_NAMES.DATA_IMPORTED_OR_RESET]);
  const settings = getDb().appSettings;
  const lang = settings?.language || 'bn';
  const numberLocale = settings?.numberLocale || lang;

  const t = useCallback((keyPath) => translate(lang, keyPath), [lang]);
  return { t, lang, numberLocale };
}
