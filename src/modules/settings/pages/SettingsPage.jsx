import React, { useState } from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { DatabaseStatusCard } from '../database/DatabaseStatusCard.jsx';
import { ResetDatabaseModal } from '../database/ResetDatabaseModal.jsx';
import { CloudSyncPanel } from '../database/CloudSyncPanel.jsx';
import { ImportDataModal } from '../import/ImportDataModal.jsx';
import { ExportDataModal } from '../export/ExportDataModal.jsx';
import { ShareCenterModal } from '../share/ShareCenterModal.jsx';
import { PinSetupModal } from '../security/PinSetupModal.jsx';
import { AutoLockSettings } from '../security/AutoLockSettings.jsx';
import { CurrencySelector } from '../security/CurrencySelector.jsx';
import { AppearanceSettingsCard } from '../security/AppearanceSettingsCard.jsx';

export function SettingsPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [modal, setModal] = useState(null);

  return (
    <div className="flex-col">
      <h2 className="text-xl font-bold">⚙️ {t('settings.title')}</h2>
      <AppearanceSettingsCard />
      <CloudSyncPanel />
      <div className="grid-2">
        <div className="card flex-col">
          <CurrencySelector />
          <AutoLockSettings />
          {canWrite ? <Button variant="primary" onClick={() => setModal('pin')}>🔐 {t('settings.setPin')}</Button> : null}
        </div>
        <div className="card flex-col">
          <h3 className="font-bold">📦 {t('settings.exportData')}</h3>
          <Button variant="primary" onClick={() => setModal('export')}>⬇ {t('settings.exportData')}</Button>
          {canWrite ? <Button onClick={() => setModal('import')}>⬆ {t('settings.importData')}</Button> : null}
          <Button variant="success" onClick={() => setModal('share')}>📤 {t('settings.shareCenter')}</Button>
        </div>
      </div>
      <DatabaseStatusCard onOpenReset={() => setModal('reset')} />
      <ResetDatabaseModal isOpen={modal === 'reset'} onClose={() => setModal(null)} />
      <ImportDataModal isOpen={modal === 'import'} onClose={() => setModal(null)} />
      <ExportDataModal isOpen={modal === 'export'} onClose={() => setModal(null)} />
      <ShareCenterModal isOpen={modal === 'share'} onClose={() => setModal(null)} />
      <PinSetupModal isOpen={modal === 'pin'} onClose={() => setModal(null)} />
    </div>
  );
}
