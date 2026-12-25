import React, { useState } from 'react';
import { getById, listCollection } from '../../../core/database/dbInterface.js';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { PersonProfileHeader } from '../people/PersonProfileHeader.jsx';
import { PersonTargetCard } from '../target/PersonTargetCard.jsx';
import { PersonTargetFormModal } from '../target/PersonTargetFormModal.jsx';
import { PersonExpenseList } from '../expense/PersonExpenseList.jsx';
import { LoanList } from '../loans/LoanList.jsx';
import { RepaymentModal } from '../loans/RepaymentModal.jsx';

export function PersonDetailPage({ personId, onBack }) {
  useDbTick();
  const [editTarget, setEditTarget] = useState(false);
  const [repayLoan, setRepayLoan] = useState(null);

  const person = getById('people', personId);
  if (!person) return null;

  const txs = listCollection('transactions').filter((tx) => tx.personId === person.id);
  const spent = txs.reduce((s, tx) => s + (tx.amount || 0), 0);
  const loans = listCollection('loans').filter((l) => l.personId === person.id);
  const repayments = listCollection('loanRepayments');
  const peopleMap = new Map([[person.id, person]]);

  return (
    <div className="flex-col">
      <PersonProfileHeader person={person} onBack={onBack} />
      <PersonTargetCard person={person} spent={spent} onEdit={() => setEditTarget(true)} />
      <LoanList loans={loans} repayments={repayments} peopleMap={peopleMap} onRepay={setRepayLoan} />
      <PersonExpenseList items={txs} peopleMap={peopleMap} />
      <PersonTargetFormModal isOpen={editTarget} person={person} onClose={() => setEditTarget(false)} />
      <RepaymentModal loan={repayLoan} onClose={() => setRepayLoan(null)} />
    </div>
  );
}
