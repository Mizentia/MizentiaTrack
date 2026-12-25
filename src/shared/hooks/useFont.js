import { getDb } from '../../core/database/dbInterface.js';
import { EVENT_NAMES } from '../../core/events/eventNames.js';
import { useDbTick } from './useDbTick.js';

export function useFont() {
  useDbTick([EVENT_NAMES.SETTINGS_CHANGED, EVENT_NAMES.DATA_IMPORTED_OR_RESET]);
  const s = getDb().appSettings || {};
  return {
    fontFamily: s.fontFamily || 'hind',
    fontScale: s.fontScale || 100
  };
}
