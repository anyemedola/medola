import { LogoMark, LogoRow, LogoText } from './styles';

export interface LogoProps {
  size?: number;
  color?: string;
  mono?: boolean;
}

export function Logo({ size = 22, color, mono = false }: LogoProps) {
  const c = color || 'var(--brand-600, #1A615D)';
  return (
    <LogoRow>
      <LogoMark $size={size} $color={c}>
        <svg width={size - 2} height={size - 2} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 19.5a2.5 2.5 0 1 0 0-.01M17.5 7.5a2.5 2.5 0 1 0 0-.01M9 19.5h6a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h2" />
        </svg>
      </LogoMark>
      <LogoText $size={size} $mono={mono} $color={c}>
        Medol<em>a</em>
      </LogoText>
    </LogoRow>
  );
}
