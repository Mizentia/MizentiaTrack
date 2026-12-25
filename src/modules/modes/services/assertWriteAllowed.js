import { APP_MODES } from '../../../core/constants/appModes.js';
import { getDb } from '../../../core/database/dbInterface.js';

export class ViewOnlyModeError extends Error {
  constructor(action = 'write') {
    super(`Blocked "${action}": application is in VIEW_ONLY mode.`);
    this.name = 'ViewOnlyModeError';
    this.code = 'VIEW_ONLY_BLOCKED';
  }
}

export function isWriteAllowed(modeOverride = null) {
  const mode = modeOverride || getDb().appSettings?.appMode || APP_MODES.BOTH;
  return mode !== APP_MODES.VIEW_ONLY;
}

export function assertWriteAllowed(action = 'write', modeOverride = null) {
  if (!isWriteAllowed(modeOverride)) {
    throw new ViewOnlyModeError(action);
  }
  return true;
}
