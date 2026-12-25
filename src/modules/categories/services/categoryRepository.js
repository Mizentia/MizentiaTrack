import {
  insertRecord,
  listCollection,
  softDeleteRecord,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { buildSeedCategories } from '../constants/defaultCategories.js';

export function ensureDefaultCategories() {
  const existing = listCollection('categories', { includeDeleted: true });
  if (existing.length > 0) return listCollection('categories');
  buildSeedCategories().forEach((c) => insertRecord('categories', c));
  return listCollection('categories');
}

export function listCategories(type = null) {
  const rows = ensureDefaultCategories();
  return type ? rows.filter((c) => c.type === type) : rows;
}

export function createCategory(input) {
  assertWriteAllowed('createCategory');
  if (!input.nameBn?.trim() || !input.nameEn?.trim()) {
    throw new Error('Both Bangla and English names are required');
  }
  const rec = {
    ...createMetaFields('cat'),
    nameBn: input.nameBn.trim(),
    nameEn: input.nameEn.trim(),
    type: input.type,
    icon: input.icon || '🏷️',
    color: input.color || '#6366f1',
    monthlyBudget: input.monthlyBudget || null,
    isSystem: false
  };
  insertRecord('categories', rec);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { section: 'categories' });
  return rec;
}

export function updateCategoryBudget(id, monthlyBudget) {
  assertWriteAllowed('updateCategoryBudget');
  const updated = updateRecord('categories', id, { monthlyBudget });
  emit(EVENT_NAMES.SETTINGS_CHANGED, { section: 'categories' });
  return updated;
}

export function deleteCategory(id) {
  assertWriteAllowed('deleteCategory');
  const res = softDeleteRecord('categories', id);
  emit(EVENT_NAMES.SETTINGS_CHANGED, { section: 'categories' });
  return res;
}
