import { chapters } from './handbook';
import { locales, worlds } from './site';
import type { Text } from './site';
import type { Citation, Dossier, WordRow } from './schema';
import raw from './words.json';
import { originRelations } from './wordLabels';

const bundles = import.meta.glob<Dossier[]>('../records/*.ts',{eager:true,import:'default'});
export const dossiers = Object.values(bundles).flat();
export const byId = new Map(dossiers.map(d=>[d.id,d]));
export const words = raw as WordRow[];
export const wordsByForm = new Map<string, WordRow[]>();
export const forChapter = new Map<number,Dossier[]>();
export const related = new Map<string,Set<Dossier>>();
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function translated(text:Text) {return locales.every(lang=>text[lang]?.trim())}
function valid(c:Citation) {
  if ('chapter' in c) {
    const ch=chapters[c.chapter-1];
    return ch && ch.start<=c.pages[0] && c.pages[0]<=c.pages[1] && c.pages[1]<=ch.end;
  }
  return c.author.trim() && c.title.trim() && c.locator.trim() && new URL(c.url).protocol==='https:';
}
if(byId.size!==dossiers.length) throw Error('Duplicate encyclopedia ID');
for(const entry of dossiers) {
  if(!slug.test(entry.id)||!translated(entry.title)||!translated(entry.intro)||!entry.claims.length||!entry.chapters.length||!worlds.some(w=>w.id===entry.world)) throw Error(`Incomplete dossier: ${entry.id}`);
  const ids=new Set<string>();
  for (const claim of entry.claims) {
    if(!slug.test(claim.id)||ids.has(claim.id)||!translated(claim.text)||!claim.evidence.length||!claim.evidence.every(valid)) throw Error(`Check claim ${entry.id}/${claim.id}`);
    ids.add(claim.id);
  }
  if(entry.example && (!translated(entry.example.gloss)||!valid(entry.example.source))) throw Error(`Check example ${entry.id}`);
  related.set(entry.id,new Set());
  for(const n of entry.chapters) {
    if(!chapters[n-1]) throw Error(`Unknown chapter: ${entry.id}/${n}`);
    if(!forChapter.has(n)) forChapter.set(n,[]);
    forChapter.get(n)!.push(entry);
  }
}
for(const entry of dossiers) for(const id of entry.related) {
  const target=byId.get(id);
  if(!target||target===entry) throw Error(`Broken connection ${entry.id} → ${id}`);
  related.get(id)!.add(entry);
  related.get(entry.id)!.add(target);
}
if(words.length!==207) throw Error('Incomplete comparison series');
for(const [i,row] of words.entries()) {
  if(row.id!==i+1||!row.gloss||!row.kmr.length||!row.ckb.length||row.ckb.length!==row.latin.length) throw Error(`Invalid comparison row ${row.id}`);
  for(const {form,ipa,origin} of row.readings) {
    if(!row.kmr.includes(form)||(!ipa.length&&!origin)||
      (origin&&(!origin.language||!origin.form||!Object.hasOwn(originRelations,origin.relation)))) {
      throw Error(`Invalid reading: ${row.id} ${form}`);
    }
  }
  for(const form of new Set([...row.kmr,...row.ckb,...row.latin])) {
    if(!wordsByForm.has(form)) wordsByForm.set(form,[]);
    wordsByForm.get(form)!.push(row);
  }
}
