import { tr } from './schema';
export const sections = {
  encyclopedia:{path:'/encyclopedia/', name:tr('Encyclopedia','Ansîklopedî','ئینسایکڵۆپیدیا')},
  words:{path:'/words/', name:tr('Word observatory','Çavdêriya peyvan','چاودێرگەی وشەکان')},
  listen:{path:'/listen/', name:tr('Listening room','Odeya guhdarkirinê','ژووری گوێگرتن')},
  guides:{path:'/library/', name:tr('Chapter guides','Rêberên beşan','ڕێبەری بەشەکان')},
  glossary:{path:'/glossary/', name:tr('Glossary','Ferhengok','فەرهەنگۆک')},
  review:{path:'/review/', name:tr('Review & sources','Nirxandin û çavkanî','پێداچوونەوە و سەرچاوەکان')},
};
export const subjects = {
  word:tr('Word histories','Dîroka peyvan','مێژووی وشەکان'),
  work:tr('Works','Berhem','بەرهەمەکان'),
  person:tr('People','Kes','کەسایەتییەکان'),
  place:tr('Places','Cih','شوێنەکان'),
  community:tr('Communities','Civak','کۆمەڵگەکان'),
  concept:tr('Ideas','Têgeh','چەمکەکان'),
};
export const claimLabels = {
  origin:tr('Origin','Kok','ڕەچەڵەک'), usage:tr('In use','Bikaranîn','بەکارهێنان'),
  observation:tr('Evidence','Belge','بەڵگە'), reconstruction:tr('Reconstruction','Ji nû ve avakirin','بنیاتنانەوە'),
  interpretation:tr('Interpretation','Şîrove','لێکدانەوە'), limit:tr('Limits','Sînor','سنوورەکان'),
};
export const further = tr('Read further','Zêdetir bixwîne','زیاتر بخوێنەوە');
export const references = tr('Sources','Çavkanî','سەرچاوەکان');
