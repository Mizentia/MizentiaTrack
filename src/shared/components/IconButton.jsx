import React from 'react';

export function IconButton({ icon, label, onClick, disabled = false, badge = null }) {
  return (
    <button
      type="button"
      className="btn"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      style={{ position: 'relative', padding: '7px 10px' }}
    >
      <span>{icon}</span>
      {badge ? (
        <span className="badge badge-danger" style={{ fontSize: '0.68rem', padding: '1px 6px' }}>
          {badge}
        </span>
      ) : null}
    </button>
  );
}
