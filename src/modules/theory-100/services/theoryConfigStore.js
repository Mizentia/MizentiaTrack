import { getDb, updateSingleton } from '../../../core/database/dbInterface.js';
import { DEFAULT_THEORY_CONFIG } from '../../../core/constants/theoryConstants.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';

export function getTheoryConfig() {
  return { ...DEFAULT_THEORY_CONFIG, ...(getDb().theoryConfig || {}) };
}

export function updateTheoryConfig(patch) {
  assertWriteAllowed('updateTheoryConfig');
  const next = updateSingleton('theoryConfig', patch);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { section: 'theoryConfig' });
  return next;
}
