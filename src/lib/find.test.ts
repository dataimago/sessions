import { describe, expect, it } from 'vitest';

import { parseBundle } from './bundle';
import { buildFinder, newestFirst } from './find';
import { listCollections, type Collection } from './library';

const first = listCollections()[0]!;

/** The same session under another id, with its frame changed: every passage id now exists twice. */
function twin(id: string, frame: Partial<Collection['bundle']['session']>): Collection {
  const [conference, session] = id.split('/') as [string, string];
  return { ...first, id, conference, session, bundle: { ...first.bundle, collection: id, session: { ...first.bundle.session, ...frame } } };
}

const other = twin('demo-2027/second', {
  title: 'Rivers and bridges',
  event: 'Demo Conference 2027',
  heldOn: '2027-03-02',
  participants: [],
  guidingQuestions: [],
});
const both = buildFinder([first, other]);

describe('find: sessions', () => {
  it('matches a person, an event and a month', () => {
    expect(both.sessions('Derek Briggs').map((c) => c.id)).toEqual([first.id]);
    expect(both.sessions('Demo Conference').map((c) => c.id)).toEqual([other.id]);
    expect(both.sessions('March 2027').map((c) => c.id)).toEqual([other.id]);
  });

  it('needs at least half the words, and lists nothing for stopwords or no match', () => {
    expect(both.sessions('bridges zebra').map((c) => c.id)).toEqual([other.id]);
    expect(both.sessions('bridges zebra quagga')).toEqual([]);
    expect(both.sessions('the of')).toEqual([]);
    expect(both.sessions('zebra')).toEqual([]);
  });

  it('lists sessions newest first', () => {
    expect(newestFirst([first, other]).map((c) => c.id)).toEqual([other.id, first.id]);
  });
});

describe('find: passages', () => {
  it('keeps two sessions with the same passage ids apart', () => {
    const hits = both.passages('peer review journal', null, 60);
    const ids = hits.map((h) => h.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(hits.map((h) => h.collection.id))).toEqual(new Set([first.id, other.id]));
    expect(hits.every((h) => h.collection.chunks.get(h.chunk.id) === h.chunk)).toBe(true);
  });

  it('finds a passage by meaning when given a vector, and by words without one', () => {
    const [chunkId, vector] = [...first.vectors!][0]!;
    expect(buildFinder([first]).passages('zzzz', vector, 1)[0]?.chunk.id).toBe(chunkId);
    expect(buildFinder([first]).passages('zzzz', null, 5)).toEqual([]);
  });
});

it('a conference cannot take the name of a page', () => {
  for (const name of ['overview', 'find', 'api']) {
    expect(() => parseBundle({ ...first.bundle, collection: `${name}/x` })).toThrow(/reserved/);
  }
});
