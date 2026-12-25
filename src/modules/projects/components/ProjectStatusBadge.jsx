import React from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';

export function ProjectStatusBadge({ status }) {
  const toneMap = {
    ACTIVE: 'success',
    PAUSED: 'warning',
    COMPLETED: 'primary',
    CANCELLED: 'danger'
  };
  return <StatusBadge tone={toneMap[status] || 'primary'}>{status}</StatusBadge>;
}
