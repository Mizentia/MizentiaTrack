import { APP_MODES } from '../../../core/constants/appModes.js';
import { getDb, updateSingleton } from '../../../core/database/dbInterface.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';

export function getAppMode() {
  return getDb().appSettings?.appMode || APP_MODES.BOTH;
}

export function setAppMode(nextMode) {
  if (!Object.values(APP_MODES).includes(nextMode)) {
    throw new Error(`Invalid app mode: ${nextMode}`);
  }
  updateSingleton('appSettings', { appMode: nextMode });
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-mode', nextMode);
  }
  emit(EVENT_NAMES.MODE_CHANGED, { mode: nextMode });
  return nextMode;
}
