import { ACCOUNT_TYPE_LIST } from '../../../core/constants/accountTypes.js';

export function validateAccount(input) {
  const errors = [];
  if (!input?.name || !String(input.name).trim()) {
    errors.push('Account name is required');
  }
  if (!ACCOUNT_TYPE_LIST.includes(input?.type)) {
    errors.push('Invalid account type');
  }
  if (!Number.isInteger(input?.openingBalance)) {
    errors.push('Opening balance must be an integer in minor units');
  }
  return { valid: errors.length === 0, errors };
}
