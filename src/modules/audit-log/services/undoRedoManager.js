import { getDb, saveDb } from '../../../core/database/dbInterface.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';

const MAX_HISTORY = 20;
const undoStack = [];
const redoStack = [];

export function pushUndoSnapshot() {
  undoStack.push(JSON.stringify(getDb()));
  if (undoStack.length > MAX_HISTORY) undoStack.shift();
  redoStack.length = 0;
}

export function canUndo() {
  return undoStack.length > 0;
}

export function canRedo() {
  return redoStack.length > 0;
}

export function performUndo() {
  assertWriteAllowed('undo');
  if (!undoStack.length) return false;
  redoStack.push(JSON.stringify(getDb()));
  const prev = undoStack.pop();
  saveDb(JSON.parse(prev));
  emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { source: 'undo' });
  return true;
}

export function performRedo() {
  assertWriteAllowed('redo');
  if (!redoStack.length) return false;
  undoStack.push(JSON.stringify(getDb()));
  const next = redoStack.pop();
  saveDb(JSON.parse(next));
  emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { source: 'redo' });
  return true;
}
