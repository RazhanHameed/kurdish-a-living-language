export const locales = ['en', 'kmr', 'ckb'] as const;
export type Lang = typeof locales[number];
export type Text = Record<Lang, string>;
export const languages: Text = { en: 'English', kmr: 'Kurmancî', ckb: 'سۆرانی' };
export const dir = (lang: Lang) => lang === 'ckb' ? 'rtl' : 'ltr';
export const url = (lang: Lang, path = '/') => `${import.meta.env.BASE_URL}${lang}${path}`;
export const localePaths = () => locales.map(lang => ({ params: { lang }, props: { lang } }));
export const doi = 'https://doi.org/10.1093/oxfordhb/9780197788936.001.0001';
export const publisher = 'https://global.oup.com/academic/product/the-oxford-handbook-of-kurdish-linguistics-9780197788936?cc=us&lang=en';
export const book = 'The Oxford Handbook of Kurdish Linguistics';
export const editors = 'Jaffer Sheyholislami, Geoffrey Haig, Haidar Khezri, Salih Akin & Ergin Öpengin';

export const ui = {
  en: {
    name: 'Kurdish', title: 'A Living Language', skip: 'Skip to content', menu: 'Menu',
    home: 'Home', stories: 'Stories', worlds: 'Worlds', library: 'Library', about: 'About',
    language: 'Language', search: 'Search',
    intro: 'Explore the words, voices and stories that carry Kurdish identity across borders and generations.',
    begin: 'Begin the journey', back: 'Back to top', next: 'Next story',
    note: 'An independent exploration of Kurdish linguistics, grounded in',
    status: 'Research preview · Review status',
  },
  kmr: {
    name: 'Kurdî', title: 'Zimanekî Zindî', skip: 'Derbasî naverokê bibe', menu: 'Menu',
    home: 'Destpêk', stories: 'Çîrok', worlds: 'Cîhan', library: 'Pirtûkxane', about: 'Derbarê me de',
    language: 'Ziman', search: 'Lêgerîn',
    intro: 'Peyv, deng û çîrokên ku nasnameya kurdî ji sînoran derbas dikin û ji nifşekî digihînin nifşê din nas bike.',
    begin: 'Dest bi rêwîtiyê bike', back: 'Vegere serê rûpelê', next: 'Çîroka din',
    note: 'Lêkolîneke serbixwe ya li ser zimannasiya kurdî, li ser bingeha',
    status: 'Pêşdîtina lêkolînê · Rewşa nirxandinê',
  },
  ckb: {
    name: 'کوردی', title: 'زمانێکی زیندوو', skip: 'بڕۆ بۆ ناوەڕۆک', menu: 'پێڕست',
    home: 'سەرەتا', stories: 'چیرۆکەکان', worlds: 'جیهانەکان', library: 'کتێبخانە', about: 'دەربارە',
    language: 'زمان', search: 'گەڕان',
    intro: 'ئەو وشە و دەنگ و چیرۆکانە بناسە کە ناسنامەی کوردی لە سنوورەکان دەپەڕێنن و لە نەوەیەکەوە دەیگەیەنن بە نەوەیەکی دیکە.',
    begin: 'گەشتەکە دەست پێ بکە', back: 'بگەڕێوە سەرەوە', next: 'چیرۆکی دواتر',
    note: 'گەشتێکی سەربەخۆ بەناو زمانەوانیی کوردیدا، بە پشتبەستن بە',
    status: 'وەشانی سەرەتایی بۆ توێژینەوە · دۆخی پێداچوونەوە',
  },
};

export const stories = [
  { id: 'water', title: { en: 'Water, night, name', kmr: 'Av, şev, nav', ckb: 'ئاو، شەو، ناو' },
    category: { en: 'Sound & language', kmr: 'Deng û ziman', ckb: 'دەنگ و زمان' },
    summary: { en: 'Follow a single sound between Duhok and Erbil.', kmr: 'Li pey dengekî di navbera Dihok û Hewlêrê de here.', ckb: 'شوێن دەنگێک لە نێوان دهۆک و هەولێر بگرە.' } },
  { id: 'print', title: { en: 'Ink and influence', kmr: 'Hibir û bandor', ckb: 'مەرەکەب و کاریگەری' },
    category: { en: 'Writing & history', kmr: 'Nivîs û dîrok', ckb: 'نووسین و مێژوو' },
    summary: { en: 'Who decides how a language is written?', kmr: 'Kî biryar dide ku zimanek çawa bê nivîsîn?', ckb: 'کێ بڕیار دەدات زمانێک چۆن بنووسرێت؟' } },
  { id: 'voice', title: { en: 'A voice remembered', kmr: 'Dengek di bîrê de', ckb: 'دەنگێک لە یاددا' },
    category: { en: 'Culture & memory', kmr: 'Çand û bîr', ckb: 'کەلتوور و یادەوەری' },
    summary: { en: 'What survives when a voice becomes text?', kmr: 'Dema deng dibe nivîs, çi jê dimîne?', ckb: 'کاتێک دەنگ دەبێتە دەق، چی دەمێنێتەوە؟' } },
] as const;
export type StoryId = typeof stories[number]['id'];

export const worlds = [
  { id: 'language', title: { en: 'The Language', kmr: 'Ziman', ckb: 'زمان' }, chapters: [1,2,3,4,5,6,7,9,10,11,13] },
  { id: 'sound', title: { en: 'The Sound', kmr: 'Deng', ckb: 'دەنگ' }, chapters: [8,12,27] },
  { id: 'writing', title: { en: 'The Written Word', kmr: 'Peyva nivîskî', ckb: 'وشەی نووسراو' }, chapters: [1,16,17,21,22,25] },
  { id: 'geography', title: { en: 'The Geography', kmr: 'Erdnîgarî', ckb: 'جوگرافیا' }, chapters: [14,15,19,23] },
  { id: 'history', title: { en: 'The History', kmr: 'Dîrok', ckb: 'مێژوو' }, chapters: [12,16,17,18,20,25] },
  { id: 'culture', title: { en: 'The Living Culture', kmr: 'Çanda zindî', ckb: 'کەلتووری زیندوو' }, chapters: [19,23,24,25,26,27] },
] as const;
export type WorldId = typeof worlds[number]['id'];
