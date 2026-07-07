import { styled } from '@mui/material/styles';

export const StyledVDivider = styled('span', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $height: number }>(({ theme, $height }) => ({
  width: 1,
  height: $height,
  background: theme.medola.sand[200],
}));
