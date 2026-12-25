import { PERSON_RELATIONS } from '../../../core/constants/loanDirections.js';

export function validatePerson(input) {
  const errors = [];
  if (!input?.name || !String(input.name).trim()) {
    errors.push('Person name is required');
  }
  if (input?.relation && !Object.values(PERSON_RELATIONS).includes(input.relation)) {
    errors.push('Invalid relation');
  }
  return { valid: errors.length === 0, errors };
}
