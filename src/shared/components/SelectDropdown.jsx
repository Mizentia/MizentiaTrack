import React from 'react';

export function SelectDropdown({
  label,
  value,
  onChange,
  options = [],
  disabled = false
}) {
  return (
    <label className="field-group">
      {label ? <span className="field-label">{label}</span> : null}
      <select
        className="field-select"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
