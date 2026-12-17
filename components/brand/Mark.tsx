import { useId } from 'react';

/** OramaChain mark: an "O" drawn as a delivery loop, with the truck at the gap. */
export default function Mark({ size = 32, tile = true, className = '' }: { size?: number; tile?: boolean; className?: string }) {
  const raw = useId().replace(/:/g, '');
  const g = `om-${raw}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${g}-t`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B2263" />
          <stop offset="1" stopColor="#120E2A" />
        </linearGradient>
        <linearGradient id={`${g}-r`} x1="0.1" y1="0.9" x2="0.9" y2="0.1">
          <stop offset="0" stopColor="#7B5CFF" />
          <stop offset="1" stopColor="#2EC4C6" />
        </linearGradient>
      </defs>
      {tile && (
        <>
          <rect width="32" height="32" rx="9" fill={`url(#${g}-t)`} />
          <rect x=".5" y=".5" width="31" height="31" rx="8.5" fill="none" stroke="#fff" strokeOpacity=".09" />
        </>
      )}
      {/* loop: 300 degrees of a circle, open at the upper right */}
      <path
        d="M21.9 10.1 A8.4 8.4 0 1 0 24.4 16"
        fill="none"
        stroke={`url(#${g}-r)`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="21.9" cy="10.1" r="3" fill="#fff" />
      <circle cx="21.9" cy="10.1" r="1.25" fill="#2EC4C6" />
    </svg>
  );
}
