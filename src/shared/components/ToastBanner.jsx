import React from 'react';

export function ToastBanner({ message, tone = 'info' }) {
  if (!message) return null;
  const colorMap = {
    success: 'var(--color-success)',
    danger: 'var(--color-danger)',
    warning: 'var(--color-warning)',
    info: 'var(--color-primary)'
  };
  return (
    <div
      className="toast-banner"
      role="status"
      style={{ borderColor: colorMap[tone] || colorMap.info }}
    >
      {message}
    </div>
  );
}
