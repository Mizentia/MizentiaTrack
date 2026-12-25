import { assertWriteAllowed, isWriteAllowed } from '../../modules/modes/services/assertWriteAllowed.js';

export function guardWriteAction(actionName, fn) {
  assertWriteAllowed(actionName);
  return fn();
}

export { assertWriteAllowed, isWriteAllowed };
