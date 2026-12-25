export function validateTransfer(input) {
  const errors = [];
  if (!input?.accountId || !input?.toAccountId) {
    errors.push('Both source and destination accounts are required');
  }
  if (input?.accountId && input?.accountId === input?.toAccountId) {
    errors.push('Source and destination accounts must differ');
  }
  if (!Number.isInteger(input?.amount) || input.amount <= 0) {
    errors.push('Transfer amount must be positive');
  }
  if (!Number.isInteger(input?.fee) || input.fee < 0) {
    errors.push('Transfer fee cannot be negative');
  }
  return { valid: errors.length === 0, errors };
}
