import { styled } from '@mui/material/styles';
import { medolaTagTones, type TagTone } from '@/theme';

export const StyledTag = styled('span', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $tone: TagTone; $large: boolean; $mb?: number; $overlay?: boolean }>(({ $tone, $large, $mb, $overlay }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: $large ? '8px 14px' : '4px 10px',
  borderRadius: 999,
  fontSize: $large ? 13 : 12,
  fontWeight: 600,
  letterSpacing: '.01em',
  background: medolaTagTones[$tone].bg,
  color: medolaTagTones[$tone].text,
  marginBottom: $mb,
  ...($overlay && { position: 'absolute', top: 12, left: 12, zIndex: 3 }),
}));
