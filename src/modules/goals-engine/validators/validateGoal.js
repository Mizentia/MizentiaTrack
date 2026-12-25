import { GOAL_TYPES } from '../../../core/constants/goalTypes.js';

export function validateGoal(input) {
  const errors = [];
  if (!input?.title || !String(input.title).trim()) {
    errors.push('Goal title is required');
  }
  if (!Object.values(GOAL_TYPES).includes(input?.goalType)) {
    errors.push('Invalid goal type');
  }
  if (!Number.isInteger(input?.targetAmount) || input.targetAmount <= 0) {
    errors.push('Target amount must be positive');
  }
  const autoSave = Number(input?.autoSavePercent ?? 0);
  if (autoSave < 0 || autoSave > 100) {
    errors.push('Auto-save percent must be between 0 and 100');
  }
  return { valid: errors.length === 0, errors };
}
