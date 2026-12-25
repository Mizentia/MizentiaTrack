import React from 'react';

export function AmountInput({
  label,
  value,
  onChange,
  symbol = '৳',
  placeholder = '0',
  required = false,
  disabled = false
}) {
  return (
    <label className="field-group">
      {label ? <span className="field-label">{label} ({symbol})</span> : null}
      <input
        className="field-input"
        type="number"
        min="0"
        step="0.01"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
      />
    </label>
  );
}
