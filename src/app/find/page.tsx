import type { Metadata } from 'next';
import { headers } from 'next/headers';

import { PassageHitCard } from '@/components/passage-hit';
import { SessionCard } from '@/components/session-card';
import { READ_LIMIT_PER_MINUTE, clientIp } from '@/lib/api';
import { finder, newestFirst } from '@/lib/find';
import { listCollections } from '@/lib/library';
import { counterStore, hitOrAllow } from '@/lib/limits';
import { embedQuery } from '@/lib/models';

export const metadata: Metadata = { title: 'Find', description: 'Search every session: titles, people, questions and the materials themselves.' };

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function FindPage({ searchParams }: Props) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 500) ?? '';
  const searching = q.length >= 2;
  // The same per-IP read budget as a session's own search: each query embeds once.
  const allowed =
    searching && (await hitOrAllow(counterStore(), 'read', clientIp({ headers: await headers() }), READ_LIMIT_PER_MINUTE, 60));
  const sessions = allowed ? finder().sessions(q) : [];
  const passages = allowed ? finder().passages(q, await embedQuery(q), 12) : [];
  return (
    <div className="page space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold sm:text-4xl">Find</h1>
        <p className="text-stone-700">
          Search every session by title, event, date, person or guiding question, and search inside the materials.
        </p>
        <form action="/find" className="flex gap-2" role="search">
          <label htmlFor="q" className="sr-only">Search all sessions</label>
          <input id="q" name="q" defaultValue={q} className="input" placeholder="A person, a topic, a conference" />
          <button className="btn" type="submit">Find</button>
        </form>
      </header>

      {searching && !allowed ? (
        <p className="text-stone-700">Too many searches from this address. Try again in a minute.</p>
      ) : null}

      {allowed ? (
        <>
          <section className="space-y-3" aria-labelledby="sessions">
            <h2 id="sessions" className="text-xl font-semibold">Sessions</h2>
            {sessions.length > 0 ? (
              <ul className="space-y-3">{sessions.map((c) => <SessionCard key={c.id} c={c} showEvent />)}</ul>
            ) : (
              <p className="text-stone-700">No session matches by title, event, date, person or question.</p>
            )}
          </section>
          <section className="space-y-3" aria-labelledby="passages">
            <h2 id="passages" className="text-xl font-semibold">Passages</h2>
            {passages.length > 0 ? (
              passages.map((h) => <PassageHitCard key={h.id} c={h.collection} hit={h} showSession />)
            ) : (
              <p className="text-stone-700">No passage in the materials matches.</p>
            )}
          </section>
        </>
      ) : null}

      {!searching ? (
        <section className="space-y-3" aria-labelledby="all">
          <h2 id="all" className="text-xl font-semibold">All sessions, newest first</h2>
          <ul className="space-y-3">{newestFirst(listCollections()).map((c) => <SessionCard key={c.id} c={c} showEvent />)}</ul>
        </section>
      ) : null}
    </div>
  );
}
