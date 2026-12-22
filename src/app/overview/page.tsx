import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Overview',
  description: 'What a sesh is, what a session holds, and how to use one.',
};

export default function OverviewPage() {
  return (
    <div className="page space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold sm:text-4xl">Overview</h1>
        <p className="text-lg text-stone-700">Each sesh yields a session. The sesh happens once; its session stays here to be read, searched and cited.</p>
      </header>

      <section className="space-y-3" aria-labelledby="sesh">
        <h2 id="sesh" className="text-xl font-semibold">What a sesh is</h2>
        <p>
          A sesh is a working session, such as a conference panel, in which people and an AI take up a set of questions
          together. It has a goal, a time limit and a shared set of materials. The people lead it, and a chair decides when
          the AI may speak.
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="session">
        <h2 id="session" className="text-xl font-semibold">What a session is</h2>
        <p>
          A session is the entry a sesh leaves on this site: who took part, the questions they set out to answer, and the
          materials they chose to share, such as statements, slides, briefs and bios. Every passage has its own address, so it
          can be cited.
        </p>
        <p>
          A session holds only what its participants agreed to share. The first one, from AIME-Con 2026, holds materials
          prepared before the panel. It has no transcript or recording of what was said there.
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="use">
        <h2 id="use" className="text-xl font-semibold">What you can do with one</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Read</strong> the documents, each linked to its original.</li>
          <li><strong>Search</strong> one session from its own page, or all of them with <Link href="/find">Find</Link>.</li>
          <li>
            <strong>Ask</strong> a session a question. The answer cites the passages it rests on, and says so when the materials
            do not answer.
          </li>
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="sharing">
        <h2 id="sharing" className="text-xl font-semibold">How sharing works</h2>
        <p>
          Materials appear with their authors&apos; permission. They come from a public repository the participants chose to
          share, fixed at one version, so a citation keeps pointing at the same words. The site is read-only and needs no
          sign-in.
        </p>
      </section>

      <section id="agents" className="scroll-mt-28 space-y-3" aria-labelledby="agents-title">
        <h2 id="agents-title" className="text-xl font-semibold">For AI agents</h2>
        <p>An AI agent can read and search every session too:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>MCP, read-only, at <code className="font-mono text-sm">/api/mcp</code></li>
          <li><a href="/llms.txt">llms.txt</a>, which describes the site and lists the sessions</li>
          <li>The REST API, described in <a href="/api/openapi.json">OpenAPI</a></li>
        </ul>
      </section>
    </div>
  );
}
