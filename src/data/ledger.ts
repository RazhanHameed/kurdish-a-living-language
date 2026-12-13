import { createHash } from 'node:crypto';
import { chapters } from './handbook';
import { furtherEvidence, termEvidence } from './evidence';
import { dictionary, listNotes, readingSource, routes, sourceForms } from './usage';
import { comparisons } from './comparisons';
import { timelineEras } from './timeline';
import { dossiers, words } from './graph';
import { edition } from './reader';
import { recordingArchive, recordings } from './recordings';
import { wordMeaning, originLanguages, originRelations } from './wordLabels';
import { revisionDate, tr, type Citation, type Revision } from './schema';
import { stories, worlds, type Lang, type Text } from './site';

// Public evidence only. Reviewer identities, decisions and negotiations live outside dist.
export interface LedgerItem extends Revision {
  scope:'guide'|'term'|'article'|'word'|'recording'|'portrait'|'story'|'gallery';
  title:Text;
  content:Text;
  evidence:Citation[];
}
const books = { en:edition('en'), kmr:edition('kmr'), ckb:edition('ckb') };
const inEach = (read:(lang:Lang)=>string) => tr(read('en'),read('kmr'),read('ckb'));
const ids=new Set<string>();
export const ledger:LedgerItem[]=[];
function add(item:Omit<LedgerItem,'digest'|'date'>, dependencies:unknown = null) {
  if(ids.has(item.id)||!item.evidence.length) throw Error(`Missing evidence or duplicate: ${item.id}`);
  for(const source of item.evidence) {
    if('chapter' in source) {
      const chapter=chapters[source.chapter-1], [start,end]=source.pages;
      if(!chapter || start<chapter.start || end>chapter.end || start>end) throw Error(`Invalid printed pages for ${item.id}: ${start}–${end}`);
    } else if(!source.url.startsWith('https://')||!source.locator) throw Error(`Missing locator: ${item.id}`);
  }
  ids.add(item.id);
  const digest=createHash('sha256').update(JSON.stringify([item,dependencies])).digest('hex');
  ledger.push({...item,digest,date:revisionDate});
}
const bookEvidence=(chapter:number):Citation=>{
  const {start,end}=chapters[chapter-1];
  return {chapter,pages:[start,end]};
};
for(const article of dossiers) {
  for(const claim of article.claims) {
    add({id:`${article.id}.${claim.id}`,scope:'article',path:`/encyclopedia/${article.id}/#claim-${claim.id}`,
      title:article.title,content:claim.text,evidence:claim.evidence},
      [claim.kind,article.intro,article.aliases,article.pronunciation,article.example,article.chapters]);
  }
}
for(const [i,g] of books.en.entries.entries()) {
  for(const field of ['answer','example','limit'] as const) {
    const evidence:Citation[]=[{chapter:g.id,pages:g.pages}];
    for(const {sections,chapter,pages} of furtherEvidence[g.id]??[]) {
      if(sections.includes(field)) evidence.push({chapter,pages});
    }
    add({id:`guide-${g.id}.${field}`,scope:'guide',path:`/library/${g.id}/#${field}`,
      title:inEach(l=>books[l].entries[i].question),content:inEach(l=>books[l].entries[i][field]), evidence},
      [g.title,g.author,g.start,g.end]);
  }
}
for(const [i,p] of books.en.varieties.entries()) {
  const evidence:Citation[]=p.pages.split(', ').map(range=>{
    const [a,b]=range.split('–').map(Number);
    return {chapter:p.id,pages:[a,b??a]};
  });
  for(const field of ['region','voices','difference','evidence','caution'] as const) {
    add({id:`portrait-${p.id}.${field}`,scope:'portrait',path:`/portraits/${p.id}/#${field}`,
      title:inEach(l=>books[l].varieties[i].name),content:inEach(l=>books[l].varieties[i][field]),evidence},p.labels);
  }
}
for(const [i,term] of books.en.definitions.entries()) {
  add({id:`glossary.${term.original.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`,scope:'term',path:`/glossary/#${term.id}`,
    title:inEach(l=>books[l].definitions[i].term),content:inEach(l=>books[l].definitions[i].definition),
    evidence:[bookEvidence(term.chapter),...(termEvidence[term.original]??[])]});
}
for(const era of timelineEras) for(const event of era.stops) {
  const title=inEach(l=>`${typeof event.year==='string'?event.year:event.year[l]} · ${event.title[l]}`);
  const content=inEach(l=>`${event.place[l]} · ${event.observation[l]} ${event.limit[l]}`);
  const evidence=event.sources.map((s):Citation=>'chapter' in s ? s : {author:s.author,title:s.title,url:s.href,locator:s.locator.en});
  add({id:`event.${event.id}`,scope:'gallery',path:`/worlds/history/#timeline-${event.id}`,title,content,evidence},event);
}
for(const row of words) {
  const evidence:Citation[]=[{author:'Wiktionary',title:'Kurdish Swadesh lists',locator:`№ ${row.id}`,url:'https://en.wiktionary.org/w/index.php?title=Appendix:Kurdish_Swadesh_lists&oldid=83608605'}];
  const usage=listNotes[row.id];
  for(const {form} of row.readings) evidence.push(readingSource(form));
  if(usage) evidence.push(...usage.evidence);
  const specimens=[[...new Set(row.kmr)].join(', '),row.ckb.join('، '),row.latin.join(', ')].join(' · ');
  const content=inEach(l=>[
    `${sourceForms[l]}: ${specimens}`, usage?.text[l],
    ...row.readings.map(({form,ipa,origin:o})=>[
      `${dictionary[l]}: ${form}`, ...ipa,
      ...(o?[originRelations[o.relation][l],originLanguages[o.language][l],o.form,routes[form]?.[l]]:[]),
    ].filter(Boolean).join(' ')),
  ].filter(Boolean).join(' · '));
  const title=inEach(l=>wordMeaning(row,l));
  add({id:`word.${row.id}`,scope:'word',path:`/words/${row.id}/`,title,content,evidence},row);
  const note=comparisons[row.id];
  if(note) add({id:`word.${row.id}.comparison`,scope:'word',path:`/words/${row.id}/#comparison`,title,content:note.text,evidence:note.evidence});
}
for(const track of recordings) {
  if(!track.cues.length||!track.credit||!track.license||!track.licenseUrl||!track.source||!track.audio||
    track.cues.some((cue,i)=>cue.start<(track.cues[i-1]?.end??0)||cue.end<=cue.start)) throw Error(`Check recording ${track.id}`);
  add({id:`audio.${track.id}`,scope:'recording',path:`/listen/?clip=${track.id}`,title:track.title,
    content:inEach(l=>`${track.transcript} · ${track.description[l]} · ${track.cues.map(c=>c.text[l]).join(' ')}`),
    evidence:[{author:'Lingua Libre · MTEB',title:'kur.parquet',locator:`${track.id} · ${track.license}`,url:recordingArchive},
      {author:track.credit,title:track.transcript,locator:'Wikimedia Commons',url:track.source}]},
    // Keep the content-hashed filename in the approval, not the host's mount point.
    { ...track, audio: track.audio.replace(import.meta.env.BASE_URL, '/') });
}
// Component-level review includes the examples, controls and localized interaction states.
const surfaces=import.meta.glob<string>(['../components/{Water,Print,Voice,Grammar,Sentence,Speech,Tract,Alphabet,ScriptDesk,Atlas,Places,Timeline,Oral}.astro','./timeline.ts','../art/tract.ts','./region.json'],{eager:true,query:'?raw',import:'default'});
function version(files:string[]) {
  const hash=createHash('sha256');
  for(const name of files) {
    const source=surfaces[`../components/${name}.astro`] ?? surfaces[`./${name}.ts`] ?? surfaces[`./${name}.json`] ?? surfaces[`../art/${name}.ts`];
    if(!source) throw Error(`Missing exhibit source: ${name}`);
    hash.update(name).update('\0').update(source);
  }
  return hash.digest('hex');
}
const qewlOrigin: Citation={author:'Wîkîferheng',title:'qewl',locator:'Kurmancî · Etîmolojî',url:'https://ku.wiktionary.org/wiki/qewl#Et%C3%AEmoloj%C3%AE'};
const scriptTable: Citation={author:'Library of Congress',title:'Kurdish Romanization Table',locator:'2012 · 1–4 · 2–3, 5–6',url:'https://www.loc.gov/catdir/cpso/romanization/kurdish.pdf'};
const storySources={water:[2,3,8,12],print:[1,16,17,20],voice:[21,26,27]};
for(const story of stories) {
  const evidence=storySources[story.id].map(bookEvidence);
  if(story.id==='voice') evidence.push(qewlOrigin);
  add({id:`story.${story.id}`,scope:'story',path:`/stories/${story.id}/`,title:story.title,
    content:story.summary,evidence},version([story.id[0].toUpperCase()+story.id.slice(1)]));
}
const surfacesByWorld={language:['Grammar','Sentence'],sound:['Speech','Tract','tract'],writing:['Alphabet','ScriptDesk'],geography:['Atlas','Places','region'],history:['Timeline','timeline'],culture:['Oral']};
for(const world of worlds) {
  const evidence=world.chapters.map(bookEvidence);
  if(world.id==='writing') evidence.push(scriptTable);
  if(world.id==='culture') evidence.push(qewlOrigin);
  if(world.id==='geography') evidence.push({chapter:9,pages:[263,263]},{chapter:17,pages:[486,486]});
  add({id:`gallery.${world.id}`,scope:'gallery',path:`/worlds/${world.id}/`,title:world.title,
    content:inEach(l=>world.chapters.map(n=>books[l].entries[n-1].title).join(' · ')),evidence},version(surfacesByWorld[world.id]));
}
