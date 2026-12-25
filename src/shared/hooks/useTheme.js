import { getDb } from '../../core/database/dbInterface.js';
import { EVENT_NAMES } from '../../core/events/eventNames.js';
import { useDbTick } from './useDbTick.js';

export function useTheme() {
  useDbTick([EVENT_NAMES.SETTINGS_CHANGED, EVENT_NAMES.DATA_IMPORTED_OR_RESET]);
  const theme = getDb().appSettings?.theme || 'DARK';
  return { theme };
}
