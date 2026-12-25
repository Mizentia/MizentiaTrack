import React from 'react';

export function StatCard({ label, value, subtext = '', tone = 'default', icon = '' }) {
  const colorClass = tone === 'default' ? '' : `text-${tone}`;
  return (
    <div className="card flex-col" style={{ gap: 6 }}>
      <div className="flex-between">
        <span className="text-muted text-sm font-bold">{label}</span>
        {icon ? <span>{icon}</span> : null}
      </div>
      <div className={`text-xl font-bold ${colorClass}`.trim()}>{value}</div>
      {subtext ? <span className="text-muted text-sm">{subtext}</span> : null}
    </div>
  );
}
