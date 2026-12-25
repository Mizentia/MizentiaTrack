import React from 'react';
import { APP_MODES } from '../core/constants/appModes.js';
import { useAppMode } from '../shared/hooks/useAppMode.js';
import { DashboardPage } from '../modules/dashboard/pages/DashboardPage.jsx';
import { Theory100Page } from '../modules/theory-100/pages/Theory100Page.jsx';
import { GoalsHubPage } from '../modules/goals-engine/pages/GoalsHubPage.jsx';
import { AccountsPage } from '../modules/accounts/pages/AccountsPage.jsx';
import { PersonalPage } from '../modules/personal/pages/PersonalPage.jsx';
import { ProjectsPage } from '../modules/projects/pages/ProjectsPage.jsx';
import { FamilyFriendsPage } from '../modules/family-friends/pages/FamilyFriendsPage.jsx';
import { AnalyticsPage } from '../modules/analytics/pages/AnalyticsPage.jsx';
import { CategoriesPage } from '../modules/categories/pages/CategoriesPage.jsx';
import { AuditLogPage } from '../modules/audit-log/pages/AuditLogPage.jsx';
import { SettingsPage } from '../modules/settings/pages/SettingsPage.jsx';
import { ManualInputHubPage } from '../modules/modes/pages/ManualInputHubPage.jsx';

export function AppRouter({ route, onOpenGoals }) {
  const { mode } = useAppMode();
  if (mode === APP_MODES.MANUAL_INPUT && route === 'dashboard') {
    return <ManualInputHubPage />;
  }

  switch (route) {
    case 'theory': return <Theory100Page />;
    case 'goals': return <GoalsHubPage />;
    case 'accounts': return <AccountsPage />;
    case 'personal': return <PersonalPage onOpenGoals={onOpenGoals} />;
    case 'projects': return <ProjectsPage />;
    case 'family': return <FamilyFriendsPage />;
    case 'analytics': return <AnalyticsPage />;
    case 'categories': return <CategoriesPage />;
    case 'audit': return <AuditLogPage />;
    case 'settings': return <SettingsPage />;
    case 'dashboard':
    default:
      return <DashboardPage onOpenGoals={onOpenGoals} />;
  }
}
