import type { Citation } from './schema';

// A chapter's worked example need not be the source of its interpretation or caveat.
type Section = 'answer' | 'example' | 'limit';
type Locator = Extract<Citation, {chapter:number}> & { sections: Section[] };
export const furtherEvidence: Partial<Record<number,Locator[]>> = {
  2: [{sections:['answer'], chapter:2, pages:[17,17]}],
  3: [{sections:['answer'], chapter:17, pages:[485,485]}],
  9: [
    {sections:['answer'], chapter:9, pages:[261,261]},
    {sections:['limit'], chapter:9, pages:[272,272]},
  ],
  10: [
    {sections:['answer','limit'], chapter:10, pages:[280,280]},
    {sections:['limit'], chapter:10, pages:[296,296]},
  ],
  11: [
    {sections:['answer','limit'], chapter:11, pages:[300,301]},
    {sections:['answer'], chapter:11, pages:[306,306]},
  ],
  12: [{sections:['answer','limit'], chapter:12, pages:[326,327]}],
  14: [{sections:['answer'], chapter:14, pages:[381,381]}],
  15: [
    {sections:['answer'], chapter:15, pages:[403,404]},
    {sections:['answer','limit'], chapter:15, pages:[415,416]},
  ],
  16: [{sections:['answer'], chapter:16, pages:[470,473]}],
  18: [{sections:['answer','limit'], chapter:18, pages:[495,496]}],
  25: [
    {sections:['answer'], chapter:25, pages:[633,634]},
    {sections:['example'], chapter:17, pages:[486,486]},
    {sections:['limit'], chapter:25, pages:[635,636]},
  ],
};

export const termEvidence: Partial<Record<string,Citation[]>> = {
  Prosody: [{chapter:8, pages:[253,255]}],
};
