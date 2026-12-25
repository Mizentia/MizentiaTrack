import { useEffect, useState } from 'react';
import { cloudSyncAdapter } from '../../core/database/cloudSyncAdapter.js';
import { getSyncState, subscribeSyncState } from '../../core/database/offlineSyncQueue.js';

export function useNetworkSync() {
  const [syncState, setSyncState] = useState(() => getSyncState());
  const [config, setConfig] = useState(() => cloudSyncAdapter.getConfig());

  useEffect(() => {
    const refresh = () => {
      setSyncState(getSyncState());
      setConfig(cloudSyncAdapter.getConfig());
    };
    const unsub = subscribeSyncState(refresh);
    if (typeof window !== 'undefined') {
      window.addEventListener('online', refresh);
      window.addEventListener('offline', refresh);
    }
    return () => {
      unsub();
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', refresh);
        window.removeEventListener('offline', refresh);
      }
    };
  }, []);

  return {
    ...syncState,
    cloudEnabled: Boolean(config.enabled),
    autoSync: Boolean(config.autoSync),
    provider: config.provider
  };
}
