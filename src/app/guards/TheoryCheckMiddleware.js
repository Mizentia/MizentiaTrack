import { enforceTheoryOnExpense } from '../../modules/theory-100/services/enforceTheoryOnExpense.js';

export function runTheoryMiddleware(expenseDraft) {
  return enforceTheoryOnExpense(expenseDraft);
}
