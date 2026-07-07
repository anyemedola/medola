import type { ReactNode } from 'react';
import { Logo } from '../Logo/Logo';
import { HeaderBar, HeaderHomeButton, HeaderRight } from './styles';

export interface HeaderProps {
  onHome: () => void;
  center?: ReactNode;
  right?: ReactNode;
}

/** Sticky top bar shared by the chat and workspace screens. Migrated from layout/AppTopbar.tsx. */
export function Header({ onHome, center, right }: HeaderProps) {
  return (
    <HeaderBar>
      <HeaderHomeButton onClick={onHome} type="button">
        <Logo size={20} />
      </HeaderHomeButton>
      {center}
      <HeaderRight>{right}</HeaderRight>
    </HeaderBar>
  );
}
