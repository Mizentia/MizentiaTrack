import React from 'react';

export function SlideDrawer({ isOpen, title, onClose, children }) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <aside className="drawer-panel flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <button type="button" className="btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}
