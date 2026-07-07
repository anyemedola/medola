import type { ReactNode } from 'react';
import { TabBarButton, TabBarRow } from './styles';

export interface TabBarProps {
  children?: ReactNode;
}

/** Drop-in replacement for `<div className="app-tabs">` (pill-shaped tab group container). */
export function TabBar({ children }: TabBarProps) {
  return <TabBarRow>{children}</TabBarRow>;
}

export interface TabBarItemProps {
  active: boolean;
  onClick: () => void;
  /** Stretches to fill the row — used by ChatPage's Pace selector, not by WorkspacePage's tabs. */
  grow?: boolean;
  children?: ReactNode;
}

/** Drop-in replacement for `<button className="app-tab[ on]">`. */
export function TabBarItem({ active, onClick, grow = false, children }: TabBarItemProps) {
  return (
    <TabBarButton type="button" $active={active} $grow={grow} onClick={onClick}>
      {children}
    </TabBarButton>
  );
}
