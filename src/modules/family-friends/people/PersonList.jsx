import React from 'react';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { PersonCard } from './PersonCard.jsx';

export function PersonList({ people = [], onView, onDelete }) {
  const { t } = useTranslation();
  if (!people.length) return <EmptyState icon="👥" message={t('common.empty')} />;
  return (
    <div className="grid-3">
      {people.map((p) => (
        <PersonCard key={p.id} person={p} onView={onView} onDelete={onDelete} />
      ))}
    </div>
  );
}
