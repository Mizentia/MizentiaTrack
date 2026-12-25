import React, { useState } from 'react';
import { getById, listCollection } from '../../../core/database/dbInterface.js';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { calculateProjectProfitLoss } from '../calculators/calculateProjectProfitLoss.js';
import { ProjectStatusBadge } from '../components/ProjectStatusBadge.jsx';
import { ProjectTargetPanel } from '../components/ProjectTargetPanel.jsx';
import { ProjectPartnerSplitCard } from '../components/ProjectPartnerSplitCard.jsx';
import { ProjectLedgerTable } from '../components/ProjectLedgerTable.jsx';
import { ProjectEntryModal } from '../components/ProjectEntryModal.jsx';

export function ProjectDetailPage({ projectId, onBack }) {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [showEntry, setShowEntry] = useState(false);

  const project = getById('projects', projectId);
  if (!project) return null;
  const allTx = listCollection('transactions');
  const projectTx = allTx.filter((tx) => tx.projectId === project.id);
  const pl = calculateProjectProfitLoss(project.id, allTx);

  return (
    <div className="flex-col">
      <div className="flex-between">
        <Button onClick={onBack}>← {t('common.close')}</Button>
        <div className="flex-row">
          <h2 className="text-xl font-bold">{project.name}</h2>
          <ProjectStatusBadge status={project.status} />
        </div>
        {canWrite ? <Button variant="primary" onClick={() => setShowEntry(true)}>{t('project.addEntry')}</Button> : null}
      </div>
      <ProjectTargetPanel project={project} pl={pl} />
      <ProjectPartnerSplitCard partners={project.partners} netResult={pl.netResult} />
      <ProjectLedgerTable transactions={projectTx} />
      <ProjectEntryModal project={showEntry ? project : null} onClose={() => setShowEntry(false)} />
    </div>
  );
}
