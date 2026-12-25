import React from 'react';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { calculatePartnerShares } from '../calculators/calculateProjectRoi.js';

export function ProjectPartnerSplitCard({ partners = [], netResult = 0 }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  if (!partners.length) return null;
  const shares = calculatePartnerShares(netResult, partners);

  return (
    <div className="card flex-col">
      <h3 className="font-bold">🤝 {t('project.partners')}</h3>
      {shares.map((s) => (
        <div key={s.name} className="flex-between text-sm">
          <span>{s.name} ({s.sharePercent}%)</span>
          <strong>{format(s.shareAmount, { signed: true })}</strong>
        </div>
      ))}
    </div>
  );
}
