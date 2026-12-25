import React from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';

export function AuditLogRow({ entry }) {
  return (
    <tr>
      <td className="text-sm text-muted">{String(entry.timestamp || '').slice(0, 19).replace('T', ' ')}</td>
      <td><StatusBadge tone="primary">{entry.action}</StatusBadge></td>
      <td>{entry.entityType}</td>
      <td className="text-sm">{entry.summary}</td>
    </tr>
  );
}
