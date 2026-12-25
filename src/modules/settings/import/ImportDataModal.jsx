import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { parseJsonBackup } from './parseJsonBackup.js';
import { parseCsvTransactions } from './parseCsvTransactions.js';
import { executeCsvImport, executeJsonImport } from './executeDataImport.js';

export function ImportDataModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const [mode, setMode] = useState('MERGE');
  const [status, setStatus] = useState('');

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      if (file.name.endsWith('.csv')) {
        const rows = parseCsvTransactions(text);
        executeCsvImport(rows);
        setStatus(`Imported ${rows.length} CSV rows`);
      } else {
        const parsed = parseJsonBackup(text);
        executeJsonImport(parsed, mode);
        setStatus(`JSON Backup imported (${mode})`);
      }
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('settings.importData')} onClose={onClose}>
      <SelectDropdown
        label="JSON Import Mode"
        value={mode}
        onChange={setMode}
        options={[
          { value: 'MERGE', label: 'Merge with existing' },
          { value: 'REPLACE', label: 'Replace all data' }
        ]}
      />
      <input type="file" accept=".json,.csv" onChange={handleFile} />
      {status ? <p className="text-sm">{status}</p> : null}
      <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
        <Button onClick={onClose}>{t('common.close')}</Button>
      </div>
    </ModalDialog>
  );
}
