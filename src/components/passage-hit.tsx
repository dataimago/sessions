import Link from 'next/link';

import { formatLocator } from '@/lib/bundle';
import { passageHref, type Collection, type PassageHit } from '@/lib/library';

function excerpt(text: string, max = 420): string {
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, '')} …` : text;
}

/** One search result: the document, who shared it, where in it, and the passage's opening. */
export function PassageHitCard({ c, hit, showSession = false }: { c: Collection; hit: PassageHit; showSession?: boolean }) {
  const owner = c.participants.get(hit.document.owner)?.displayName ?? hit.document.owner;
  const where = formatLocator(hit.chunk.locator);
  return (
    <article className="card space-y-2">
      <p className="text-sm">
        <Link href={passageHref(c, hit.chunk)} className="font-semibold">{hit.document.title}</Link>
        <span className="text-stone-600"> · {[owner, where].filter(Boolean).join(' · ')}</span>
      </p>
      {showSession ? <p className="text-sm text-stone-600">{c.bundle.session.title}, {c.bundle.session.event}</p> : null}
      <p className="passage">{excerpt(hit.chunk.text)}</p>
    </article>
  );
}
