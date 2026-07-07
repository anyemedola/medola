import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

export const StyledCard = styled(Box, {
  shouldForwardProp: (prop) => prop !== '$padding',
})<{ $padding: number | string }>(({ theme, $padding }) => ({
  background: '#fff',
  border: `1px solid ${theme.medola.sand[200]}`,
  borderRadius: theme.medola.radius.lg,
  boxShadow: theme.medola.shadow.sm,
  padding: $padding,
}));
