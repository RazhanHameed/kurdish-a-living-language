import { tr, type ComparisonNote } from '../schema';

export const propertiesNotes: Partial<Record<number, ComparisonNote>> = {
  190: {
    text: tr(
      'The list prints xirr in the Northern column. For a round shape, the handbook records girover in Bismil and transcribes the Erbil form as xiṛ.',
      'Lîste di stûna bakurî de xirr dide. Ji bo şêweyê girover, pirtûk li Bismilê girover qeyd dike û forma Hewlêrê bi xiṛ dinivîse.',
      'لە ستوونی کوردیی باکووری لیستەکەدا \u2066xirr\u2069 نووسراوە. کتێبەکە بۆ شێوەی بازنەیی، لە بسمیل \u2066girover\u2069 تۆمار دەکات و شێوەی هەولێر بە \u2066xiṛ\u2069 دەنووسێتەوە.',
    ),
    evidence: [{ chapter: 2, pages: [42, 42] }, { chapter: 3, pages: [78, 78] }],
  },
  192: {
    text: tr(
      'Chyet records Kurmanji kuh for a knife that has lost its edge. The list prints Northern kul; in Chyet, kul can describe sore eyes.',
      'Chyet ji bo kêra ku êdî nabire kuh qeyd dike. Di stûna bakurî ya lîsteyê de kul hatiye nivîsîn; Chyet kul di behsa çavên ku diêşin de jî dide.',
      'چەیەت \u2066kuh\u2069 بۆ چەقۆیەک تۆمار دەکات کە تیژییەکەی لەدەست داوە. لیستەکە \u2066kul\u2069 لە ستوونی کوردیی باکووردا دەهێنێت؛ لە فەرهەنگی چەیەتدا ئەم وشەیە بۆ چاوێکیش دێت کە ئێش دەکات.',
    ),
    evidence: [{
      author: 'Michael L. Chyet',
      title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî',
      locator: '334 · kuh, kul I',
      url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt',
    }],
  },
  193: {
    text: tr(
      'A smooth surface need not be soft. The list prints Northern lus; the Kurmanji adjective hilû is recorded for smoothness.',
      'Rûyekî hilû dibe ku ne nerm be. Lîste di stûna bakurî de lus dide; hilû wek rengdêrekî kurmancî ji bo rûyên hilû hatiye qeydkirin.',
      'ڕوویەکی لووس زبر نییە، بەڵام مەرج نییە نەرم بێت. لە ستوونی کوردیی باکووری لیستەکەدا \u2066lus\u2069 نووسراوە؛ ئاوەڵناوی کورمانجیی \u2066hilû\u2069 بە واتای لووسیی ڕووی شتێک تۆمار کراوە.',
    ),
    evidence: [{ author: 'Wiktionary', title: 'hilû', locator: '§ 1.1.3', url: 'https://en.wiktionary.org/wiki/hil%C3%BB#Adjective' }],
  },
  194: {
    text: tr(
      'The list prints şil terr together in the Northern column. Chyet records şil and ter separately, both with a sense related to wetness.',
      'Lîste di stûna bakurî de şil terr bi hev re dinivîse. Chyet şil û ter cuda qeyd dike; her du peyv bi wateya şilbûnê jî tên bikaranîn.',
      'لە ستوونی کوردیی باکووری لیستەکەدا \u2066şil terr\u2069 پێکەوە نووسراون. چەیەت \u2066şil\u2069 و \u2066ter\u2069 جیاجیا تۆمار دەکات و هەردووکیان واتایەکی پەیوەندیدار بە تەڕییەوە هەیە.',
    ),
    evidence: [{
      author: 'Michael L. Chyet',
      title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî',
      locator: '583 · şil I; 606 · ter',
      url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt',
    }],
  },
  196: {
    text: tr(
      'Think of a correct answer, not the right-hand side. The list prints Northern drust; Chyet records Kurmanji dirust in the sense of being correct.',
      'Mebest rastiya bersivekê ye, ne aliyê rastê. Lîste di stûna bakurî de drust dide; Chyet dirust bi wateya rastbûnê qeyd dike.',
      'مەبەست ڕاستیی وەڵامێکە، نەک لای ڕاست. لە ستوونی کوردیی باکووری لیستەکەدا \u2066drust\u2069 نووسراوە؛ چەیەت \u2066dirust\u2069ـی کورمانجی بە واتای «هەڵە نەبوون» تۆمار دەکات.',
    ),
    evidence: [{
      author: 'Michael L. Chyet',
      title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî',
      locator: '157 · dirust',
      url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt',
    }],
  },
  197: {
    text: tr(
      'The list prints Northern nizîk, a spelling the handbook uses in the Sorani expression (lê-)nizîk-bûnewe “to draw near”. Wîkîferheng records Kurmanji nêzîk for being close by.',
      'Lîste di stûna bakurî de nizîk dide; pirtûk vê nivîsînê di biwêja soranî (lê-)nizîk-bûnewe de, bi wateya «nêzîk bûn», bi kar tîne. Di Wîkîferhengê de nêzîk bi wateya «ne dûr» hatiye qeydkirin.',
      'لە ستوونی کوردیی باکووری لیستەکەدا \u2066nizîk\u2069 نووسراوە؛ کتێبەکە هەمان نووسینەوە لە دەربڕینی سۆرانیی \u2066(lê-)nizîk-bûnewe\u2069 بە واتای «نزیک بوونەوە» بەکار دەهێنێت. ویکیفەرهەنگ \u2066nêzîk\u2069ـی کورمانجی بە واتای «دوور نەبوون» تۆمار دەکات.',
    ),
    evidence: [
      { chapter: 10, pages: [288, 288] },
      { author: 'Wîkîferheng', title: 'nêzîk', locator: 'Kurmancî · Rengdêr', url: 'https://ku.wiktionary.org/wiki/n%C3%AAz%C3%AEk#Rengd%C3%AAr' },
    ],
  },
  198: {
    text: tr(
      'The Northern column prints dur twice, with the same spelling both times. The Kurmanji dictionary headword for this sense has û: dûr.',
      'Di stûna bakurî de dur du caran bi heman awayî hatiye nivîsîn. Di ferhengê de serpeyv ji bo vê wateyê bi û ye: dûr.',
      'لە ستوونی کوردیی باکووردا \u2066dur\u2069 دوو جار بە هەمان شێوە نووسراوە. لە فەرهەنگەکەدا سەرواژەی کورمانجی بۆ ئەم واتایە بە \u2066û\u2069 نووسراوە: \u2066dûr\u2069.',
    ),
    evidence: [{ author: 'Wiktionary', title: 'dûr', locator: '§ 2.3', url: 'https://en.wiktionary.org/wiki/d%C3%BBr#Northern_Kurdish' }],
  },
  199: {
    text: tr(
      'Here the sense is the side opposite left, not whether an answer is correct. The list prints “and” beside rast, the Kurmanji adjective attested for that side.',
      'Li vir mebest aliyê li hemberî çepê ye, ne rastiya bersivekê. Lîste «and» li kêleka rast dide; rast bi wateya aliyê rastê hatiye qeydkirin.',
      'مەبەست ئەو لایەیە کە بەرامبەر چەپە، نەک ڕاستیی وەڵامێک. لیستەکە \u2066and\u2069 لە تەنیشت \u2066rast\u2069 دەهێنێت؛ \u2066rast\u2069ـی کورمانجی بە واتای لای ڕاست تۆمار کراوە.',
    ),
    evidence: [{ author: 'Wiktionary', title: 'rast', locator: 'Northern Kurdish · Adjective · 3', url: 'https://en.wiktionary.org/wiki/rast#Northern_Kurdish' }],
  },
  201: {
    text: tr(
      'For location, compare Kurmanji li with Sorani \u2067لە\u2069, which can also say where something comes from. The list prints le and ji in the Northern column; the handbook gives Kurmanji ji for “from” or “of”.',
      'Ji bo nîşandana cihê, li ya kurmancî bi \u2067لە\u2069 ya soranî bide ber hev; ya soranî dikare nîşan bide ku tiştek ji ku derê tê. Lîste le û ji di stûna bakurî de dide; pirtûk ji di nimûneyên kurmancî de ji bo nîşandana çavkaniyê dide.',
      'بۆ نیشاندانی شوێن، \u2066li\u2069ـی کورمانجی بە «لە»ی سۆرانی بەراورد بکە؛ «لە» هەروەها دەتوانێت نیشان بدات شتێک لە کوێوە دێت. لیستەکە لە ستوونی کوردیی باکووردا \u2066le\u2069 و \u2066ji\u2069 دەهێنێت؛ کتێبەکە \u2066ji\u2069ـی کورمانجی بۆ نیشاندانی سەرچاوەش دەهێنێت.',
    ),
    evidence: [{ chapter: 2, pages: [37, 37] }, { chapter: 3, pages: [72, 72] }],
  },
  203: {
    text: tr(
      'For company, compare the handbook’s Kurmanji digel and Sorani \u2067لەگەڵ\u2069; Sorani \u2067بە\u2069 can introduce a tool instead. The list also prints legel and wêrrai on the Northern side.',
      'Ji bo bi hev re bûnê, digel a kurmancî û \u2067لەگەڵ\u2069 a soranî ya di pirtûkê de bide ber hev; \u2067بە\u2069 ya soranî dikare amûra ku tê bikaranîn nîşan bide. Lîste di stûna bakurî de legel û wêrrai jî dide.',
      'کتێبەکە بۆ بوون لەگەڵ یەکتر، \u2066digel\u2069ـی کورمانجی و «لەگەڵ»ی سۆرانی دەهێنێت؛ «بە»ی سۆرانی دەتوانێت ئامرازی بەکارهاتوو نیشان بدات. لیستەکە لە ستوونی کوردیی باکووردا \u2066legel\u2069 و \u2066wêrrai\u2069ـیش دەهێنێت.',
    ),
    evidence: [{ chapter: 2, pages: [37, 37] }, { chapter: 10, pages: [292, 292] }],
  },
  204: {
    text: tr(
      'In the handbook’s dê û bav “mother and father”, û joins the two nouns. The list prints u and we; the handbook’s pronoun table gives we as a form of plural “you”.',
      'Di dê û bav a pirtûkê de, û her du navdêran bi hev ve girê dide. Lîste u û we dide; di tabloya cînavên pirtûkê de we formeke cînava pirjimar hûn e.',
      'لە دەربڕینی \u2066dê û bav\u2069 بە واتای «دایک و باوک» لە کتێبەکەدا، \u2066û\u2069 دوو ناوەکە بە یەکەوە دەبەستێت. لیستەکە \u2066u\u2069 و \u2066we\u2069 دەهێنێت؛ لە خشتەی جێناوەکانی کتێبەکەدا \u2066we\u2069 شێوەیەکە لە جێناوی کۆی «ئێوە».',
    ),
    evidence: [{ chapter: 2, pages: [43, 43] }, { chapter: 2, pages: [24, 24] }],
  },
  207: {
    text: tr(
      'The Northern column lists nav and nam. The handbook records nav in both Bismil and Duhok, and naw in both Erbil and Sanandaj.',
      'Lîste di stûna bakurî de nav û nam dide. Pirtûk hem li Bismilê hem li Dihokê nav, hem li Hewlêrê hem li Sineyê naw qeyd dike.',
      'لە ستوونی کوردیی باکووری لیستەکەدا \u2066nav\u2069 و \u2066nam\u2069 نووسراون. کتێبەکە لە هەردوو نموونەی بسمیل و دهۆکدا \u2066nav\u2069 و لە هەردوو نموونەی هەولێر و سنەدا \u2066naw\u2069 تۆمار دەکات.',
    ),
    evidence: [{ chapter: 2, pages: [42, 42] }, { chapter: 3, pages: [78, 78] }],
  },
};
