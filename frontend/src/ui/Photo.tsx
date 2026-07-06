import type { CSSProperties, ReactNode } from 'react';

export type PhotoVariant = 'terra' | 'sea' | 'olive' | 'gold';

export interface PhotoProps {
  variant?: PhotoVariant;
  caption?: string;
  style?: CSSProperties;
  className?: string;
  round?: number | string;
  children?: ReactNode;
}

export function Photo({ variant = 'terra', caption, style, className = '', children, round }: PhotoProps) {
  return (
    <div className={`photo ${variant} ${className}`} style={{ borderRadius: round ?? 0, ...style }}>
      {children}
      {caption && <span className="photo-cap">{caption}</span>}
    </div>
  );
}
