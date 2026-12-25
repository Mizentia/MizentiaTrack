import React from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { triggerPrintSummary } from '../../analytics/services/buildPrintableSummary.js';
import { exportJsonBackup } from './buildJsonBackup.js';
import { exportTransactionsCsv } from './buildCsvExport.js';

export function ExportDataModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  return (
    <ModalDialog isOpen={isOpen} title={t('settings.exportData')} onClose={onClose}>
      <div className="flex-col">
        <Button variant="primary" onClick={() => exportJsonBackup()}>⬇ JSON Full Backup</Button>
        <Button variant="success" onClick={() => exportTransactionsCsv()}>⬇ CSV / Excel Ledger</Button>
        <Button onClick={() => triggerPrintSummary()}>🖨️ Print / PDF Summary</Button>
      </div>
    </ModalDialog>
  );
}
