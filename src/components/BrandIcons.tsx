import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

export function LightningIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      style={{ color }}
    >
      <path
        d="M28 4L8 28h14l-4 16 20-24H24l4-16z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TargetIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      style={{ color }}
    >
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="3" fill="none" />
      <circle cx="24" cy="24" r="11" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <circle cx="24" cy="24" r="4" fill="currentColor" />
      <line x1="24" y1="2" x2="24" y2="10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1="38" x2="24" y2="46" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="2" y1="24" x2="10" y2="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="38" y1="24" x2="46" y2="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function GridIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      style={{ color }}
    >
      <rect x="4" y="4" width="11" height="11" rx="2.5" fill="currentColor" />
      <rect x="18.5" y="4" width="11" height="11" rx="2.5" fill="currentColor" opacity="0.7" />
      <rect x="33" y="4" width="11" height="11" rx="2.5" fill="currentColor" />
      <rect x="4" y="18.5" width="11" height="11" rx="2.5" fill="currentColor" opacity="0.7" />
      <rect x="18.5" y="18.5" width="11" height="11" rx="2.5" fill="currentColor" />
      <rect x="33" y="18.5" width="11" height="11" rx="2.5" fill="currentColor" opacity="0.7" />
      <rect x="4" y="33" width="11" height="11" rx="2.5" fill="currentColor" />
      <rect x="18.5" y="33" width="11" height="11" rx="2.5" fill="currentColor" opacity="0.7" />
      <rect x="33" y="33" width="11" height="11" rx="2.5" fill="currentColor" />
    </svg>
  );
}

export function SparkIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ color }}
    >
      <path
        d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function RadarChartIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      style={{ color }}
    >
      <polygon
        points="24,4 43,17 37,40 11,40 5,17"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />
      <polygon
        points="24,14 34,21 31,33 17,33 14,21"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        opacity="0.5"
      />
      <line x1="24" y1="24" x2="24" y2="4" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <line x1="24" y1="24" x2="43" y2="17" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <line x1="24" y1="24" x2="37" y2="40" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <line x1="24" y1="24" x2="11" y2="40" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <line x1="24" y1="24" x2="5" y2="17" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <polygon
        points="24,10 38,22 33,36 15,36 10,22"
        fill="currentColor"
        opacity="0.15"
      />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
    </svg>
  );
}
