import { PROJECT_STATUS_LIST } from '../../../core/constants/projectStatuses.js';

export function validateProject(input) {
  const errors = [];
  if (!input?.name || !String(input.name).trim()) {
    errors.push('Project name is required');
  }
  if (input?.status && !PROJECT_STATUS_LIST.includes(input.status)) {
    errors.push('Invalid project status');
  }
  if (Array.isArray(input?.partners)) {
    const totalShare = input.partners.reduce((s, p) => s + (Number(p.sharePercent) || 0), 0);
    if (totalShare > 100) {
      errors.push('Total partner sharePercent cannot exceed 100');
    }
  }
  return { valid: errors.length === 0, errors };
}
