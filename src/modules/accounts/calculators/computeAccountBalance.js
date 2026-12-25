import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { LOAN_DIRECTIONS } from '../../../core/constants/loanDirections.js';

export function computeAccountBalance(account, transactions = [], loans = [], loanRepayments = []) {
  if (!account) return 0;
  const accountId = account.id;
  let balance = Math.trunc(Number(account.openingBalance) || 0);

  for (const tx of transactions) {
    if (tx.isDeleted) continue;
    const amt = Math.trunc(Number(tx.amount) || 0);
    const fee = Math.trunc(Number(tx.fee) || 0);
    if (tx.type === TRANSACTION_TYPES.DEPOSIT && tx.accountId === accountId) {
      balance += amt;
    } else if (tx.type === TRANSACTION_TYPES.EXPENSE && tx.accountId === accountId) {
      balance -= amt;
    } else if (tx.type === TRANSACTION_TYPES.TRANSFER) {
      if (tx.accountId === accountId) balance -= amt + fee;
      if (tx.toAccountId === accountId) balance += amt;
    }
  }

  const loanById = new Map();
  for (const loan of loans) {
    if (loan.isDeleted) continue;
    loanById.set(loan.id, loan);
    const principal = Math.trunc(Number(loan.principalAmount) || 0);
    if (loan.accountId === accountId) {
      balance += loan.direction === LOAN_DIRECTIONS.BORROWED ? principal : -principal;
    }
  }

  for (const rep of loanRepayments) {
    if (rep.isDeleted || rep.accountId !== accountId) continue;
    const loan = loanById.get(rep.loanId);
    if (!loan) continue;
    const amt = Math.trunc(Number(rep.amount) || 0);
    balance += loan.direction === LOAN_DIRECTIONS.LENT ? amt : -amt;
  }

  return balance;
}
