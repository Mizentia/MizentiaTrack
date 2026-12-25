import test from 'node:test';
import assert from 'node:assert/strict';
import { APP_MODES } from '../src/core/constants/appModes.js';
import { resetDatabase } from '../src/core/database/dbInterface.js';
import { toMinorUnits } from '../src/core/utils/moneyMath.js';
import { setAppMode } from '../src/modules/modes/services/modeStore.js';
import { assertWriteAllowed, ViewOnlyModeError } from '../src/modules/modes/services/assertWriteAllowed.js';
import { createDeposit } from '../src/modules/personal/deposit/depositService.js';
import { createAccount } from '../src/modules/accounts/services/accountRepository.js';

test('assertWriteAllowed blocks all write services in VIEW_ONLY mode', () => {
  resetDatabase(true);
  setAppMode(APP_MODES.VIEW_ONLY);

  assert.throws(() => assertWriteAllowed('testAction'), ViewOnlyModeError);
  assert.throws(
    () => createDeposit({ amount: toMinorUnits(100), accountId: 'acc_cash' }),
    ViewOnlyModeError
  );
  assert.throws(
    () => createAccount({ name: 'Test', type: 'CASH', openingBalance: 0 }),
    ViewOnlyModeError
  );

  setAppMode(APP_MODES.MANUAL_INPUT);
  assert.equal(assertWriteAllowed('testAction'), true);

  setAppMode(APP_MODES.BOTH);
  assert.equal(assertWriteAllowed('testAction'), true);
});
