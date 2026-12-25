import React from 'react';
import { SlideDrawer } from '../../shared/components/SlideDrawer.jsx';
import { BrandLogo } from '../../shared/components/BrandLogo.jsx';
import { ModeSwitcher } from '../../modules/modes/components/ModeSwitcher.jsx';
import { useTranslation } from '../../shared/hooks/useTranslation.js';
import { NAV_ITEMS } from './SidebarNav.jsx';

export function MobileMenuDrawer({ isOpen, activeRoute, onNavigate, onClose }) {
  const { t } = useTranslation();

  return (
    <SlideDrawer isOpen={isOpen} title={<BrandLogo size={26} showText />} onClose={onClose}>
      <div className="drawer-prefs-box">
        <span className="field-label">{t('modes.label')}</span>
        <ModeSwitcher />
      </div>
      <div className="flex-col" style={{ gap: 4 }}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-item ${activeRoute === item.id ? 'active' : ''}`}
            onClick={() => {
              onNavigate(item.id);
              onClose();
            }}
          >
            <span>{item.icon}</span>
            <span>{t(item.key)}</span>
          </button>
        ))}
      </div>
    </SlideDrawer>
  );
}
