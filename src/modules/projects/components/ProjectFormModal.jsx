import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { createProject } from '../services/projectRepository.js';

export function ProjectFormModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [capital, setCapital] = useState('0');
  const [budgetLimit, setBudgetLimit] = useState('');
  const [targetProfit, setTargetProfit] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [sharePercent, setSharePercent] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      const partners = partnerName.trim()
        ? [{ name: partnerName.trim(), sharePercent: Number(sharePercent) || 0 }]
        : [];
      createProject({
        name,
        description,
        capital: toMinorUnits(capital),
        budgetLimit: budgetLimit ? toMinorUnits(budgetLimit) : null,
        targetProfit: targetProfit ? toMinorUnits(targetProfit) : null,
        partners
      });
      setName('');
      setDescription('');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('project.newProject')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <TextInput label={t('project.projectName')} value={name} onChange={setName} required />
        <TextInput label={t('project.description')} value={description} onChange={setDescription} />
        <div className="grid-2">
          <AmountInput label={t('project.capital')} value={capital} onChange={setCapital} symbol={symbol} />
          <AmountInput label={t('project.budgetLimit')} value={budgetLimit} onChange={setBudgetLimit} symbol={symbol} />
        </div>
        <AmountInput label={t('project.targetProfit')} value={targetProfit} onChange={setTargetProfit} symbol={symbol} />
        <div className="grid-2">
          <TextInput label={t('project.partnerName')} value={partnerName} onChange={setPartnerName} />
          <TextInput label={t('project.sharePercent')} type="number" value={sharePercent} onChange={setSharePercent} />
        </div>
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
