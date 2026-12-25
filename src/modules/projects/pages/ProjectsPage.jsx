import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { Button } from '../../../shared/components/Button.jsx';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { calculateProjectProfitLoss } from '../calculators/calculateProjectProfitLoss.js';
import { ProjectCard } from '../components/ProjectCard.jsx';
import { ProjectFormModal } from '../components/ProjectFormModal.jsx';
import { ProjectEntryModal } from '../components/ProjectEntryModal.jsx';
import { ProjectDetailPage } from './ProjectDetailPage.jsx';

export function ProjectsPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [showAdd, setShowAdd] = useState(false);
  const [entryProject, setEntryProject] = useState(null);
  const [selected, setSelected] = useState(null);

  const projects = listCollection('projects');
  const txs = listCollection('transactions');

  if (selected) {
    return <ProjectDetailPage projectId={selected.id} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">💼 {t('project.title')}</h2>
        {canWrite ? <Button variant="primary" onClick={() => setShowAdd(true)}>{t('project.newProject')}</Button> : null}
      </div>
      {!projects.length ? <EmptyState icon="💼" message={t('common.empty')} /> : (
        <div className="grid-2">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              pl={calculateProjectProfitLoss(p.id, txs)}
              onOpenDetail={setSelected}
              onAddEntry={canWrite ? setEntryProject : null}
            />
          ))}
        </div>
      )}
      <ProjectFormModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
      <ProjectEntryModal project={entryProject} onClose={() => setEntryProject(null)} />
    </div>
  );
}
