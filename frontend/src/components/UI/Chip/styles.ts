import { styled } from '@mui/material/styles';

export const StyledChip = styled('button', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $selected: boolean; $iconOnly: boolean }>(({ theme, $selected, $iconOnly }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: $iconOnly ? 'center' : 'flex-start',
  gap: 7,
  padding: $iconOnly ? 0 : '7px 13px',
  width: $iconOnly ? 34 : undefined,
  height: $iconOnly ? 34 : undefined,
  borderRadius: $iconOnly ? 9 : theme.medola.radius.pill,
  fontSize: 13.5,
  fontWeight: 500,
  background: $selected ? theme.medola.sea[700] : '#fff',
  border: `1px solid ${$selected ? theme.medola.sea[700] : theme.medola.sand[200]}`,
  color: $selected ? '#fff' : theme.medola.ink[700],
  transition: 'all .15s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: $selected ? theme.medola.sea[800] : theme.medola.sea[500],
    background: $selected ? theme.medola.sea[800] : '#fff',
    color: $selected ? '#fff' : theme.medola.ink[900],
  },
  '& svg': { width: 15, height: 15 },
}));
