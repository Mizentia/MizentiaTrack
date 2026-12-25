import React from 'react';
import { BrandLogo } from '../../shared/components/BrandLogo.jsx';
import { ModeSwitcher } from '../../modules/modes/components/ModeSwitcher.jsx';
import { NotificationBell } from '../../modules/notifications/components/NotificationBell.jsx';
import { GlobalGoalDrawerTrigger } from './GlobalGoalDrawerTrigger.jsx';
import { NetworkStatusBadge } from './NetworkStatusBadge.jsx';

export function TopHeaderBar({ onOpenGoals, onOpenNotifications, onOpenMenu }) {
  return (
    <header className="top-header-bar">
      <div className="flex-row" style={{ flexWrap: 'nowrap', gap: 8, minWidth: 0 }}>
        <button
          type="button"
          className="btn btn-icon mobile-only"
          onClick={onOpenMenu}
          aria-label="Menu"
        >
          ☰
        </button>
        <span className="mobile-only">
          <BrandLogo size={26} showText />
        </span>
        <NetworkStatusBadge />
      </div>
      <div className="flex-row" style={{ flexWrap: 'nowrap', gap: 6 }}>
        <div className="desktop-only">
          <ModeSwitcher />
          <GlobalGoalDrawerTrigger onOpen={onOpenGoals} />
        </div>
        <NotificationBell onOpen={onOpenNotifications} />
      </div>
    </header>
  );
}
