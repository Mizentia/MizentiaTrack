import {
  insertRecord,
  listCollection,
  softDeleteRecord,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { GOAL_PRIORITY, GOAL_SCOPES, GOAL_STATUS } from '../../../core/constants/goalTypes.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { validateGoal } from '../validators/validateGoal.js';

export function listGoals(scope = null) {
  const rows = listCollection('goals');
  return scope ? rows.filter((g) => g.scope === scope) : rows;
}

export function createGoal(input) {
  assertWriteAllowed('createGoal');
  const check = validateGoal(input);
  if (!check.valid) throw new Error(check.errors.join(', '));
  pushUndoSnapshot();
  const goal = {
    ...createMetaFields('goal'),
    title: input.title.trim(),
    description: input.description || '',
    goalType: input.goalType,
    scope: input.scope || GOAL_SCOPES.GLOBAL,
    refId: input.refId || null,
    targetAmount: input.targetAmount,
    priority: input.priority || GOAL_PRIORITY.MEDIUM,
    deadline: input.deadline || null,
    preferredAccountId: input.preferredAccountId || null,
    autoSavePercent: Number(input.autoSavePercent || 0),
    status: GOAL_STATUS.ACTIVE,
    achievedAt: null,
    fulfillmentTxId: null,
    icon: input.icon || '🎯',
    color: input.color || '#8b5cf6'
  };
  insertRecord('goals', goal);
  logAudit('goals', goal.id, AUDIT_ACTIONS.CREATE, `Created goal ${goal.title}`);
  emit(EVENT_NAMES.GOAL_CHANGED, { id: goal.id });
  return goal;
}

export function updateGoal(id, patch) {
  assertWriteAllowed('updateGoal');
  pushUndoSnapshot();
  const updated = updateRecord('goals', id, patch);
  logAudit('goals', id, AUDIT_ACTIONS.UPDATE, `Updated goal ${id}`);
  emit(EVENT_NAMES.GOAL_CHANGED, { id });
  return updated;
}

export function deleteGoal(id) {
  assertWriteAllowed('deleteGoal');
  pushUndoSnapshot();
  const res = softDeleteRecord('goals', id);
  logAudit('goals', id, AUDIT_ACTIONS.DELETE, `Deleted goal ${id}`);
  emit(EVENT_NAMES.GOAL_CHANGED, { id });
  return res;
}

export function addGoalMilestone(goalId, title, milestoneAmount) {
  assertWriteAllowed('addGoalMilestone');
  const ms = {
    ...createMetaFields('gms'),
    goalId,
    title: title.trim(),
    milestoneAmount,
    isReached: false,
    reachedAt: null
  };
  insertRecord('goalMilestones', ms);
  emit(EVENT_NAMES.GOAL_CHANGED, { id: goalId });
  return ms;
}
