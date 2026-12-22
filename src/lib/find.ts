/**
 * Find: search across every session. Sessions match on their public frame (title, event, date,
 * people, guiding questions); passages use the same hybrid search as a session's own page, over
 * one library-wide index so scores are comparable between sessions.
 *
 * Everything here comes from `listCollections()`. If some sessions stop being public, that is
 * the one place to filter.
 */
import { listCollections, type Collection, type PassageHit } from './library';
import { bm25Scores, buildBm25, hybridSearch, ranked, tokenize } from './search';

export interface LibraryPassageHit extends PassageHit {
  collection: Collection;
}

export interface Finder {
  sessions(query: string, limit?: number): Collection[];
  passages(query: string, queryVector: Float32Array | null, limit: number): LibraryPassageHit[];
}

function monthAndYear(heldOn: string): string {
  const date = new Date(`${heldOn}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function frameText(c: Collection): string {
  const s = c.bundle.session;
  return [
    s.title,
    s.event,
    s.venue,
    s.heldOn,
    monthAndYear(s.heldOn),
    ...s.participants.flatMap((p) => [p.displayName, p.affiliation]),
    ...s.guidingQuestions.flatMap((q) => [q.label ?? '', q.text]),
  ].join('\n');
}

export function buildFinder(collections: Collection[]): Finder {
  const byId = new Map(collections.map((c) => [c.id, c]));
  const frames = buildBm25(collections.map((c) => ({ id: c.id, text: frameText(c) })));
  const frameTerms = new Map(frames.docs.map((d) => [d.id, d.tf]));

  // A passage id is unique within its session only, so the index key carries both.
  const refs = new Map<string, { collection: Collection; chunkId: string }>();
  const items: { id: string; text: string }[] = [];
  const vectors = new Map<string, Float32Array>();
  for (const c of collections) {
    for (const chunk of c.bundle.chunks) {
      const key = `${c.id}#${chunk.id}`;
      refs.set(key, { collection: c, chunkId: chunk.id });
      items.push({ id: key, text: chunk.text });
      const vector = c.vectors?.get(chunk.id);
      if (vector) vectors.set(key, vector);
    }
  }
  const bm25 = buildBm25(items);

  return {
    sessions(query, limit = 20) {
      const terms = [...new Set(tokenize(query))];
      // At least half the words must match, so one common word does not list every session.
      return ranked(bm25Scores(frames, query))
        .filter((id) => terms.filter((t) => frameTerms.get(id)?.has(t)).length * 2 >= terms.length)
        .slice(0, limit)
        .flatMap((id) => byId.get(id) ?? []);
    },
    passages(query, queryVector, limit) {
      return hybridSearch({ bm25, vectors: vectors.size > 0 ? vectors : null, query, queryVector, limit }).flatMap((hit) => {
        const ref = refs.get(hit.id);
        const chunk = ref?.collection.chunks.get(ref.chunkId);
        const document = chunk ? ref?.collection.documents.get(chunk.documentId) : undefined;
        return ref && chunk && document ? [{ ...hit, collection: ref.collection, chunk, document }] : [];
      });
    },
  };
}

let cache: Finder | null = null;

export function finder(): Finder {
  if (!cache) cache = buildFinder(listCollections());
  return cache;
}

export function newestFirst(collections: Collection[]): Collection[] {
  return [...collections].sort(
    (a, b) => b.bundle.session.heldOn.localeCompare(a.bundle.session.heldOn) || a.id.localeCompare(b.id),
  );
}
