import React, { useState } from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { listCategories } from '../services/categoryRepository.js';
import { CategoryList } from '../components/CategoryList.jsx';
import { CategoryFormModal } from '../components/CategoryFormModal.jsx';
import { RecurringPage } from '../../recurring/pages/RecurringPage.jsx';

export function CategoriesPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [showAdd, setShowAdd] = useState(false);
  const categories = listCategories();

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">🏷️ {t('categories.title')}</h2>
        {canWrite ? <Button variant="primary" onClick={() => setShowAdd(true)}>{t('categories.newCategory')}</Button> : null}
      </div>
      <CategoryList categories={categories} />
      <RecurringPage />
      <CategoryFormModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
    </div>
  );
}
