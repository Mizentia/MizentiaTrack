import React from 'react';
import { useFont } from '../../../shared/hooks/useFont.js';
import { FONT_SCALES } from '../../../core/constants/fonts.js';
import { setFontScale } from './fontStore.js';

export function FontSizeSlider() {
  const { fontScale } = useFont();
  return (
    <select
      className="field-select"
      style={{ width: 'auto' }}
      value={fontScale}
      onChange={(e) => setFontScale(Number(e.target.value))}
      aria-label="Font scale"
    >
      {FONT_SCALES.map((s) => (
        <option key={s} value={s}>{s}%</option>
      ))}
    </select>
  );
}
