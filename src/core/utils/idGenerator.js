export function generateId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 12)}`;
  }
  const time = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${time}_${rand}`;
}

export function createMetaFields(prefix = 'rec', customId = null) {
  const now = new Date().toISOString();
  return {
    id: customId || generateId(prefix),
    createdAt: now,
    updatedAt: now,
    isDeleted: false,
    deletedAt: null
  };
}

export function touchMetaFields(record) {
  return {
    ...record,
    updatedAt: new Date().toISOString()
  };
}

export function softDeleteMetaFields(record) {
  const now = new Date().toISOString();
  return {
    ...record,
    isDeleted: true,
    deletedAt: now,
    updatedAt: now
  };
}

export function restoreMetaFields(record) {
  return {
    ...record,
    isDeleted: false,
    deletedAt: null,
    updatedAt: new Date().toISOString()
  };
}
