import { insertRecord, listCollection } from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';

export function logAudit(entityType, entityId, action, summary) {
  const entry = {
    ...createMetaFields('aud'),
    entityType,
    entityId,
    action,
    summary,
    timestamp: new Date().toISOString()
  };
  insertRecord('auditLogs', entry);
  emit(EVENT_NAMES.AUDIT_CHANGED, { entry });
  return entry;
}

export function listAuditLogs(limit = 100) {
  const rows = listCollection('auditLogs');
  return rows
    .sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)))
    .slice(0, limit);
}
