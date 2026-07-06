import { Icon } from '../ui/Icon';

export function Avatar() {
  return (
    <span
      style={{
        width: 34,
        height: 34,
        borderRadius: 10,
        background: 'var(--brand-600)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 4px 12px -4px var(--brand-600)',
      }}
    >
      <Icon name="sparkle" size={18} style={{ color: '#fff' }} />
    </span>
  );
}
