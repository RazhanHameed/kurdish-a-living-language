import { collection, terms } from './collection';
import { portraits } from './portraits';
import type { Lang } from './site';
import type { GlossaryTranslations, GuideTranslations, PortraitTranslations } from './schema';

const guideFiles = import.meta.glob<GuideTranslations>('../translations/guides/*.ts',{ eager:true, import:'default' });
const guides:GuideTranslations = {};
for (const file of Object.values(guideFiles)) {
  for (const [id, translation] of Object.entries(file)) {
    if (guides[+id]) throw Error(`Duplicate translation: guide ${id}`);
    guides[+id] = translation;
  }
}
const glossary = import.meta.glob<GlossaryTranslations>('../translations/glossary.ts',{eager:true,import:'default'});
const profiles = import.meta.glob<PortraitTranslations>('../translations/portraits.ts',{eager:true,import:'default'});
const lexicon = Object.values(glossary)[0];
const profilesById = Object.values(profiles)[0];

function localized<T extends object>(record:T, translations: Record<'kmr'|'ckb',Partial<T>>,lang:Lang,ref:string) {
  if(lang==='en') return record;
  const local = translations?.[lang];
  if(!local || Object.values(local).some(v=>typeof v!=='string'||!v.trim())) throw Error(`Missing ${lang}: ${ref}`);
  return {...record,...local};
}
export function edition(lang:Lang) {
  const entries = collection.map(g=>localized(g,guides[g.id],lang,`guide ${g.id}`));
  const varieties = portraits.map(p=>localized(p,profilesById[p.id],lang,`portrait ${p.id}`));
  const definitions = terms.map((t,i)=>({ ...localized(t,lexicon[t.term],lang,t.term), original:t.term, id:`term-${i+1}` }));
  return {entries, varieties, definitions};
}
