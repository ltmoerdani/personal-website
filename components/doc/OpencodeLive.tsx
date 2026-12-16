'use client';

import type { ReactNode } from 'react';
import { CaseStat } from '@/components/CasePrimitives';
import { T } from '@/components/T';
import { formatInstalls, useInstallCount } from '@/lib/useInstallCount';

/** First figure in the hero ledger. The hook keeps its own fallback. */
export function OpencodeInstallStat() {
  const { installs } = useInstallCount();
  return (
    <CaseStat
      value={formatInstalls(installs)}
      labelEn="Installs"
      labelId="Instalasi"
    />
  );
}

/** Render-prop island: the paragraph stays authored in one place per language. */
export function OpencodeInstalls({
  children,
}: {
  children: (formatted: string) => ReactNode;
}) {
  const { installs } = useInstallCount();
  return <>{children(formatInstalls(installs))}</>;
}

/**
 * The page is a Server Component, so a render-prop function cannot cross the
 * boundary from it. These two small islands call `OpencodeInstalls` on the
 * client and take plain strings from the server page.
 */
export function OpencodeInstallNumber({ className }: { className?: string }) {
  return (
    <OpencodeInstalls>
      {(formatted) => <span className={className}>{formatted}</span>}
    </OpencodeInstalls>
  );
}

export function OpencodeInstallsText({
  enBefore,
  enAfter,
  idBefore,
  idAfter,
}: {
  enBefore: string;
  enAfter: string;
  idBefore: string;
  idAfter: string;
}) {
  return (
    <OpencodeInstalls>
      {(formatted) => (
        <T
          en={<>{enBefore}{formatted}{enAfter}</>}
          id={<>{idBefore}{formatted}{idAfter}</>}
        />
      )}
    </OpencodeInstalls>
  );
}
