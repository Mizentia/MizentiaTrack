import { getDb, saveDb } from './dbInterface.js';

export function runDbTransaction(operation) {
  const snapshot = JSON.stringify(getDb());
  try {
    const result = operation(getDb());
    saveDb(getDb());
    return result;
  } catch (error) {
    try {
      saveDb(JSON.parse(snapshot));
    } catch {
      // ignore rollback error
    }
    throw error;
  }
}
