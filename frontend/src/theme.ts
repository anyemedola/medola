import { createTheme } from '@mui/material/styles';

/** Ported 1:1 from the old styles/tokens.css custom properties. */
export const medolaColors = {
  sand: { 50: '#FBF3F1', 100: '#F6E9E6', 150: '#EFDCD8', 200: '#E4CCC7', 300: '#D3B4AF' },
  ink: { 900: '#133D3A', 800: '#174945', 700: '#24534F', 600: '#3C635F', 500: '#5E827E', 400: '#8AA5A1' },
  terra: { 700: '#BF565E', 600: '#D97C82', 500: '#EFA8AC', 400: '#F3BFC2', 100: '#FBE3E5' },
  sea: { 800: '#0F3835', 700: '#1A615D', 500: '#2C817B', 300: '#7FB0AB', 100: '#D5E6E4' },
  gold: { 700: '#9C6C2E', 600: '#B07C3C', 500: '#D9A46A', 300: '#EAC99C', 100: '#F6E8D4' },
  olive: { 700: '#5E7038', 600: '#708B44', 500: '#8FA36B', 100: '#E7EDD8' },
} as const;

const medolaExtras = {
  radius: { sm: '8px', md: '14px', lg: '22px', xl: '30px', pill: '999px' },
  shadow: {
    sm: '0 1px 2px rgba(19,61,58,.06), 0 1px 3px rgba(19,61,58,.05)',
    md: '0 4px 14px rgba(19,61,58,.09), 0 2px 6px rgba(19,61,58,.05)',
    lg: '0 18px 48px rgba(19,61,58,.15), 0 6px 16px rgba(19,61,58,.08)',
    xl: '0 30px 80px rgba(15,56,53,.22)',
  },
  font: {
    display: "'Instrument Serif', Georgia, 'Times New Roman', serif",
    sans: "'Hanken Grotesk', system-ui, -apple-system, sans-serif",
    mono: "'Space Mono', ui-monospace, 'SFMono-Regular', monospace",
  },
  /** Matches the old --border / --border-soft custom properties. */
  border: `1px solid ${medolaColors.sand[200]}`,
  borderSoft: `1px solid ${medolaColors.sand[150]}`,
};

/** tag/chip background+text pairs, ported from the old `.tag-*` classes in layout.css. */
export const medolaTagTones = {
  terra: { bg: medolaColors.terra[100], text: medolaColors.terra[700] },
  sea: { bg: medolaColors.sea[100], text: medolaColors.sea[800] },
  gold: { bg: medolaColors.gold[100], text: medolaColors.gold[700] },
  olive: { bg: medolaColors.olive[100], text: medolaColors.olive[700] },
  sand: { bg: medolaColors.sand[150], text: medolaColors.ink[700] },
} as const;

export type TagTone = keyof typeof medolaTagTones;

declare module '@mui/material/styles' {
  interface Theme {
    medola: typeof medolaColors & typeof medolaExtras;
  }
  interface ThemeOptions {
    medola?: typeof medolaColors & typeof medolaExtras;
  }
}

/**
 * `createGlobalStyle` (used in app/globalStyles.ts) reads styled-components' own
 * `DefaultTheme`, not MUI's `Theme` — @mui/styled-engine-sc bridges the *value*
 * at runtime (same object), but TypeScript needs this augmented separately.
 */
declare module 'styled-components' {
  interface DefaultTheme {
    medola: typeof medolaColors & typeof medolaExtras;
  }
}

export const theme = createTheme({
  palette: {
    primary: { main: medolaColors.sea[700], light: medolaColors.sea[500], dark: medolaColors.sea[800], contrastText: '#fff' },
    secondary: { main: medolaColors.terra[500], light: medolaColors.terra[400], dark: medolaColors.terra[700], contrastText: '#fff' },
    background: { default: medolaColors.sand[50], paper: '#ffffff' },
    text: { primary: medolaColors.ink[900], secondary: medolaColors.ink[500] },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "'Hanken Grotesk', system-ui, -apple-system, sans-serif",
  },
  medola: { ...medolaColors, ...medolaExtras },
});
