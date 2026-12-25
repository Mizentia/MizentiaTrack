import React from 'react';
import { TextInput } from '../../../shared/components/TextInput.jsx';

export function IconColorPicker({ icon, setIcon, color, setColor }) {
  return (
    <div className="grid-2">
      <TextInput label="Icon" value={icon} onChange={setIcon} />
      <label className="field-group">
        <span className="field-label">Color</span>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} style={{ height: 40, width: '100%' }} />
      </label>
    </div>
  );
}
