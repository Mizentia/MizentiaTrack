export function validateImportSchema(payload) {
  const errors = [];
  if (!payload || typeof payload !== 'object') {
    errors.push('Invalid payload');
    return { valid: false, errors };
  }
  const data = payload.data || payload;
  if (!Array.isArray(data.accounts)) errors.push('Missing accounts array');
  if (!Array.isArray(data.transactions)) errors.push('Missing transactions array');
  return { valid: errors.length === 0, errors };
}
