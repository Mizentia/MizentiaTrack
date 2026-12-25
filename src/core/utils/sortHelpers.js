const PRIORITY_RANK = { HIGH: 0, MEDIUM: 1, LOW: 2 };

export function sortByDateDesc(items, field = 'date') {
  return [...items].sort((a, b) => {
    const da = String(a?.[field] || a?.createdAt || '');
    const db = String(b?.[field] || b?.createdAt || '');
    return db.localeCompare(da);
  });
}

export function sortByAmountDesc(items, field = 'amount') {
  return [...items].sort((a, b) => (Number(b?.[field]) || 0) - (Number(a?.[field]) || 0));
}

export function sortByNameAsc(items, field = 'name') {
  return [...items].sort((a, b) => String(a?.[field] || '').localeCompare(String(b?.[field] || '')));
}

export function sortByPriority(items) {
  return [...items].sort((a, b) => {
    const pa = PRIORITY_RANK[a?.priority] ?? 9;
    const pb = PRIORITY_RANK[b?.priority] ?? 9;
    return pa - pb;
  });
}
