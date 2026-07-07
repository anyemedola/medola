import { styled } from '@mui/material/styles';

export const ShellRoot = styled('div')({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
});

export const ShellCentered = styled('div')({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
});
