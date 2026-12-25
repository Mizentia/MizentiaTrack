import { getDb, updateSingleton } from '../../../core/database/dbInterface.js';
import { FONT_FAMILIES, FONT_SCALES } from '../../../core/constants/fonts.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { applyFontTokens } from './applyFontTokens.js';

export function getFontSettings() {
  const s = getDb().appSettings || {};
  return { fontFamily: s.fontFamily || 'hind', fontScale: s.fontScale || 100 };
}

export function setFontFamily(fontFamily) {
  const safe = FONT_FAMILIES[fontFamily] ? fontFamily : 'hind';
  const cur = getFontSettings();
  updateSingleton('appSettings', { fontFamily: safe });
  applyFontTokens(safe, cur.fontScale);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { fontFamily: safe });
}

export function setFontScale(fontScale) {
  const safe = FONT_SCALES.includes(Number(fontScale)) ? Number(fontScale) : 100;
  const cur = getFontSettings();
  updateSingleton('appSettings', { fontScale: safe });
  applyFontTokens(cur.fontFamily, safe);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { fontScale: safe });
}
