import type { ReactNode } from 'react';
import type { CSSProperties } from 'react';
import { StyledChip } from './styles';

export interface ChipProps {
  selected?: boolean;
  /** 34x34 square variant used by ChatPage's traveler/nights stepper. */
  iconOnly?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Drop-in replacement for `<button className="chip">` / `<button className="chip on">`. */
export function Chip({ selected = false, iconOnly = false, onClick, style, children }: ChipProps) {
  return (
    <StyledChip type="button" $selected={selected} $iconOnly={iconOnly} onClick={onClick} style={style}>
      {children}
    </StyledChip>
  );
}
