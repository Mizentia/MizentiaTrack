import React from 'react';
import { useAppMode } from '../../shared/hooks/useAppMode.js';
import { useTranslation } from '../../shared/hooks/useTranslation.js';

export function MobileBottomNav({ activeRoute, onNavigate, onQuickAdd, onOpenMenu }) {
  const { canWrite } = useAppMode();
  const { lang } = useTranslation();
  const isBn = lang === 'bn';

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      <button
        type="button"
        className={`mobile-nav-btn ${activeRoute === 'dashboard' ? 'active' : ''}`}
        onClick={() => onNavigate('dashboard')}
      >
        <span style={{ fontSize: '1.15rem' }}>🏠</span>
        <span>{isBn ? 'হোম' : 'Home'}</span>
      </button>
      <button
        type="button"
        className={`mobile-nav-btn ${activeRoute === 'personal' ? 'active' : ''}`}
        onClick={() => onNavigate('personal')}
      >
        <span style={{ fontSize: '1.15rem' }}>💵</span>
        <span>{isBn ? 'ক্যাশ' : 'Cash'}</span>
      </button>
      {canWrite ? (
        <button type="button" className="mobile-nav-add" onClick={onQuickAdd} aria-label="Quick Add">
          ＋
        </button>
      ) : null}
      <button
        type="button"
        className={`mobile-nav-btn ${activeRoute === 'goals' ? 'active' : ''}`}
        onClick={() => onNavigate('goals')}
      >
        <span style={{ fontSize: '1.15rem' }}>🎯</span>
        <span>{isBn ? 'গোল' : 'Goals'}</span>
      </button>
      <button
        type="button"
        className="mobile-nav-btn"
        onClick={onOpenMenu}
      >
        <span style={{ fontSize: '1.15rem' }}>☰</span>
        <span>{isBn ? 'মেনু' : 'Menu'}</span>
      </button>
    </nav>
  );
}
