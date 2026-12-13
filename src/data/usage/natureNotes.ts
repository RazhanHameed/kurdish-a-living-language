import { tr, type ComparisonNote } from '../schema';

export const natureNotes: Partial<Record<number, ComparisonNote>> = {
  148: {
    text: tr(
      'Here heyv and \u2067مانگ\u2069 mean the moon in the sky, though both can also mean a month. The Appendix also prints mah, which Wîkîferheng lists as a variant of meh in the calendar sense.',
      'Li vir heyv û \u2067مانگ\u2069 heyva li ezmên in, lê her du peyv dikarin wateya mehekê jî bidin. Di pêvekê de mah jî heye; Wîkîferheng wê wek guhartoyeke meh bi wateya yek ji diwanzdeh beşên salê dide.',
      'لێرەدا مەبەست لە \u2066heyv\u2069 و «مانگ»، مانگی ئاسمانە، هەرچەندە هەردوو وشەکە بە مانای مانگێکی ساڵیش دێن. لە پاشکۆکەدا \u2066mah\u2069ـیش هاتووە؛ ویکیفەرهەنگ ئەوە وەک شێوەیەکی دیکەی \u2066meh\u2069 بە مانای مانگی ساڵ تۆمار دەکات.',
    ),
    evidence: [
      { author: 'Wiktionary', title: 'heyv', locator: '§ 2.2', url: 'https://en.wiktionary.org/wiki/heyv#Northern_Kurdish' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'مانگ · ١–٢', url: 'https://lex.vejin.net/ck/def/henbaneborine/%D9%85%D8%A7%D9%86%DA%AF' },
      { author: 'Wîkîferheng', title: 'meh', locator: '§ 1.2.3', url: 'https://ku.wiktionary.org/wiki/meh#Form%C3%AAn_alternat%C3%AEv' },
    ],
  },
  151: {
    text: tr(
      'Baran and \u2067باران\u2069 name the rain itself. Chyet records the other Kurmanji form, şilî, for rain in some places and also for wetness or precipitation more broadly.',
      'Baran û \u2067باران\u2069 navên baranê ne. Chyet şilî di hin devokan de bi wateya baranê qeyd dike; wateyên şilbûnê û barînê bi giştî jî dide.',
      'هەردوو شێوەی \u2066baran\u2069 و «باران» ناوی بارانن. چەیەت شێوە کورمانجییەکەی دیکە، \u2066şilî\u2069، لە هەندێک ناوچە بە مانای باران تۆمار دەکات و مانای تەڕی یان بارین بە گشتییش بۆی دەهێنێت.',
    ),
    evidence: [
      {
        author: 'Michael L. Chyet',
        title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî',
        locator: 'şilî · 1–3',
        url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt',
      },
    ],
  },
  153: {
    text: tr(
      'Chyet records Kurmanji gol for a lake and the Appendix’s gom for a small lake or pond, separate from gom for an animal pen. Wahby and Edmonds record Sorani \u2067گۆم\u2069 for a lake.',
      'Chyet gol bi wateya deryaçeyê û gom a pêvekê bi wateya deryaçeyeke biçûk an golekê qeyd dike; gom bi wateya axurê madeyeke cuda ye. Wahby û Edmonds \u2067گۆم\u2069 a soranî bi wateya golê qeyd dikin.',
      'چەیەت \u2066gol\u2069ـی کورمانجی بە مانای دەریاچە، و \u2066gom\u2069ـی پاشکۆکە بە مانای دەریاچەی بچووک یان گۆماو تۆمار دەکات؛ \u2066gom\u2069 بە مانای حەوشەی ئاژەڵ سەروشەیەکی جیاوازە. وەهبی و ئێدمۆندز «گۆم»ی سۆرانی بە مانای دەریاچە تۆمار دەکەن.',
    ),
    evidence: [
      {
        author: 'Michael L. Chyet',
        title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî',
        locator: '218 · gol (1), gom I–II',
        url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt',
      },
      { author: 'Taufiq Wahby and C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'gom', url: 'https://lex.vejin.net/en/def/wahby-edmonds/gom' },
    ],
  },
  157: {
    text: tr(
      'The Appendix gives \u2067خۆڵ\u2069 on the Central side, a word that can also mean soil. For sand, the handbook records xoł in its Sanandaj sample and lim in its Erbil sample.',
      'Pêvek ji bo soranî \u2067خۆڵ\u2069 dide; ev peyv bi wateya axê jî tê. Pirtûk ji bo qûmê xoł di nimûneya Sinê de û lim di nimûneya Hewlêrê de qeyd dike.',
      'پاشکۆکە لە بەشی سۆرانیدا «خۆڵ» دەهێنێت کە بە مانای خاکیش دێت. کتێبەکە بۆ لم، \u2066xoł\u2069 لە نموونەی سنەدا و \u2066lim\u2069 لە نموونەی هەولێردا تۆمار دەکات.',
    ),
    evidence: [
      { chapter: 3, pages: [78, 78] },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'خۆڵ · ١', url: 'https://lex.vejin.net/ck/def/henbaneborine/%D8%AE%DB%86%DA%B5' },
    ],
  },
  158: {
    text: tr(
      'Beside Kurmanji toz, the Appendix lists xol for dust. Wîkîferheng records Kurmanji xol as “period” and gives the dust sense under Sorani \u2067خۆڵ\u2069.',
      'Di pêvekê de li kêleka toz a kurmancî xol jî hatiye nivîsîn. Wîkîferheng xol a kurmancî bi wateya heyamê qeyd dike û wateya tozê di madeya \u2067خۆڵ\u2069 a soranî de dide.',
      'لە پاشکۆکەدا، لە تەنیشت \u2066toz\u2069ـی کورمانجی، \u2066xol\u2069ـیش بۆ تۆز هاتووە. ویکیفەرهەنگ \u2066xol\u2069ـی کورمانجی بە مانای «ماوە» تۆمار دەکات و مانای تۆز لە ژێر «خۆڵ»ی سۆرانی دەهێنێت.',
    ),
    evidence: [
      { author: 'Wîkîferheng', title: 'xol', locator: '§ 1.2, 2.1–2.2', url: 'https://ku.wiktionary.org/wiki/xol' },
    ],
  },
  166: {
    text: tr(
      'This sense is smoke from fire, not steam. The Appendix prints dukel; Wîkîferheng lists dûkel as a variant of the Kurmanji smoke noun dûkêl, and the handbook records dûkeł in Sanandaj.',
      'Li vir mebest dûyê agir e, ne bixara avê. Di pêvekê de dukel hatiye nivîsîn; Wîkîferheng dûkel wek guhartoyeke dûkêl a kurmancî dide û pirtûk dûkeł li Sinê qeyd dike.',
      'لێرەدا مەبەست دووکەڵی ئاگرە، نەک هەڵمی ئاو. لە پاشکۆکەدا \u2066dukel\u2069 هاتووە؛ ویکیفەرهەنگ \u2066dûkel\u2069 وەک شێوەیەکی دیکەی \u2066dûkêl\u2069ـی کورمانجی دەهێنێت و کتێبەکە \u2066dûkeł\u2069 لە سنە تۆمار دەکات.',
    ),
    evidence: [
      { author: 'Wîkîferheng', title: 'dûkêl', locator: '§ 1.2, 1.2.3', url: 'https://ku.wiktionary.org/wiki/d%C3%BBk%C3%AAl#Kurmanc%C3%AE' },
      { chapter: 3, pages: [78, 78] },
    ],
  },
  169: {
    text: tr(
      'Here the thing itself burns, as in Kurmanji şewitîn and Sorani \u2067سووتان\u2069. The Appendix gives suta and sot; sot is the past stem of sotin, not the infinitive.',
      'Li vir tişt bi xwe dişewite, wek di şewitîn a kurmancî û \u2067سووتان\u2069 a soranî de. Pêvek suta û sot dide; sot rehê dema borî yê sotin e, ne rader e.',
      'لێرەدا شتەکە خۆی دەسووتێت، وەک لە \u2066şewitîn\u2069ـی کورمانجی و «سووتان»ی سۆرانیدا. پاشکۆکە \u2066suta\u2069 و \u2066sot\u2069 دەهێنێت؛ \u2066sot\u2069 ڕەگی ڕابردووی \u2066sotin\u2069ـە، نەک کارناو.',
    ),
    evidence: [
      { chapter: 2, pages: [41, 41] },
      { chapter: 3, pages: [78, 78] },
      { author: 'Wîkîferheng', title: 'sotin', locator: '§ 1.2.1', url: 'https://ku.wiktionary.org/wiki/sotin#Tewandin' },
    ],
  },
  173: {
    text: tr(
      'For the green of grass, the handbook records k’esk in its Kurmanji samples and ṣewz in Sanandaj. The Appendix also prints heşîn; Wîkîferheng points from that form to şîn, which can describe both blue skies and green leaves.',
      'Pirtûk ji bo rengê giyayê kesk k’esk di nimûneyên kurmancî de û ṣewz di nimûneya Sinê de qeyd dike. Di pêvekê de heşîn jî heye; Wîkîferheng ji vê formê mirov dişîne madeya şîn, ku hem ji bo rengê ezmên û hem ji bo rengê pelên kesk tê gotin.',
      'کتێبەکە بۆ سەوزیی گیا، \u2066k’esk\u2069 لە نموونەکانی کورمانجیدا و \u2066ṣewz\u2069 لە نموونەی سنەدا تۆمار دەکات. لە پاشکۆکەدا \u2066heşîn\u2069ـیش هاتووە؛ ویکیفەرهەنگ لەو شێوەیەوە ئاماژە بە \u2066şîn\u2069 دەکات، کە هەم بۆ شینیی ئاسمان و هەم بۆ سەوزیی گەڵا دێت.',
    ),
    evidence: [
      { chapter: 2, pages: [42, 42] },
      { chapter: 3, pages: [78, 78] },
      { author: 'Wîkîferheng', title: 'heşîn', locator: '§ 1.1', url: 'https://ku.wiktionary.org/wiki/he%C5%9F%C3%AEn#Kurmanc%C3%AE' },
      { author: 'Wîkîferheng', title: 'şîn', locator: '§ 1.2', url: 'https://ku.wiktionary.org/wiki/%C5%9F%C3%AEn#Rengd%C3%AAr_1' },
    ],
  },
  184: {
    text: tr(
      'Kevn and \u2067کۆن\u2069 mean “old” as opposed to “new”, as with a book. The Appendix’s \u2067پیر\u2069 describes age, as when speaking of an elderly person.',
      'Kevn û \u2067کۆن\u2069 berevajiyê nû ne, wek dema mirov behsa pirtûkeke kevn dike. \u2067پیر\u2069 a ku di pêvekê de heye ji bo temenê tê gotin, wek dema mirov behsa kesekî pîr dike.',
      'مەبەست لە \u2066kevn\u2069 و «کۆن» شتێکە کە نوێ نییە، وەک کتێبێکی کۆن. «پیر» کە لە پاشکۆکەدا هاتووە، باسی تەمەن دەکات، وەک کاتێک باس لە کەسێکی بەساڵاچوو دەکرێت.',
    ),
    evidence: [
      { author: 'Wiktionary', title: 'کۆن', locator: '§ 1.3', url: 'https://en.wiktionary.org/wiki/%DA%A9%DB%86%D9%86#Central_Kurdish' },
      { author: 'Taufiq Wahby and C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'pîr [2]', url: 'https://lex.vejin.net/en/def/wahby-edmonds/p%C3%AEr' },
    ],
  },
};
