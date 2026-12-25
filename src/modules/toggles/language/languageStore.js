import { getDb, updateSingleton } from '../../../core/database/dbInterface.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';

export function getLanguageSettings() {
  const s = getDb().appSettings || {};
  return { language: s.language || 'bn', numberLocale: s.numberLocale || s.language || 'bn' };
}

export function setLanguage(language) {
  const safe = language === 'en' ? 'en' : 'bn';
  updateSingleton('appSettings', { language: safe });
  if (typeof document !== 'undefined') document.documentElement.setAttribute('lang', safe);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { language: safe });
}

export function setNumberLocale(numberLocale) {
  const safe = numberLocale === 'en' ? 'en' : 'bn';
  updateSingleton('appSettings', { numberLocale: safe });
  emit(EVENT_NAMES.SETTINGS_CHANGED, { numberLocale: safe });
}
