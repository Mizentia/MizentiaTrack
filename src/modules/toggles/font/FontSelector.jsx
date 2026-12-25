import React from 'react';
import { useFont } from '../../../shared/hooks/useFont.js';
import { FONT_FAMILIES } from '../../../core/constants/fonts.js';
import { setFontFamily } from './fontStore.js';

export function FontSelector() {
  const { fontFamily } = useFont();
  return (
    <select
      className="field-select"
      style={{ width: 'auto' }}
      value={fontFamily}
      onChange={(e) => setFontFamily(e.target.value)}
      aria-label="Font family"
    >
      {Object.values(FONT_FAMILIES).map((f) => (
        <option key={f.id} value={f.id}>{f.label}</option>
      ))}
    </select>
  );
}
