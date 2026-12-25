import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { computeAccountBalance } from '../calculators/computeAccountBalance.js';
import { calculateAccountAllocated } from '../../goals-engine/calculators/calculateFreeBalance.js';
import { AccountCard } from '../components/AccountCard.jsx';
import { AccountFormModal } from '../components/AccountFormModal.jsx';
import { TransferFormModal } from '../components/TransferFormModal.jsx';
import { AccountLedgerModal } from '../components/AccountLedgerModal.jsx';
import { AccountAllocationBreakdown } from '../components/AccountAllocationBreakdown.jsx';

export function AccountsPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [showAdd, setShowAdd] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [ledgerAcc, setLedgerAcc] = useState(null);

  const accounts = listCollection('accounts');
  const txs = listCollection('transactions');
  const loans = listCollection('loans');
  const reps = listCollection('loanRepayments');
  const allocs = listCollection('goalAllocations');

  const items = accounts.map((account) => {
    const actualBalance = computeAccountBalance(account, txs, loans, reps);
    const allocatedBalance = calculateAccountAllocated(account.id, allocs);
    return { account, actualBalance, allocatedBalance, freeBalance: actualBalance - allocatedBalance };
  });

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">🏦 {t('accounts.title')}</h2>
        {canWrite ? (
          <div className="flex-row">
            <Button variant="primary" onClick={() => setShowAdd(true)}>{t('accounts.newAccount')}</Button>
            <Button onClick={() => setShowTransfer(true)}>{t('accounts.newTransfer')}</Button>
          </div>
        ) : null}
      </div>
      <div className="grid-3">
        {items.map((item) => (
          <AccountCard key={item.account.id} item={item} onViewLedger={setLedgerAcc} />
        ))}
      </div>
      <AccountAllocationBreakdown />
      <AccountFormModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
      <TransferFormModal isOpen={showTransfer} onClose={() => setShowTransfer(false)} />
      <AccountLedgerModal account={ledgerAcc} onClose={() => setLedgerAcc(null)} />
    </div>
  );
}
