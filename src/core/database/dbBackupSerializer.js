import { getDb } from './dbInterface.js';
import { SCHEMA_VERSION } from './dbSchemaDefaults.js';

export function serializeBackup() {
  const db = getDb();
  return JSON.stringify(
    {
      app: 'Money_Tracker',
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      data: db
    },
    null,
    2
  );
}

export function parseBackupPayload(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON backup structure');
  }
  const data = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  if (!Array.isArray(data.accounts) || !Array.isArray(data.transactions)) {
    throw new Error('Backup missing required accounts or transactions collections');
  }
  return {
    schemaVersion: parsed.schemaVersion || 2,
    exportedAt: parsed.exportedAt || null,
    data
  };
}
