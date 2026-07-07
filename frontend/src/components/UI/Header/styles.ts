import { styled } from '@mui/material/styles';

export const HeaderBar = styled('div')(({ theme }) => ({
  position: 'sticky',
  top: 0,
  zIndex: 30,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 22px',
  background: 'rgba(251,246,236,.85)',
  backdropFilter: 'blur(12px)',
  borderBottom: `1px solid ${theme.medola.sand[200]}`,
}));

export const HeaderHomeButton = styled('button')({
  display: 'flex',
  alignItems: 'center',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  padding: 0,
});

export const HeaderRight = styled('div')({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
});
