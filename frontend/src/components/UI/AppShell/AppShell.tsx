import type { ReactNode } from 'react';
import { ShellCentered, ShellRoot } from './styles';

export interface AppShellProps {
  /** Renders as a centered column (loading/error states) instead of the default top-to-bottom shell. */
  centered?: boolean;
  children?: ReactNode;
}

/** Drop-in replacement for `<div className="app-shell">`, used by Chat, Workspace and the trip loading/error states. */
export function AppShell({ centered = false, children }: AppShellProps) {
  const Root = centered ? ShellCentered : ShellRoot;
  return <Root>{children}</Root>;
}
