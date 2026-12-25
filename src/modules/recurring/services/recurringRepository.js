import {
  insertRecord,
  listCollection,
  softDeleteRecord,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { TRANSACTION_SCOPES } from '../../../core/constants/transactionTypes.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';

export function listRecurringRules() {
  return listCollection('recurringRules');
}

export function createRecurringRule(input) {
  assertWriteAllowed('createRecurringRule');
  const rec = {
    ...createMetaFields('recr'),
    title: String(input.title || '').trim(),
    scope: input.scope || TRANSACTION_SCOPES.PERSONAL,
    type: input.type,
    amount: Math.trunc(Number(input.amount) || 0),
    accountId: input.accountId,
    categoryId: input.categoryId || 'cat_misc',
    frequency: input.frequency || 'MONTHLY',
    nextRunDate: input.nextRunDate || todayIsoDate(),
    autoPost: Boolean(input.autoPost),
    isActive: true
  };
  insertRecord('recurringRules', rec);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { section: 'recurring' });
  return rec;
}

export function toggleRecurringRule(id, isActive) {
  assertWriteAllowed('toggleRecurringRule');
  const res = updateRecord('recurringRules', id, { isActive: Boolean(isActive) });
  emit(EVENT_NAMES.SETTINGS_CHANGED, { section: 'recurring' });
  return res;
}

export function deleteRecurringRule(id) {
  assertWriteAllowed('deleteRecurringRule');
  const res = softDeleteRecord('recurringRules', id);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { section: 'recurring' });
  return res;
}
