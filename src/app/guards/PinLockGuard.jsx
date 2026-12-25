import React, { useEffect, useState } from 'react';
import { getDb } from '../../core/database/dbInterface.js';
import { verifyPin } from '../../core/security/pinHashUtil.js';
import { isSessionUnlocked, subscribeSessionLock, unlockSession } from '../../core/security/sessionLockManager.js';
import { startAutoLockTimer } from '../../core/security/autoLockTimer.js';
import { TextInput } from '../../shared/components/TextInput.jsx';
import { Button } from '../../shared/components/Button.jsx';
import { useDbTick } from '../../shared/hooks/useDbTick.js';

export function PinLockGuard({ children }) {
  useDbTick();
  const settings = getDb().appSettings || {};
  const hasPin = Boolean(settings.pinHash && settings.pinSalt);
  const [unlocked, setUnlocked] = useState(!hasPin || isSessionUnlocked());
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const unsub = subscribeSessionLock((state) => setUnlocked(state));
    const stopTimer = startAutoLockTimer(settings.autoLockMinutes, hasPin);
    return () => { unsub(); stopTimer(); };
  }, [hasPin, settings.autoLockMinutes]);

  if (!hasPin || unlocked) return children;

  async function handleUnlock(e) {
    e.preventDefault();
    const ok = await verifyPin(pin, settings.pinSalt, settings.pinHash);
    if (ok) {
      unlockSession();
      setUnlocked(true);
      setPin('');
      setError('');
    } else {
      setError('Incorrect PIN');
    }
  }

  return (
    <div className="modal-backdrop">
      <form className="modal-box flex-col" onSubmit={handleUnlock} style={{ maxWidth: 360 }}>
        <h2 className="text-lg font-bold">🔐 Money_Tracker Locked</h2>
        <TextInput label="Enter PIN" type="password" value={pin} onChange={setPin} required />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <Button type="submit" variant="primary">Unlock</Button>
      </form>
    </div>
  );
}
