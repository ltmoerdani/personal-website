import { notFound } from 'next/navigation';

/**
 * Any unmatched path under a valid locale renders the locale's 404
 * (`app/[locale]/not-found.tsx`) instead of the framework's default page.
 */
export default function CatchAll() {
  notFound();
}
