import React from 'react';

export function StatCard({ label, value, subtext = '', tone = 'default', icon = '' }) {
  const colorClass = tone === 'default' ? '' : `text-${tone}`;
  return (
    <div className="card flex-col" style={{ gap: 4 }}>
      <div className="flex-between" style={{ flexWrap: 'nowrap' }}>
        <span className="text-muted text-sm font-bold">{label}</span>
        {icon ? <span style={{ fontSize: '0.95rem' }}>{icon}</span> : null}
      </div>
      <div className={`text-xl font-bold tabular-nums ${colorClass}`.trim()}>{value}</div>
      {subtext ? <span className="text-muted text-sm">{subtext}</span> : null}
    </div>
  );
}
