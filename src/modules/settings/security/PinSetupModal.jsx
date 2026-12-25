import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { updateSingleton } from '../../../core/database/dbInterface.js';
import { generateSalt, hashPin } from '../../../core/security/pinHashUtil.js';
import { unlockSession } from '../../../core/security/sessionLockManager.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';

export function PinSetupModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  async function handleSave(e) {
    e.preventDefault();
    if (!/^\d{4,6}$/.test(pin)) {
      setError('PIN must be 4 to 6 digits');
      return;
    }
    const pinSalt = generateSalt();
    const pinHash = await hashPin(pin, pinSalt);
    updateSingleton('appSettings', { pinSalt, pinHash });
    unlockSession();
    emit(EVENT_NAMES.SETTINGS_CHANGED, { pinUpdated: true });
    setPin('');
    setError('');
    onClose();
  }

  function handleRemove() {
    updateSingleton('appSettings', { pinSalt: null, pinHash: null });
    emit(EVENT_NAMES.SETTINGS_CHANGED, { pinUpdated: true });
    onClose();
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('settings.securityPin')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSave}>
        <TextInput label="4-6 Digit PIN" type="password" value={pin} onChange={setPin} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'space-between' }}>
          <Button variant="danger" onClick={handleRemove}>{t('settings.removePin')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
