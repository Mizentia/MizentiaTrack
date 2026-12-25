import React, { useState } from 'react';
import { ModeIndicatorBanner } from '../../modules/modes/components/ModeIndicatorBanner.jsx';
import { SidebarNav } from './SidebarNav.jsx';
import { TopHeaderBar } from './TopHeaderBar.jsx';
import { MobileBottomNav } from './MobileBottomNav.jsx';
import { MobileMenuDrawer } from './MobileMenuDrawer.jsx';
import { QuickActionFab } from './QuickActionFab.jsx';

export function MainLayout({
  activeRoute,
  onNavigate,
  onOpenGoals,
  onOpenNotifications,
  onQuickAdd,
  children
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <SidebarNav activeRoute={activeRoute} onNavigate={onNavigate} />
      <div className="app-main-col">
        <TopHeaderBar
          onOpenGoals={onOpenGoals}
          onOpenNotifications={onOpenNotifications}
          onOpenMenu={() => setMenuOpen(true)}
        />
        <ModeIndicatorBanner />
        <main className="page-container">{children}</main>
      </div>
      <QuickActionFab onClick={onQuickAdd} />
      <MobileBottomNav
        activeRoute={activeRoute}
        onNavigate={onNavigate}
        onQuickAdd={onQuickAdd}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <MobileMenuDrawer
        isOpen={menuOpen}
        activeRoute={activeRoute}
        onNavigate={onNavigate}
        onClose={() => setMenuOpen(false)}
      />
    </div>
  );
}
