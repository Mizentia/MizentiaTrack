import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { buildTextSummary } from './buildTextSummary.js';
import { shareTextContent } from './webShareAdapter.js';

export function ShareCenterModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const { symbol, numberLocale } = useCurrency();
  const [feedback, setFeedback] = useState('');
  const summary = buildTextSummary(symbol, numberLocale);

  async function handleShare() {
    const res = await shareTextContent('Money_Tracker Summary', summary);
    setFeedback(res.ok ? `Shared via ${res.channel}` : 'Share unavailable');
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('settings.shareCenter')} onClose={onClose}>
      <pre className="card text-sm" style={{ whiteSpace: 'pre-wrap' }}>{summary}</pre>
      {feedback ? <p className="text-success text-sm">{feedback}</p> : null}
      <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
        <Button variant="primary" onClick={handleShare}>{t('settings.webShare')}</Button>
        <Button onClick={onClose}>{t('common.close')}</Button>
      </div>
    </ModalDialog>
  );
}
