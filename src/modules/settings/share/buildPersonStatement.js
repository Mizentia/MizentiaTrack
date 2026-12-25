import { listCollection } from '../../../core/database/dbInterface.js';
import { formatMoney } from '../../../core/utils/moneyMath.js';
import { calculateLoanBalance } from '../../family-friends/loans/calculateLoanBalance.js';

export function buildPersonStatement(person, symbol = '৳', numberLocale = 'bn') {
  const loans = listCollection('loans').filter((l) => l.personId === person.id);
  const repayments = listCollection('loanRepayments');
  const lines = [`Person Statement: ${person.name} (${person.relation})`];
  loans.forEach((l) => {
    const st = calculateLoanBalance(l, repayments);
    lines.push(`- ${l.direction}: ${formatMoney(st.remaining, { symbol, numberLocale })} remaining (${st.status})`);
  });
  return lines.join('\n');
}
