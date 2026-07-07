import { styled } from '@mui/material/styles';
import MuiSlider from '@mui/material/Slider';

export const StyledSlider = styled(MuiSlider)(({ theme }) => ({
  color: theme.medola.sea[700],
  height: 6,
  padding: '13px 0',

  '& .MuiSlider-rail': {
    backgroundColor: theme.medola.sand[200],
    opacity: 1,
  },
  '& .MuiSlider-track': {
    border: 'none',
  },
  '& .MuiSlider-thumb': {
    width: 22,
    height: 22,
    background: theme.medola.sea[700],
    border: '3px solid #fff',
    boxShadow: theme.medola.shadow.md,
    '&:hover, &.Mui-focusVisible': {
      boxShadow: theme.medola.shadow.md,
    },
    '&.Mui-active': {
      boxShadow: theme.medola.shadow.lg,
    },
  },
}));

export const SliderCaptionRow = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: 8,
});

export const SliderCaption = styled('span')(({ theme }) => ({
  fontFamily: theme.medola.font.mono,
  fontSize: 11.5,
  color: theme.medola.ink[500],
}));
