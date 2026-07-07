'use client';

import { createGlobalStyle } from 'styled-components';

/**
 * Replaces the old styles/tokens.css + styles/layout.css global rules (resets,
 * scrollbar, selection, keyframes) now that colors/radii/shadows live in theme.ts.
 * Reads `theme.medola.*` from the same MUI ThemeProvider — @mui/styled-engine-sc
 * bridges MUI's ThemeProvider into styled-components' own theme context, so this
 * plain `styled-components` GlobalStyle sees the identical theme object.
 */
export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body { height: 100%; }

  body {
    font-family: ${({ theme }) => theme.medola.font.sans};
    background: ${({ theme }) => theme.medola.sand[50]};
    color: ${({ theme }) => theme.medola.ink[900]};
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    font-size: 16px;
    line-height: 1.5;
  }

  #__next { min-height: 100%; }

  ::selection {
    background: ${({ theme }) => theme.medola.sea[100]};
    color: ${({ theme }) => theme.medola.ink[900]};
  }

  button { font-family: inherit; cursor: pointer; border: none; background: none; color: inherit; }
  input, textarea, select { font-family: inherit; color: inherit; }
  a { color: inherit; text-decoration: none; }

  ::-webkit-scrollbar { width: 11px; height: 11px; }
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.medola.sand[300]};
    border-radius: 999px;
    border: 3px solid ${({ theme }) => theme.medola.sand[50]};
  }
  ::-webkit-scrollbar-thumb:hover { background: ${({ theme }) => theme.medola.ink[400]}; }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes riseUp { from { transform: translateY(12px); } to { transform: none; } }
  @keyframes pop { 0% { transform: scale(.96); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
  @keyframes dotpulse { 0%, 60%, 100% { transform: translateY(0); opacity: .4; } 30% { transform: translateY(-5px); opacity: 1; } }
  @keyframes shimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .001ms !important; transition-duration: .001ms !important; }
  }
`;
