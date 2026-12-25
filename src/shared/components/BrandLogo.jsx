import React from 'react';

export function BrandLogo({ size = 34, showText = true }) {
  return (
    <div className="flex-row" style={{ gap: 10, flexWrap: 'nowrap' }}>
      <img
        src="./icons/icon-192.png"
        alt="MoneyTrack Logo"
        width={size}
        height={size}
        style={{
          borderRadius: Math.round(size * 0.26),
          display: 'block',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)'
        }}
      />
      {showText ? (
        <div style={{ lineHeight: 1.15 }}>
          <div className="font-bold" style={{ fontSize: '1.02rem' }}>MoneyTrack</div>
        </div>
      ) : null}
    </div>
  );
}
