import React from 'react';

export function Button({
  children,
  variant = 'default',
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  title
}) {
  const variantClass = variant === 'default' ? '' : `btn-${variant}`;
  return (
    <button
      type={type}
      className={`btn ${variantClass} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
      title={title}
    >
      {children}
    </button>
  );
}
