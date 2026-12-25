export function calculateProjectRoi(revenue = 0, expense = 0) {
  const net = revenue - expense;
  if (expense <= 0) return 0;
  return Math.round((net / expense) * 10000) / 100;
}

export function calculatePartnerShares(netResult = 0, partners = []) {
  return partners.map((p) => ({
    name: p.name,
    sharePercent: Number(p.sharePercent) || 0,
    shareAmount: Math.round((netResult * (Number(p.sharePercent) || 0)) / 100)
  }));
}
