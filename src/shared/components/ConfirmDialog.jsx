import React from 'react';
import { ModalDialog } from './ModalDialog.jsx';
import { Button } from './Button.jsx';

export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel
}) {
  return (
    <ModalDialog isOpen={isOpen} title={title} onClose={onCancel}>
      <p className="text-muted">{message}</p>
      <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
        <Button onClick={onCancel}>{cancelLabel}</Button>
        <Button variant={variant} onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </ModalDialog>
  );
}
