import React from 'react';

export function EmptyState({ icon = '📭', message = 'No items' }) {
  return (
    <div className="card flex-col" style={{ alignItems: 'center', padding: '28px 16px' }}>
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      <p className="text-muted">{message}</p>
    </div>
  );
}
