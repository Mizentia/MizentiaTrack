import {
  insertRecord,
  listCollection,
  softDeleteRecord,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { PROJECT_STATUSES } from '../../../core/constants/projectStatuses.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { validateProject } from '../validators/validateProject.js';

export function listProjects() {
  return listCollection('projects');
}

export function createProject(input) {
  assertWriteAllowed('createProject');
  const check = validateProject(input);
  if (!check.valid) throw new Error(check.errors.join(', '));
  pushUndoSnapshot();
  const rec = {
    ...createMetaFields('prj'),
    name: input.name.trim(),
    description: input.description || '',
    capital: Math.trunc(Number(input.capital) || 0),
    status: input.status || PROJECT_STATUSES.ACTIVE,
    startDate: input.startDate || todayIsoDate(),
    endDate: input.endDate || null,
    budgetLimit: input.budgetLimit || null,
    targetProfit: input.targetProfit || null,
    partners: input.partners || []
  };
  insertRecord('projects', rec);
  logAudit('projects', rec.id, AUDIT_ACTIONS.CREATE, `Created project ${rec.name}`);
  emit(EVENT_NAMES.PROJECT_CHANGED, { id: rec.id });
  return rec;
}

export function updateProject(id, patch) {
  assertWriteAllowed('updateProject');
  pushUndoSnapshot();
  const updated = updateRecord('projects', id, patch);
  emit(EVENT_NAMES.PROJECT_CHANGED, { id });
  return updated;
}

export function deleteProject(id) {
  assertWriteAllowed('deleteProject');
  pushUndoSnapshot();
  const res = softDeleteRecord('projects', id);
  logAudit('projects', id, AUDIT_ACTIONS.DELETE, `Deleted project ${id}`);
  emit(EVENT_NAMES.PROJECT_CHANGED, { id });
  return res;
}
