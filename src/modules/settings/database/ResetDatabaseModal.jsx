import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { exportJsonBackup } from '../export/buildJsonBackup.js';
import { executeFactoryReset } from './databaseMaintenanceService.js';

export function ResetDatabaseModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const [confirmText, setConfirmText] = useState('');

  function handleReset() {
    if (confirmText !== 'RESET') return;
    executeFactoryReset();
    setConfirmText('');
    onClose();
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('settings.factoryReset')} onClose={onClose}>
      <p className="text-danger text-sm">{t('settings.resetWarning')}</p>
      <Button variant="primary" onClick={() => exportJsonBackup()}>⬇ JSON Backup</Button>
      <TextInput label='Type "RESET" to confirm' value={confirmText} onChange={setConfirmText} />
      <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
        <Button onClick={onClose}>{t('common.cancel')}</Button>
        <Button variant="danger" disabled={confirmText !== 'RESET'} onClick={handleReset}>
          {t('common.confirm')}
        </Button>
      </div>
    </ModalDialog>
  );
}
