import { listCollection } from '../../../core/database/dbInterface.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { buildCsvRows } from '../../analytics/services/exportReportCsv.js';
import { downloadFileHelper } from './downloadFileHelper.js';

export function exportTransactionsCsv() {
  const csv = buildCsvRows(listCollection('transactions'));
  downloadFileHelper(csv, `money_tracker_ledger_${todayIsoDate()}.csv`, 'text/csv;charset=utf-8');
  return csv;
}
