import React from 'react';
import { BrandLogo } from '../../shared/components/BrandLogo.jsx';
import { useTranslation } from '../../shared/hooks/useTranslation.js';

export const NAV_ITEMS = [
  { id: 'dashboard', icon: '🏠', key: 'dashboard.title' },
  { id: 'theory', icon: '🛡️', key: 'theory100.title' },
  { id: 'goals', icon: '🎯', key: 'goals.title' },
  { id: 'accounts', icon: '🏦', key: 'accounts.title' },
  { id: 'personal', icon: '💵', key: 'personal.title' },
  { id: 'projects', icon: '💼', key: 'project.title' },
  { id: 'family', icon: '👨‍👩‍👦', key: 'familyFriends.title' },
  { id: 'analytics', icon: '📈', key: 'analytics.title' },
  { id: 'categories', icon: '🏷️', key: 'categories.title' },
  { id: 'audit', icon: '📜', key: 'auditLog.title' },
  { id: 'settings', icon: '⚙️', key: 'settings.title' }
];

export function SidebarNav({ activeRoute, onNavigate }) {
  const { t } = useTranslation();
  return (
    <aside className="sidebar-nav">
      <div className="flex-col" style={{ padding: '6px 8px 14px', gap: 6 }}>
        <BrandLogo size={38} showText />
        <div className="text-muted text-sm">{t('common.appTagline')}</div>
      </div>
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`sidebar-item ${activeRoute === item.id ? 'active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          <span>{item.icon}</span>
          <span className="text-sm font-bold">{t(item.key)}</span>
        </button>
      ))}
    </aside>
  );
}
