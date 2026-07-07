import type { TagTone } from '@/theme';

/**
 * The mock dataset / API DTOs (types/trip.ts) still encode tag colors as
 * `tagClass: 'tag-gold'` strings (leftover from the old CSS-class mockup).
 * This maps that string to the typed `TagTone` the new `<Tag>` component takes,
 * without having to touch the data layer's shape.
 */
export function tagToneFromClass(tagClass: string): TagTone {
  const tone = tagClass.replace(/^tag-/, '');
  const valid: TagTone[] = ['terra', 'sea', 'gold', 'olive', 'sand'];
  return (valid as string[]).includes(tone) ? (tone as TagTone) : 'sand';
}
