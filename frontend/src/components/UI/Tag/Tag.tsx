import type { ReactNode } from 'react';
import type { TagTone } from '@/theme';
import { StyledTag } from './styles';

export interface TagProps {
  tone: TagTone;
  large?: boolean;
  mb?: number;
  /** Absolutely positions the tag at the top-left of a `position: relative` parent (e.g. a Photo). */
  overlay?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Drop-in replacement for `<span className="tag tag-{tone}">`. */
export function Tag({ tone, large = false, mb, overlay = false, children, ...rest }: TagProps) {
  return (
    <StyledTag $tone={tone} $large={large} $mb={mb} $overlay={overlay} {...rest}>
      {children}
    </StyledTag>
  );
}
