import { styled } from '@mui/material/styles';

export const StyledWrap = styled('div', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $pt?: number; $pb?: number }>(({ $pt, $pb }) => ({
  width: '100%',
  maxWidth: 1180,
  margin: '0 auto',
  padding: '0 28px',
  paddingTop: $pt,
  paddingBottom: $pb,
}));
