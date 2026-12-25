import React from 'react';

export function StatusBadge({ children, tone = 'primary' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
