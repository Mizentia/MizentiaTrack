import React, { useState } from 'react';
import { compressReceiptImage } from '../../core/utils/imageCompressor.js';

export function ReceiptUploader({ label = 'Receipt', value, onChange, disabled = false }) {
  const [busy, setBusy] = useState(false);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressReceiptImage(file);
      onChange(dataUrl);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="field-group">
      <span className="field-label">{label}</span>
      <input type="file" accept="image/*" onChange={handleFile} disabled={disabled || busy} />
      {value ? (
        <div className="flex-row">
          <img src={value} alt="Receipt" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8 }} />
          <button type="button" className="btn" onClick={() => onChange(null)}>✕</button>
        </div>
      ) : null}
    </div>
  );
}
