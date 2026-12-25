import React, { useState } from 'react';
import { AppProviders } from './AppProviders.jsx';
import { AppRouter } from './AppRouter.jsx';
import { PinLockGuard } from './guards/PinLockGuard.jsx';
import { MainLayout } from './layout/MainLayout.jsx';
import { GlobalGoalDrawer } from '../modules/goals-engine/components/GlobalGoalDrawer.jsx';
import { NotificationDrawer } from '../modules/notifications/components/NotificationDrawer.jsx';
import { ExpenseFormModal } from '../modules/personal/expense/ExpenseFormModal.jsx';

export function App() {
  const [route, setRoute] = useState('dashboard');
  const [goalDrawerOpen, setGoalDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickExpenseOpen, setQuickExpenseOpen] = useState(false);

  return (
    <AppProviders>
      <PinLockGuard>
        <MainLayout
          activeRoute={route}
          onNavigate={setRoute}
          onOpenGoals={() => setGoalDrawerOpen(true)}
          onOpenNotifications={() => setNotifOpen(true)}
          onQuickAdd={() => setQuickExpenseOpen(true)}
        >
          <AppRouter route={route} onOpenGoals={() => setGoalDrawerOpen(true)} />
        </MainLayout>
        <GlobalGoalDrawer isOpen={goalDrawerOpen} onClose={() => setGoalDrawerOpen(false)} />
        <NotificationDrawer
          isOpen={notifOpen}
          onClose={() => setNotifOpen(false)}
          onNavigate={setRoute}
        />
        <ExpenseFormModal isOpen={quickExpenseOpen} onClose={() => setQuickExpenseOpen(false)} />
      </PinLockGuard>
    </AppProviders>
  );
}

export default App;
