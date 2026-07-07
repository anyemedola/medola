import type { CSSProperties, ReactNode } from 'react';
import { PhotoCaption, PhotoFrame, type PhotoVariant } from './styles';

export type { PhotoVariant };

export interface PhotoProps {
  variant?: PhotoVariant;
  caption?: string;
  round?: number | string;
  /** Fixed height in px — replaces the old `style={{ height }}` call sites. */
  height?: number;
  /** Fills 100% of the parent — used for absolutely-positioned collage slots. */
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export function Photo({ variant = 'terra', caption, round = 0, height, fill = false, style, className, children }: PhotoProps) {
  return (
    <PhotoFrame $variant={variant} $round={round} $fill={fill} style={{ height, ...style }} className={className}>
      {children}
      {caption && <PhotoCaption>{caption}</PhotoCaption>}
    </PhotoFrame>
  );
}
