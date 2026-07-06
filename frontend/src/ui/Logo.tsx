export interface LogoProps {
  size?: number;
  color?: string;
  mono?: boolean;
}

export function Logo({ size = 22, color, mono = false }: LogoProps) {
  const c = color || 'var(--brand-600)';
  return (
    <span className="row gap-2" style={{ alignItems: 'center' }}>
      <span
        style={{
          width: size + 8,
          height: size + 8,
          borderRadius: 9,
          background: c,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 4px 12px -4px ${c}`,
          flexShrink: 0,
        }}
      >
        <svg width={size - 2} height={size - 2} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 19.5a2.5 2.5 0 1 0 0-.01M17.5 7.5a2.5 2.5 0 1 0 0-.01M9 19.5h6a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h2" />
        </svg>
      </span>
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          fontSize: size * 1.15,
          letterSpacing: '0.005em',
          color: mono ? '#fff' : 'var(--ink-900)',
        }}
      >
        Medol<span style={{ color: c }}>a</span>
      </span>
    </span>
  );
}
