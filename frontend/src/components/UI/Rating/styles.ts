import { styled } from '@mui/material/styles';

export const RatingBadge = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  background: theme.medola.olive[100],
  color: theme.medola.olive[700],
  fontWeight: 800,
  fontSize: 13,
  padding: '3px 8px',
  borderRadius: 7,
  fontVariantNumeric: 'tabular-nums',
}));
