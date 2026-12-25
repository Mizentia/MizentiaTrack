import { insertRecord } from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { TRANSACTION_SCOPES, TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { THEORY_STATUS } from '../../../core/constants/theoryConstants.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { enforceTheoryOnExpense } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { recordTheoryViolation } from '../../theory-100/services/violationLogRepository.js';
import { validateTransfer } from '../validators/validateTransfer.js';

export function createTransfer(input) {
  assertWriteAllowed('createTransfer');
  const check = validateTransfer(input);
  if (!check.valid) throw new Error(check.errors.join(', '));

  const txDate = input.date || todayIsoDate();
  let theoryStatus = THEORY_STATUS.EXEMPT;
  let theoryOutcome = null;

  if (input.fee > 0) {
    theoryOutcome = enforceTheoryOnExpense({
      amount: input.fee,
      date: txDate,
      overrideApproved: input.overrideApproved,
      overrideReason: input.overrideReason
    });
    if (!theoryOutcome.allowed) {
      throw new Error(`100% Theory check failed on transfer fee: ${theoryOutcome.reason}`);
    }
    theoryStatus = theoryOutcome.theoryStatus;
  }

  pushUndoSnapshot();
  const tx = {
    ...createMetaFields('trf'),
    scope: TRANSACTION_SCOPES.PERSONAL,
    type: TRANSACTION_TYPES.TRANSFER,
    amount: input.amount,
    fee: input.fee || 0,
    accountId: input.accountId,
    toAccountId: input.toAccountId,
    categoryId: 'cat_transfer',
    projectId: null,
    personId: null,
    goalId: null,
    tags: input.tags || [],
    date: txDate,
    note: input.note || '',
    receiptRef: null,
    theoryStatus
  };
  insertRecord('transactions', tx);
  if (theoryOutcome?.logViolation) {
    const ev = theoryOutcome.evaluation;
    recordTheoryViolation({
      transactionId: tx.id,
      date: txDate,
      expenseAmount: input.fee,
      dailyTotalAtTime: ev.dailyTotal,
      requiredBalance: ev.requiredBalance,
      actualBalance: ev.balanceBefore,
      shortfall: ev.shortfall,
      overrideReason: input.overrideReason || 'Transfer fee advisory breach'
    });
  }
  logAudit('transactions', tx.id, AUDIT_ACTIONS.CREATE, `Transfer ${tx.amount} (fee ${tx.fee})`);
  emit(EVENT_NAMES.TRANSACTION_CHANGED, { id: tx.id });
  return tx;
}
