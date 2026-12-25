import { useMemo } from 'react';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { getDashboardMetrics } from '../services/getDashboardMetrics.js';

export function useDashboardData() {
  const tick = useDbTick();
  return useMemo(() => getDashboardMetrics(), [tick]);
}
