'use client';

import { useEffect } from 'react';

/**
 * The root layout sits outside the [locale] segment, so its <html lang> is a
 * fixed default. This sets the real document language: an inline script for
 * the first paint, and an effect for client-side switches between locales.
 */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <script
      // Static string from our own locale config, not user input.
      dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(lang)}` }}
    />
  );
}
