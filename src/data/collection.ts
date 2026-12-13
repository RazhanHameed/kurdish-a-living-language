import { chapters } from './handbook';
import { guides as structure } from './structure';
import { guides as society } from './society';
import { glossary } from './glossary';
import { portraits } from './portraits';
import { stories, worlds } from './site';

// Validate at generation time, before a broken or misattributed link reaches any locale.
const guides = [...structure, ...society];
if (guides.length !== chapters.length) throw new Error('Incomplete handbook edition');
export const collection = chapters.map((chapter, i) => {
  const guide = guides[i];
  const [start, end] = guide.pages;
  if (guide.id !== chapter.id || start < chapter.start || end > chapter.end || start > end)
    throw new Error(`Check chapter ${chapter.id} and its source range`);
  if (!chapters[guide.related-1] || guide.related === guide.id ||
      !stories.some(s => s.id === guide.story) || !worlds.some(w => w.id === guide.world))
    throw new Error(`Invalid reading trail at chapter ${chapter.id}`);
  return { ...chapter, ...guide, locator: start === end ? `p. ${start}` : `pp. ${start}–${end}` };
});
if (portraits.length !== 6 || portraits.some((p,i) => p.id !== i+2 || !collection[p.related-1]))
  throw new Error('Each variety chapter must have a linked portrait');
if (glossary.some(g => !collection[g.chapter-1])) throw new Error('Unlinked glossary entry');
export const terms = [...glossary].sort((a,b) => a.term.localeCompare(b.term,'en'));
export type Entry = typeof collection[number];
