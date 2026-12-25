import React, { useState } from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { listAuditLogs } from '../services/auditLogRepository.js';
import { canRedo, canUndo, performRedo, performUndo } from '../services/undoRedoManager.js';
import { AuditLogRow } from '../components/AuditLogRow.jsx';
import { RecycleBinPage } from './RecycleBinPage.jsx';

export function AuditLogPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [tab, setTab] = useState('audit');
  const logs = listAuditLogs(100);

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">📜 {t('auditLog.title')}</h2>
        {canWrite ? (
          <div className="flex-row">
            <Button disabled={!canUndo()} onClick={() => performUndo()}>↶ {t('auditLog.undo')}</Button>
            <Button disabled={!canRedo()} onClick={() => performRedo()}>↷ {t('auditLog.redo')}</Button>
          </div>
        ) : null}
      </div>
      <div className="flex-row">
        <Button variant={tab === 'audit' ? 'primary' : 'default'} onClick={() => setTab('audit')}>{t('auditLog.auditTab')}</Button>
        <Button variant={tab === 'trash' ? 'primary' : 'default'} onClick={() => setTab('trash')}>{t('auditLog.trashTab')}</Button>
      </div>
      {tab === 'audit' ? (
        <div className="card table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('common.date')}</th>
                <th>{t('auditLog.action')}</th>
                <th>{t('auditLog.entity')}</th>
                <th>{t('common.note')}</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((entry) => <AuditLogRow key={entry.id} entry={entry} />)}
            </tbody>
          </table>
        </div>
      ) : (
        <RecycleBinPage />
      )}
    </div>
  );
}
