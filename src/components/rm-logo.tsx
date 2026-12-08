import React from "react";

export function RmLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-label="RM_Store Logo"
    >
      <defs>
        <linearGradient id="rmLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="52%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id="rmLogoShine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rmLogoAccent" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#rmLogoBg)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.26"
        strokeWidth="1.5"
      />
      <path
        d="M18 2 H46 Q62 2 62 18 V26 Q32 38 2 22 V18 Q2 2 18 2 Z"
        fill="url(#rmLogoShine)"
      />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontSize="27"
        fontWeight="900"
        letterSpacing="-1.2"
      >
        RM
      </text>
      <rect x="16" y="48" width="32" height="3.2" rx="1.6" fill="url(#rmLogoAccent)" />
    </svg>
  );
}
