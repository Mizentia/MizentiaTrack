import React from 'react';
import { SafeToSpendGauge } from '../../theory-100/components/SafeToSpendGauge.jsx';

export function TheoryLiveMeterCard({ theory }) {
  return <SafeToSpendGauge theory={theory} />;
}
