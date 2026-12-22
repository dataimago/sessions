import Link from 'next/link';

import { SessionCard } from '@/components/session-card';
import { conferences } from '@/lib/library';

export default function LibraryHome() {
  return (
    <div className="page space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold sm:text-4xl">Sessions</h1>
        <p className="text-lg text-stone-700">
          Each entry holds the materials the participants of one conference session chose to share: statements, slides, briefs,
          bios and the chair&apos;s notes. Read them, search them, ask questions with cited answers, or connect an AI agent.
        </p>
        <p><Link href="/overview">What a session is</Link> · <Link href="/find">Find across all sessions</Link></p>
      </section>
      {conferences().map(({ conference, event, collections }) => (
        <section key={conference} className="space-y-3">
          <h2 className="text-xl font-semibold">
            <Link href={`/${conference}`} className="no-underline hover:underline">{event}</Link>
          </h2>
          <ul className="space-y-3">
            {collections.map((c) => (
              <SessionCard key={c.id} c={c} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
