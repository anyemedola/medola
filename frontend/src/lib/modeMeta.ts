export type TransportModeIcon = 'walk' | 'bus' | 'train' | 'car' | 'ship' | 'plane';

export const MODE_META: Record<TransportModeIcon, { icon: string; color: string; bg: string }> = {
  walk: { icon: 'walk', color: 'var(--ink-500)', bg: 'var(--sand-150)' },
  bus: { icon: 'bus', color: 'var(--olive-700)', bg: 'var(--olive-100)' },
  train: { icon: 'train', color: 'var(--sea-700)', bg: 'var(--sea-100)' },
  car: { icon: 'car', color: 'var(--terra-600)', bg: 'var(--terra-100)' },
  ship: { icon: 'ship', color: 'var(--sea-700)', bg: 'var(--sea-100)' },
  plane: { icon: 'plane', color: 'var(--sea-700)', bg: 'var(--sea-100)' },
};
