import type { CSSProperties } from 'react';
import { ICONS } from './icons';

export interface IconProps {
  name: string;
  size?: number;
  stroke?: number;
  fill?: 'none' | 'current';
  style?: CSSProperties;
  className?: string;
}

export function Icon({ name, size = 18, stroke = 1.7, fill = 'none', style, className }: IconProps) {
  const d = ICONS[name];
  if (!d) return null;
  const solid = name === 'mappin' && fill === 'current';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
