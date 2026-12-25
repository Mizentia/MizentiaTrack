import { LOAN_DIRECTIONS } from '../../../core/constants/loanDirections.js';

export function validateLoan(input) {
  const errors = [];
  if (!input?.personId) errors.push('Person is required');
  if (!input?.accountId) errors.push('Account is required');
  if (!Object.values(LOAN_DIRECTIONS).includes(input?.direction)) {
    errors.push('Invalid loan direction');
  }
  if (!Number.isInteger(input?.principalAmount) || input.principalAmount <= 0) {
    errors.push('Loan amount must be positive');
  }
  return { valid: errors.length === 0, errors };
}
