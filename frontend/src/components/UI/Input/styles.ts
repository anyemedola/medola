import { styled } from '@mui/material/styles';

export const StyledInput = styled('input', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $borderless: boolean }>(({ theme, $borderless }) => ({
  width: '100%',
  padding: '13px 16px',
  borderRadius: theme.medola.radius.md,
  background: '#fff',
  border: `1px solid ${theme.medola.sand[200]}`,
  fontSize: 15,
  transition: 'border-color .15s ease, box-shadow .15s ease',
  outline: 'none',
  '&:focus': { borderColor: theme.medola.sea[500], boxShadow: `0 0 0 4px ${theme.medola.sea[100]}` },

  ...($borderless && {
    border: 'none',
    background: 'none',
    boxShadow: 'none',
    padding: 0,
    '&:focus': { border: 'none', boxShadow: 'none' },
  }),
}));
