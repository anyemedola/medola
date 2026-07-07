import { styled } from '@mui/material/styles';

export const TabBarRow = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: 4,
  background: theme.medola.sand[150],
  padding: 4,
  borderRadius: theme.medola.radius.pill,
}));

export const TabBarButton = styled('button', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $active: boolean; $grow: boolean }>(({ theme, $active, $grow }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 7,
  flex: $grow ? 1 : undefined,
  padding: '8px 16px',
  borderRadius: theme.medola.radius.pill,
  fontSize: 14,
  fontWeight: 600,
  color: $active ? theme.medola.ink[900] : theme.medola.ink[500],
  background: $active ? '#fff' : 'transparent',
  boxShadow: $active ? theme.medola.shadow.sm : 'none',
  transition: 'all .15s ease',
  '&:hover': { color: theme.medola.ink[900] },
  '& svg': { width: 16, height: 16 },
}));
