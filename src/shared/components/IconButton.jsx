import React from 'react';

export function IconButton({ icon, label, onClick, disabled = false, badge = null }) {
  return (
    <button
      type="button"
      className="btn btn-icon"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      style={{ position: 'relative' }}
    >
      <span>{icon}</span>
      {badge ? (
        <span
          style={{
            position: 'absolute',
            top: -4,
            right: -4,
            minWidth: 16,
            height: 16,
            padding: '0 4px',
            borderRadius: 999,
            background: 'var(--color-danger)',
            color: '#fff',
            fontSize: '0.65rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {badge}
        </span>
      ) : null}
    </button>
  );
}
