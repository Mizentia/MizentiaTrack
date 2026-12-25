import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { TRANSACTION_SCOPES } from '../../../core/constants/transactionTypes.js';
import { Button } from '../../../shared/components/Button.jsx';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { deletePerson, hasOpenLoans } from '../people/personRepository.js';
import { PersonList } from '../people/PersonList.jsx';
import { PersonFormModal } from '../people/PersonFormModal.jsx';
import { PersonExpenseList } from '../expense/PersonExpenseList.jsx';
import { PersonExpenseFormModal } from '../expense/PersonExpenseFormModal.jsx';
import { LoanList } from '../loans/LoanList.jsx';
import { LoanFormModal } from '../loans/LoanFormModal.jsx';
import { RepaymentModal } from '../loans/RepaymentModal.jsx';
import { DueReminderBanner } from '../loans/DueReminderBanner.jsx';
import { PersonDetailPage } from './PersonDetailPage.jsx';

export function FamilyFriendsPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [tab, setTab] = useState('people');
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [repayLoan, setRepayLoan] = useState(null);
  const [delTarget, setDelTarget] = useState(null);

  const people = listCollection('people');
  const peopleMap = new Map(people.map((p) => [p.id, p]));
  const expenses = listCollection('transactions').filter((tx) => tx.scope === TRANSACTION_SCOPES.FAMILY_FRIEND);
  const loans = listCollection('loans');
  const repayments = listCollection('loanRepayments');

  if (selected) return <PersonDetailPage personId={selected.id} onBack={() => setSelected(null)} />;

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">👨‍👩‍👦 {t('familyFriends.title')}</h2>
        {canWrite ? (
          <div className="flex-row">
            <Button variant="primary" onClick={() => setModal('person')}>{t('familyFriends.newPerson')}</Button>
            <Button variant="danger" onClick={() => setModal('expense')}>{t('familyFriends.addExpense')}</Button>
            <Button onClick={() => setModal('loan')}>{t('familyFriends.addLoan')}</Button>
          </div>
        ) : null}
      </div>
      <DueReminderBanner loans={loans} />
      <div className="flex-row">
        <Button variant={tab === 'people' ? 'primary' : 'default'} onClick={() => setTab('people')}>{t('familyFriends.tabPeople')}</Button>
        <Button variant={tab === 'expenses' ? 'primary' : 'default'} onClick={() => setTab('expenses')}>{t('familyFriends.tabExpenses')}</Button>
        <Button variant={tab === 'loans' ? 'primary' : 'default'} onClick={() => setTab('loans')}>{t('familyFriends.tabLoans')}</Button>
      </div>
      {tab === 'people' ? <PersonList people={people} onView={setSelected} onDelete={setDelTarget} /> : null}
      {tab === 'expenses' ? <PersonExpenseList items={expenses} peopleMap={peopleMap} /> : null}
      {tab === 'loans' ? <LoanList loans={loans} repayments={repayments} peopleMap={peopleMap} onRepay={setRepayLoan} /> : null}
      <PersonFormModal isOpen={modal === 'person'} onClose={() => setModal(null)} />
      <PersonExpenseFormModal isOpen={modal === 'expense'} onClose={() => setModal(null)} people={people} />
      <LoanFormModal isOpen={modal === 'loan'} onClose={() => setModal(null)} people={people} />
      <RepaymentModal loan={repayLoan} onClose={() => setRepayLoan(null)} />
      <ConfirmDialog
        isOpen={Boolean(delTarget)}
        title={t('common.delete')}
        message={delTarget && hasOpenLoans(delTarget.id) ? t('familyFriends.openLoanWarning') : `${t('common.delete')}: ${delTarget?.name}?`}
        onCancel={() => setDelTarget(null)}
        onConfirm={() => { deletePerson(delTarget.id); setDelTarget(null); }}
      />
    </div>
  );
}
