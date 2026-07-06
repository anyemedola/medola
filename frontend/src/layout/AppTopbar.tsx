import type { ReactNode } from 'react';
import { Logo } from '../ui/Logo';

export interface AppTopbarProps {
  onHome: () => void;
  center?: ReactNode;
  right?: ReactNode;
}

export function AppTopbar({ onHome, center, right }: AppTopbarProps) {
  return (
    <div className="app-topbar">
      <button onClick={onHome} style={{ display: 'flex', alignItems: 'center' }}>
        <Logo size={20} />
      </button>
      {center}
      <div className="row gap-3">{right}</div>
    </div>
  );
}
