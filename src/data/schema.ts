import type { Lang, Text, WorldId } from './site';
import type { Guide } from './handbook';

export const tr = (en:string, kmr:string, ckb:string):Text => ({en,kmr,ckb});
export type Translation<T> = Record<Exclude<Lang,'en'>, T>;
export type GuideText = Pick<Guide,'question'|'answer'|'example'|'limit'|'connection'> & { title:string };
export type GuideTranslations = Record<number,Translation<GuideText>>;
export type PortraitText = Record<'name'|'region'|'voices'|'difference'|'evidence'|'caution',string>;
export type PortraitTranslations = Record<number,Translation<PortraitText>>;
export type GlossaryTranslations = Record<string,Translation<{term:string;definition:string}>>;

// Keep bibliographic labels in the original script. A page range is printed pagination.
export type Citation = {chapter:number; pages:[number,number]} |
  {author:string; title:string; locator:string; url:string};
export type ClaimKind = 'observation'|'reconstruction'|'interpretation'|'usage'|'origin'|'limit';
export interface Claim {
  id:string;
  kind:ClaimKind;
  text:Text;
  evidence:Citation[];
}
export type Subject = 'word'|'person'|'place'|'work'|'concept'|'community';
export interface Dossier {
  id:string;
  kind:Subject;
  world:WorldId;
  title:Text;
  intro:Text;
  aliases:string[];
  chapters:number[];
  claims:Claim[];
  related:string[];
  pronunciation?:string;
  example?:{form:string; lang:string; gloss:Text; source:Citation};
}
export interface WordRow {
  id:number;
  gloss:string;
  kmr:string[];
  ckb:string[];
  latin:string[];
  readings:{form:string; ipa:string[]; origin?:{language:string; form:string; relation:'inherited'|'borrowed'|'derived'|'likely'}}[];
}
// Independent evidence is not merged into a community dictionary's readings.
export interface ComparisonNote {
  text:Text;
  evidence:Citation[];
}
export interface Recording {
  id:string;
  lang:Lang|'ku';
  transcript:string;
  title:Text;
  credit:string;
  source:string;
  license:string;
  licenseUrl:string;
  audio:string;
  description:Text;
  cues:{start:number; end:number; text:Text}[];
}
export interface Revision {
  id:string;
  date:string;
  path:string;
  scope:string;
  digest:string;
}
export const revisionDate = '2026-12-13';
export const reviewScopes = ['evidence','rights','accessibility','en','kmr','ckb'] as const;
