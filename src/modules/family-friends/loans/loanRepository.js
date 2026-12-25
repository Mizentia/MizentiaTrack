import {
  getById,
  insertRecord,
  listCollection,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { LOAN_STATUSES } from '../../../core/constants/loanDirections.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { calculateLoanBalance } from './calculateLoanBalance.js';
import { validateLoan } from './validateLoan.js';

export function listLoans() {
  return listCollection('loans');
}

export function listLoanRepayments(loanId = null) {
  const rows = listCollection('loanRepayments');
  return loanId ? rows.filter((r) => r.loanId === loanId) : rows;
}

export function createLoan(input) {
  assertWriteAllowed('createLoan');
  const check = validateLoan(input);
  if (!check.valid) throw new Error(check.errors.join(', '));
  pushUndoSnapshot();
  const loan = {
    ...createMetaFields('loan'),
    personId: input.personId,
    direction: input.direction,
    principalAmount: input.principalAmount,
    accountId: input.accountId,
    date: input.date || todayIsoDate(),
    dueDate: input.dueDate || null,
    status: LOAN_STATUSES.OPEN,
    note: input.note || ''
  };
  insertRecord('loans', loan);
  logAudit('loans', loan.id, AUDIT_ACTIONS.CREATE, `${loan.direction} ${loan.principalAmount}`);
  emit(EVENT_NAMES.LOAN_CHANGED, { id: loan.id });
  return loan;
}

export function recordLoanRepayment({ loanId, amount, accountId, date, note = '' }) {
  assertWriteAllowed('recordLoanRepayment');
  const loan = getById('loans', loanId);
  if (!loan) throw new Error('Loan not found');
  const repayments = listLoanRepayments(loanId);
  const { remaining } = calculateLoanBalance(loan, repayments);
  if (!Number.isInteger(amount) || amount <= 0 || amount > remaining) {
    throw new Error('Repayment exceeds remaining loan balance');
  }
  pushUndoSnapshot();
  const rep = {
    ...createMetaFields('lrep'),
    loanId,
    amount,
    accountId,
    date: date || todayIsoDate(),
    note
  };
  insertRecord('loanRepayments', rep);
  const nextState = calculateLoanBalance(loan, [...repayments, rep]);
  updateRecord('loans', loanId, { status: nextState.status });
  logAudit('loanRepayments', rep.id, AUDIT_ACTIONS.CREATE, `Repaid ${amount} on ${loanId}`);
  emit(EVENT_NAMES.LOAN_CHANGED, { id: loanId });
  return rep;
}
