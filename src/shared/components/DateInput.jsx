import React from 'react';

export function DateInput({ label, value, onChange, required = false, disabled = false }) {
  return (
    <label className="field-group">
      {label ? <span className="field-label">{label}</span> : null}
      <input
        className="field-input"
        type="date"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled}
      />
    </label>
  );
}
