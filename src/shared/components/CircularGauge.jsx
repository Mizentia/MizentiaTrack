import React from 'react';

export function CircularGauge({ percent = 0, label = '', sublabel = '', size = 112 }) {
  const safe = Math.max(0, Math.min(100, Number(percent) || 0));
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (safe / 100) * c;
  const color = safe >= 80 ? 'var(--color-success)' : safe >= 40 ? 'var(--color-warning)' : 'var(--color-danger)';

  return (
    <div className="flex-col" style={{ alignItems: 'center', gap: 6 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg-elevated)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text x="50%" y="52%" textAnchor="middle" fill="var(--text-main)" fontWeight="700" fontSize="16">
          {Math.round(safe)}%
        </text>
      </svg>
      {label ? <span className="font-bold text-sm">{label}</span> : null}
      {sublabel ? <span className="text-muted text-sm">{sublabel}</span> : null}
    </div>
  );
}
