import React from 'react';

export function SlideDrawer({ isOpen, title, onClose, children }) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop" style={{ justifyContent: 'flex-end', padding: 0 }} onClick={onClose}>
      <aside className="drawer-panel flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex-between" style={{ paddingBottom: 8, borderBottom: '1px solid var(--border-color)' }}>
          <div className="text-lg font-bold">{title}</div>
          <button type="button" className="btn btn-icon" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}
