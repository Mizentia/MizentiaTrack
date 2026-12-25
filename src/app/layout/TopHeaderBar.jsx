import React from 'react';
import { BrandLogo } from '../../shared/components/BrandLogo.jsx';
import { ModeSwitcher } from '../../modules/modes/components/ModeSwitcher.jsx';
import { ToggleBar } from '../../modules/toggles/components/ToggleBar.jsx';
import { NotificationBell } from '../../modules/notifications/components/NotificationBell.jsx';
import { GlobalGoalDrawerTrigger } from './GlobalGoalDrawerTrigger.jsx';
import { NetworkStatusBadge } from './NetworkStatusBadge.jsx';

export function TopHeaderBar({ onOpenGoals, onOpenNotifications, onOpenMenu }) {
  return (
    <header className="top-header-bar">
      <div className="flex-row" style={{ flexWrap: 'nowrap' }}>
        <button
          type="button"
          className="btn mobile-only"
          onClick={onOpenMenu}
          aria-label="Menu"
          style={{ padding: '7px 11px' }}
        >
          ☰
        </button>
        <span className="mobile-only">
          <BrandLogo size={28} showText={false} />
        </span>
        <NetworkStatusBadge />
        <GlobalGoalDrawerTrigger onOpen={onOpenGoals} />
        <NotificationBell onOpen={onOpenNotifications} />
      </div>
      <div className="flex-row header-controls-scroll">
        <ModeSwitcher />
        <ToggleBar />
      </div>
    </header>
  );
}
