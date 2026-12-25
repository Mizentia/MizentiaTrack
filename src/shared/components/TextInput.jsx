import React from 'react';

export function TextInput({
  label,
  value,
  onChange,
  placeholder = '',
  required = false,
  type = 'text',
  disabled = false
}) {
  return (
    <label className="field-group">
      {label ? <span className="field-label">{label}</span> : null}
      <input
        className="field-input"
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
      />
    </label>
  );
}
