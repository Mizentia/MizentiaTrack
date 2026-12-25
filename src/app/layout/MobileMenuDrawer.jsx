import React from 'react';
import { SlideDrawer } from '../../shared/components/SlideDrawer.jsx';
import { BrandLogo } from '../../shared/components/BrandLogo.jsx';
import { useTranslation } from '../../shared/hooks/useTranslation.js';
import { NAV_ITEMS } from './SidebarNav.jsx';

export function MobileMenuDrawer({ isOpen, activeRoute, onNavigate, onClose }) {
  const { t } = useTranslation();

  return (
    <SlideDrawer isOpen={isOpen} title={<BrandLogo size={28} showText />} onClose={onClose}>
      <div className="flex-col" style={{ gap: 6 }}>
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
            <span className="font-bold">{t(item.key)}</span>
          </button>
        ))}
      </div>
    </SlideDrawer>
  );
}
