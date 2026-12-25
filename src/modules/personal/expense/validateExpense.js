export function validateExpense(input) {
  const errors = [];
  if (!Number.isInteger(input?.amount) || input.amount <= 0) {
    errors.push('Expense amount must be positive');
  }
  if (!input?.accountId) {
    errors.push('Account is required');
  }
  return { valid: errors.length === 0, errors };
}
