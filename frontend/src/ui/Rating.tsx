export function Rating({ value }: { value: number }) {
  return (
    <span className="row gap-2" style={{ alignItems: 'center' }}>
      <span
        style={{
          background: 'var(--olive-100)',
          color: 'var(--olive-700)',
          fontWeight: 800,
          fontSize: 13,
          padding: '3px 8px',
          borderRadius: 7,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value.toFixed(1)}
      </span>
    </span>
  );
}
