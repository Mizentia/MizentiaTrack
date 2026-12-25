export function findCombinedAccountMatch(accountPool = [], targetAmount = 0) {
  const sorted = [...accountPool]
    .filter((item) => item.availableForGoal > 0)
    .sort((a, b) => b.availableForGoal - a.availableForGoal);

  const selected = [];
  let accumulated = 0;

  for (const item of sorted) {
    if (accumulated >= targetAmount) break;
    const needed = targetAmount - accumulated;
    const contribution = Math.min(item.availableForGoal, needed);
    selected.push({
      account: item.account,
      available: item.availableForGoal,
      contribution
    });
    accumulated += contribution;
  }

  const totalAvailableAll = sorted.reduce((s, i) => s + i.availableForGoal, 0);
  return {
    isReady: accumulated >= targetAmount && targetAmount > 0,
    selected,
    totalAvailableAll,
    shortfall: Math.max(0, targetAmount - totalAvailableAll)
  };
}
