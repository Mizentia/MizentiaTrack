import React from 'react';

export function ProgressBar({ percent = 0, tone = 'primary' }) {
  const safe = Math.max(0, Math.min(100, Number(percent) || 0));
  const bgMap = {
    primary: 'var(--color-primary)',
    success: 'var(--color-success)',
    danger: 'var(--color-danger)',
    warning: 'var(--color-warning)',
    reserve: 'var(--color-reserve)'
  };
  return (
    <div className="progress-track">
      <div
        className="progress-fill"
        style={{ width: `${safe}%`, background: bgMap[tone] || bgMap.primary }}
      />
    </div>
  );
}
