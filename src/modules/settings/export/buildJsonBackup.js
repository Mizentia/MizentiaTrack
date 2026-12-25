import { serializeBackup } from '../../../core/database/dbBackupSerializer.js';
import { updateSingleton } from '../../../core/database/dbInterface.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { downloadFileHelper } from './downloadFileHelper.js';

export function exportJsonBackup() {
  const json = serializeBackup();
  updateSingleton('appSettings', { lastBackupAt: new Date().toISOString() });
  downloadFileHelper(json, `money_tracker_backup_${todayIsoDate()}.json`, 'application/json');
  return json;
}
