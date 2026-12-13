import { tr, type ComparisonNote } from '../schema';

export const usageNotes: Partial<Record<number, ComparisonNote>> = {
  6: {
    text: tr(
      'The handbook gives Kurmanji ew as the direct plural form and wan as the oblique. The list also gives ewan on the Kurmanji side; Wîkîferheng records it as a variant of wan.',
      'Di pirtûkê de, ew forma navkî ya pirjimarê ye û wan forma tewandî ye. Lîste di beşa kurmancî de ewan jî dide; Wîkîferheng wê wek guhartoyeke wan tomar dike.',
      'کتێبەکە \u2066ew\u2069 بە شێوەی ڕاستەوخۆی جێناوی کۆی کورمانجی و \u2066wan\u2069 بە شێوەی ناڕاستەوخۆ دەناسێنێت. لە خانەی کورمانجیی لیستەکەدا \u2066ewan\u2069 هاتووە؛ ویکیفەرهەنگ ئەوە بە شێوەیەکی تری \u2066wan\u2069 تۆمار دەکات.',
    ),
    evidence: [
      { chapter: 2, pages: [24, 24] },
      { author: 'Wîkîferheng', title: 'wan', locator: 'Kurmancî · Formên alternatîv', url: 'https://ku.wiktionary.org/wiki/wan#Form%C3%AAn_alternat%C3%AEv' },
    ],
  },
  15: {
    text: tr(
      'The list includes ku under “how” without showing it in a question about manner. In “Ez dizanim ku tu nayê” (“I know that you’re not coming”), ku links two clauses.',
      'Lîste ku li kêleka çawa dide, lê ji bo wê wateyê nimûneyek nade. Di «Ez dizanim ku tu nayê» de, ku du beşên hevokê bi hev ve girê dide.',
      'لیستەکە \u2066ku\u2069 لە ڕیزی «چۆن»دا دەهێنێت، بەڵام نموونەیەک بۆ ئەو مانایە نادات. لە «\u2066Ez dizanim ku tu nayê\u2069» («دەزانم کە نایەیت»)دا، \u2066ku\u2069 دوو بەشی ڕستەکە بە یەکەوە دەبەستێتەوە.',
    ),
    evidence: [
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'ku¹', url: 'https://lex.vejin.net/nk/def/demirhan/ku' },
      { author: 'Wîkîferheng', title: 'ku', locator: 'Kurmancî · Girêdek · 1', url: 'https://ku.wiktionary.org/wiki/ku#Gir%C3%AAdek' },
    ],
  },
  33: {
    text: tr(
      'The list puts qule beside kurt under “short” without showing that use. Demîrhan records qule for a horse or donkey with black-and-yellow markings.',
      'Di rêza kurt de qule jî hatiye nivîsîn, lê lîste ji bo wê wateyê nimûneyek nade. Demîrhan qule ji bo hespekî an kerekî bi lekeyên reş û zer tomar dike.',
      'لیستەکە لە ڕیزی «کورت»دا \u2066qule\u2069 دەهێنێت، بەڵام نموونەیەک بۆ ئەو مانایە نادات. دەمیرهان ئەم وشەیە بۆ ئەسپ یان کەرێک تۆمار دەکات کە پەڵەی ڕەش و زەردی هەیە.',
    ),
    evidence: [
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'qule', url: 'https://lex.vejin.net/nk/def/demirhan/qule' },
    ],
  },
  86: {
    text: tr(
      'Kurmanji hinav can mean the internal organs, while Sorani \u2067ڕیخۆڵە\u2069 refers to the intestines. Separately from the list, Wîkîferheng records Kurmanji rovî as a variant of rûvî in that narrower sense.',
      'Hinav di kurmancî de dikare endamên hundirê laş nîşan bide, lê \u2067ڕیخۆڵە\u2069 di soranî de ji bo rûviyan e. Ji bilî vê lîsteyê, Wîkîferheng rovî di wê wateya tengtir de wek guhartoyeke rûvî tomar dike.',
      'لە کورمانجیدا \u2066hinav\u2069 دەتوانێت ئاماژە بە ئەندامە ناوەکییەکانی لەش بکات، بەڵام «ڕیخۆڵە» لە سۆرانیدا مانایەکی تایبەتتری هەیە. جیا لە لیستەکە، ویکیفەرهەنگ بۆ هەمان مانای «ڕیخۆڵە»، \u2066rovî\u2069 بە شێوەیەکی تری \u2066rûvî\u2069ـی کورمانجی تۆمار دەکات.',
    ),
    evidence: [
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'hinav', url: 'https://lex.vejin.net/nk/def/demirhan/hinav' },
      { author: 'فەرهەنگی زمانی یەکگرتووی کوردی هاوچەرخ', title: 'ڕیخۆڵە \u2066řîxoľe\u2069', locator: 'ڕیخۆڵە', url: 'https://ferheng.info/alfba/15418/' },
      { author: 'Wîkîferheng', title: 'rovî', locator: 'Kurmancî · Navdêr 2', url: 'https://ku.wiktionary.org/wiki/rov%C3%AE#Navd%C3%AAr_2' },
      { author: 'Wîkîferheng', title: 'rûvî', locator: 'Kurmancî · Navdêr 2', url: 'https://ku.wiktionary.org/wiki/r%C3%BBv%C3%AE#Navd%C3%AAr_2' },
    ],
  },
  89: {
    text: tr(
      'The list pairs sîng, the chest, with Sorani \u2067مەمک\u2069, the mammary breast. Kurmanji memik also has that narrower sense but does not appear in the list.',
      'Lîste sîng, beşa laş a di navbera zik û stû de, li hember \u2067مەمک\u2069 a soranî dide; ya soranî ji bo beşa ku şîr jê tê ye. Memik di kurmancî de wê wateya tengtir jî dide, lê di lîsteyê de tune ye.',
      'لیستەکە \u2066sîng\u2069، بە مانای سنگ بە گشتی، لە بەرامبەر «مەمک»ی سۆرانی داناوە، کە ئەو بەشەی سنگە شیر لێی دێت. لە کورمانجیدا \u2066memik\u2069ـیش ئەم مانا تایبەتترە دەگەیەنێت، بەڵام لە لیستەکەدا نییە.',
    ),
    evidence: [
      { author: 'Wîkîferheng', title: 'sîng', locator: 'Kurmancî · Navdêr · 1', url: 'https://ku.wiktionary.org/wiki/s%C3%AEng#Navd%C3%AAr' },
      { author: 'Wîkîferheng', title: 'مەمک', locator: 'Soranî · Mane', url: 'https://ku.wiktionary.org/wiki/%D9%85%DB%95%D9%85%DA%A9#Mane' },
      { author: 'Wîkîferheng', title: 'memik', locator: 'Kurmancî · Navdêr · 1', url: 'https://ku.wiktionary.org/wiki/memik#Navd%C3%AAr' },
    ],
  },
  99: {
    text: tr(
      'Wîkîferheng describes bêhn kişandin as drawing air in. Wahby and Edmonds give both breathing in general and breathing out for Sorani \u2067هەناسەدان\u2069.',
      'Li gorî Wîkîferhengê, bêhn kişandin standina hewayê ye bo hundirê laş. Wahby û Edmonds ji bo \u2067هەناسەدان\u2069 a soranî hem wateya bêhn kişandin û berdanê bi giştî, hem jî wateya bêhn berdanê didin.',
      'ویکیفەرهەنگ \u2066bêhn kişandin\u2069 بە هەڵمژینی هەوا بۆ ناو لەش ڕوون دەکاتەوە. لە فەرهەنگی وەهبی و ئەدمۆندزدا «هەناسەدان» هەم بە مانای هەناسەدان بە گشتییە، هەم بە مانای دەرکردنی هەناسە.',
    ),
    evidence: [
      { author: 'Wîkîferheng', title: 'bêhn kişandin', locator: 'Kurmancî · Lêker · 1', url: 'https://ku.wiktionary.org/wiki/b%C3%AAhn_ki%C5%9Fandin#L%C3%AAker' },
      { author: 'Taufiq Wahby and C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'henase · henase ḍan', url: 'https://lex.vejin.net/ck/def/wahby-edmonds/henase' },
    ],
  },
  103: {
    text: tr(
      'Kurmanji zanîn and Sorani \u2067زانین\u2069 can mean knowing a fact. Sorani \u2067ناسین\u2069 can mean knowing someone by sight or reputation.',
      'Zanîn a kurmancî û \u2067زانین\u2069 a soranî dikarin wateya ji rastiyekê agahdar bûnê bidin. Bi \u2067ناسین\u2069 a soranî mirov dikare behsa naskirina kesekî ji rûyê wî an ji navûdengê wî bike.',
      'لە کورمانجیدا \u2066zanîn\u2069 و لە سۆرانیدا «زانین» دەتوانن مانای زانینی ڕاستییەک بگەیەنن. «ناسین» لە سۆرانیدا دەتوانێت مانای ئەوە بگەیەنێت کە کەسێک بە ڕوو یان بە ناوبانگ دەناسیت.',
    ),
    evidence: [
      { author: 'Wiktionary', title: 'zanîn', locator: 'Northern Kurdish · Verb · 1', url: 'https://en.wiktionary.org/wiki/zan%C3%AEn#Northern_Kurdish' },
      { author: 'Taufiq Wahby and C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'zanîn (zan)', url: 'https://lex.vejin.net/ck/def/wahby-edmonds/zan%C3%AEn' },
      { author: 'Taufiq Wahby and C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'nasîn (nas)', url: 'https://lex.vejin.net/ck/def/wahby-edmonds/nas%C3%AEn' },
    ],
  },
};
