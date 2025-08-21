import { createTheme } from '@mui/material/styles';

// Prefer system font stack to avoid webfont swap and CLS
const systemFontStack = [
  'system-ui',
  '-apple-system',
  'Segoe UI',
  'Roboto',
  'Helvetica',
  'Arial',
  'sans-serif',
  'Apple Color Emoji',
  'Segoe UI Emoji',
].join(',');

export const theme = createTheme({
  typography: {
    fontFamily: systemFontStack,
  },
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
  },
});

export default theme;


