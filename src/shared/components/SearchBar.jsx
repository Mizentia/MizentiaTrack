import React from 'react';

export function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <input
      className="field-input"
      type="search"
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ maxWidth: 280 }}
    />
  );
}
