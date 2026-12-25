import { parseBackupPayload } from '../../../core/database/dbBackupSerializer.js';

export function parseJsonBackup(text) {
  return parseBackupPayload(text);
}
