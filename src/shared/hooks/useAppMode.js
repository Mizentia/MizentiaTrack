import { getDb } from '../../core/database/dbInterface.js';
import { APP_MODES } from '../../core/constants/appModes.js';
import { EVENT_NAMES } from '../../core/events/eventNames.js';
import { useDbTick } from './useDbTick.js';

export function useAppMode() {
  useDbTick([EVENT_NAMES.MODE_CHANGED, EVENT_NAMES.DATA_IMPORTED_OR_RESET]);
  const mode = getDb().appSettings?.appMode || APP_MODES.BOTH;
  return {
    mode,
    isViewOnly: mode === APP_MODES.VIEW_ONLY,
    isManualInput: mode === APP_MODES.MANUAL_INPUT,
    isBoth: mode === APP_MODES.BOTH,
    canWrite: mode !== APP_MODES.VIEW_ONLY
  };
}
