import {
  insertRecord,
  listCollection,
  softDeleteRecord,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { LOAN_STATUSES, PERSON_RELATIONS } from '../../../core/constants/loanDirections.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { validatePerson } from './validatePerson.js';

export function listPeople() {
  return listCollection('people');
}

export function hasOpenLoans(personId) {
  return listCollection('loans').some(
    (l) => l.personId === personId && l.status !== LOAN_STATUSES.SETTLED
  );
}

export function createPerson(input) {
  assertWriteAllowed('createPerson');
  const check = validatePerson(input);
  if (!check.valid) throw new Error(check.errors.join(', '));
  pushUndoSnapshot();
  const rec = {
    ...createMetaFields('per'),
    name: input.name.trim(),
    relation: input.relation || PERSON_RELATIONS.FAMILY,
    phone: input.phone || '',
    avatarColor: input.avatarColor || '#6366f1',
    monthlyTarget: input.monthlyTarget || null,
    note: input.note || ''
  };
  insertRecord('people', rec);
  logAudit('people', rec.id, AUDIT_ACTIONS.CREATE, `Added person ${rec.name}`);
  emit(EVENT_NAMES.PERSON_CHANGED, { id: rec.id });
  return rec;
}

export function updatePerson(id, patch) {
  assertWriteAllowed('updatePerson');
  pushUndoSnapshot();
  const updated = updateRecord('people', id, patch);
  emit(EVENT_NAMES.PERSON_CHANGED, { id });
  return updated;
}

export function deletePerson(id) {
  assertWriteAllowed('deletePerson');
  pushUndoSnapshot();
  const res = softDeleteRecord('people', id);
  logAudit('people', id, AUDIT_ACTIONS.DELETE, `Deleted person ${id}`);
  emit(EVENT_NAMES.PERSON_CHANGED, { id });
  return res;
}
