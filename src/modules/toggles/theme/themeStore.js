import { getDb, updateSingleton } from '../../../core/database/dbInterface.js';
import { THEMES } from '../../../core/constants/themes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { applyThemeTokens } from './applyThemeTokens.js';

export function getTheme() {
  return getDb().appSettings?.theme || THEMES.DARK;
}

export function setTheme(theme) {
  const safe = Object.values(THEMES).includes(theme) ? theme : THEMES.DARK;
  updateSingleton('appSettings', { theme: safe });
  applyThemeTokens(safe);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { theme: safe });
}
