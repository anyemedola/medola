import { styled } from '@mui/material/styles';
import MuiAvatar from '@mui/material/Avatar';

export const StyledAvatar = styled(MuiAvatar)(({ theme }) => ({
  width: 34,
  height: 34,
  borderRadius: 10,
  background: theme.medola.sea[700],
  boxShadow: `0 4px 12px -4px ${theme.medola.sea[700]}`,
}));
