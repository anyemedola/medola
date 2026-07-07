import type { CSSProperties } from 'react';
import { ICONS } from './icons';
import { IconSvg } from './styles';

export interface IconProps {
  name: string;
  size?: number;
  stroke?: number;
  fill?: 'none' | 'current';
  /** Icon color — sets currentColor via `color`, so a plain hex/theme value works. */
  color?: string;
  /** Escape hatch for the rare layout tweak (e.g. flexShrink) — prefer `color`/`size`. */
  style?: CSSProperties;
  className?: string;
}

export function Icon({ name, size = 18, stroke = 1.7, fill = 'none', color, style, className }: IconProps) {
  const d = ICONS[name];
  if (!d) return null;
  const solid = name === 'mappin' && fill === 'current';
  return (
    <IconSvg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ color, flexShrink: 0, ...style }}
      aria-hidden="true"
    >
      <path d={d} />
    </IconSvg>
  );
}
