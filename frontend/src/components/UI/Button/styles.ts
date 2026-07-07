import { styled } from '@mui/material/styles';
import MuiButton from '@mui/material/Button';

export type ButtonVariant = 'primary' | 'ghost' | 'dark';
export type ButtonSize = 'sm' | 'md' | 'lg';

const PADDING: Record<ButtonSize, string> = {
  sm: '9px 15px',
  md: '13px 22px',
  lg: '16px 28px',
};

const FONT_SIZE: Record<ButtonSize, number> = { sm: 13.5, md: 15, lg: 16.5 };

export const StyledButton = styled(MuiButton, {
  shouldForwardProp: (prop) => prop !== '$variant' && prop !== '$size',
})<{ $variant: ButtonVariant; $size: ButtonSize }>(({ theme, $variant, $size }) => ({
  borderRadius: theme.medola.radius.pill,
  fontWeight: 600,
  letterSpacing: '-0.01em',
  textTransform: 'none',
  boxShadow: 'none',
  gap: 9,
  padding: PADDING[$size],
  fontSize: FONT_SIZE[$size],
  minWidth: 0,
  whiteSpace: 'nowrap',

  ...($variant === 'primary' && {
    background: theme.medola.sea[700],
    color: '#fff',
    boxShadow: `0 6px 18px -6px ${theme.medola.sea[700]}`,
    '&:hover': {
      background: theme.medola.sea[800],
      boxShadow: `0 10px 26px -8px ${theme.medola.sea[700]}`,
    },
  }),
  ...($variant === 'ghost' && {
    background: 'transparent',
    color: theme.medola.ink[900],
    border: `1px solid ${theme.medola.sand[200]}`,
    '&:hover': {
      background: theme.medola.sand[100],
      borderColor: theme.medola.sand[300],
    },
  }),
  ...($variant === 'dark' && {
    background: theme.medola.ink[900],
    color: theme.medola.sand[50],
    '&:hover': { background: '#15110b' },
  }),

  '&:active': { transform: 'translateY(1px)' },
  '&.Mui-disabled': { opacity: 0.6 },
}));
