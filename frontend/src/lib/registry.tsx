'use client';

import { useState, type ReactNode } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';

/**
 * App Router + styled-components SSR bridge (the pattern documented by Next.js
 * for CSS-in-JS libraries: https://nextjs.org/docs/app/building-your-application/styling/css-in-js).
 * Needed because MUI's `styled()` is aliased to styled-components (@mui/styled-engine-sc)
 * — without this, styles emitted during server rendering never reach the client markup.
 */
export function StyledComponentsRegistry({ children }: { children: ReactNode }) {
  const [sheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement();
    sheet.instance.clearTag();
    return <>{styles}</>;
  });

  if (typeof window !== 'undefined') return <>{children}</>;

  return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>;
}
