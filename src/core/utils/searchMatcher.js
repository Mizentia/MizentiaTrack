export function normalizeQuery(query) {
  return String(query || '').trim().toLowerCase();
}

export function matchesSearch(record, query, fields = []) {
  const q = normalizeQuery(query);
  if (!q) return true;
  return fields.some((field) => {
    const val = typeof field === 'function' ? field(record) : record?.[field];
    if (Array.isArray(val)) {
      return val.some((entry) => String(entry || '').toLowerCase().includes(q));
    }
    return String(val || '').toLowerCase().includes(q);
  });
}
