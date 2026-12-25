import React from 'react';

export function BrandLogo({ size = 34, showText = true }) {
  return (
    <div className="brand-logo-wrap">
      <svg
        className="brand-logo-svg"
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="MoneyTrack Logo"
      >
        <defs>
          <linearGradient id="mtBg" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
          <linearGradient id="mtWallet" x1="12" y1="26" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="mtCoin" x1="22" y1="7" x2="42" y2="27" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#mtBg)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
        <g className="logo-coin">
          <circle cx="32" cy="17" r="10" fill="url(#mtCoin)" stroke="#fef08a" strokeWidth="1.4" />
          <text x="32" y="21.5" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800">৳</text>
        </g>
        <rect x="12" y="25" width="40" height="27" rx="7" fill="url(#mtWallet)" />
        <rect x="37" y="34" width="15" height="9" rx="4.5" fill="#0f172a" fillOpacity="0.55" />
        <circle cx="42" cy="38.5" r="2.2" fill="#34d399" />
        <rect className="logo-bar-1" x="17" y="42" width="3.8" height="6" rx="1.6" fill="#d1fae5" />
        <rect className="logo-bar-2" x="23" y="38" width="3.8" height="10" rx="1.6" fill="#6ee7b7" />
        <rect className="logo-bar-3" x="29" y="33" width="3.8" height="15" rx="1.6" fill="#fde047" />
      </svg>
      {showText ? (
        <span className="brand-wordmark">
          Money<span className="brand-wordmark-accent">Track</span>
        </span>
      ) : null}
    </div>
  );
}
