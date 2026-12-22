import Link from 'next/link';

import { collectionPath, roleLabel, type Collection } from '@/lib/library';

export function SessionCard({ c, showEvent = false }: { c: Collection; showEvent?: boolean }) {
  const s = c.bundle.session;
  return (
    <li className="card">
      <p className="eyebrow">{showEvent ? `${s.event} · ` : ''}{s.heldOn}</p>
      <Link href={collectionPath(c)} className="font-display text-lg font-semibold">{s.title}</Link>
      <p className="mt-1 text-sm text-stone-600">
        {s.participants.map((p) => `${p.displayName} (${roleLabel(p).toLowerCase()})`).join(' · ')}
      </p>
      <p className="mt-1 text-sm text-stone-600">{c.bundle.documents.length} documents</p>
    </li>
  );
}
