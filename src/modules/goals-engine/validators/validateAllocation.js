export function validateAllocation({ goalId, accountId, amount, maxAvailable }) {
  const errors = [];
  if (!goalId) errors.push('Goal is required');
  if (!accountId) errors.push('Account is required');
  if (!Number.isInteger(amount) || amount <= 0) {
    errors.push('Allocation amount must be positive');
  }
  if (typeof maxAvailable === 'number' && amount > maxAvailable) {
    errors.push('Allocation exceeds account free balance');
  }
  return { valid: errors.length === 0, errors };
}
