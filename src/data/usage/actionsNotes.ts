import { tr, type ComparisonNote } from '../schema';

export const actionsNotes: Partial<Record<number, ComparisonNote>> = {
  114: {
    text: tr(
      'The entry linked from qut kirin glosses it as “shorten”; Ferhenga Destî also uses it for cutting something off. Kurmanji birîn and Sorani \u2067بڕین\u2069 both have a physical cutting sense.',
      'Di madeya ku lîste jê re girêdan dide de, qut kirin bi wateya kurt kirinê ye; Ferhenga Destî wê bi wateya jê kirinê jî dide. Birîn a kurmancî û \u2067بڕین\u2069 a soranî her du jî ji bo birîna tiştekî tên bikaranîn.',
      'ئەو ماددەیەی لیستەکە بەستەری بۆ داناوە، \u2066qut kirin\u2069 بە «کورتکردنەوە» لێک دەداتەوە؛ فەرهەنگا دەستی مانای بڕین و جیاکردنەوەشی بۆ دەهێنێت. \u2066birîn\u2069ـی کورمانجی و «بڕین»ی سۆرانی هەردووکیان بۆ بڕینی شتێک بەکار دێن.',
    ),
    evidence: [
      { author: 'Wiktionary', title: 'qut kirin', locator: '§ 1.3', url: 'https://en.wiktionary.org/wiki/qut_kirin#Northern_Kurdish' },
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'birîn [1] · qut kirin, jê kirin', url: 'https://lex.vejin.net/nk/def/demirhan/bir%C3%AEn' },
      { author: 'شێخ محەممەد خاڵ', title: 'فەرهەنگی خاڵ', locator: 'بڕین', url: 'https://lex.vejin.net/ck/def/xall/%D8%A8%DA%95%DB%8C%D9%86' },
    ],
  },
  117: {
    text: tr(
      'Merdox gives \u2067ڕنین بە نینۆک\u2069 for scratching with a fingernail. The same row also lists \u2067ڕووشان\u2069 for getting scraped and \u2067کڕانەوە\u2069, which Hazhar records for a raw throat or for something scraped with the teeth.',
      'Merdox ji bo xêzkirina bi neynûkê mînaka \u2067ڕنین بە نینۆک\u2069 dide. Di heman rêzê de \u2067ڕووشان\u2069 jî heye, ango birîndarbûna rûyê çerm, û \u2067کڕانەوە\u2069, ku Hejar ji bo şewitîna qirikê an jî rûtkirina tiştekî bi diranan qeyd dike.',
      'مەردۆخ «ڕنین بە نینۆک» وەک نموونەی خراشاندن بە نینۆک دەهێنێت. لە هەمان ڕیزدا «ڕووشان» هەیە بە مانای برینداربوونی سەرپێست، هەروەها «کڕانەوە» کە هەژار بۆ سۆتانی قوڕگ یان ڕووتبوونەوەی شتێک بە ددان تۆماری کردووە.',
    ),
    evidence: [
      { author: 'ئایەتوڵڵا مەردۆخ', title: 'فەرهەنگی مەردۆخ', locator: 'ڕنین [1] · ڕنین بە نینۆک', url: 'https://lex.vejin.net/ck/def/merdox/%DA%95%D9%86%DB%8C%D9%86' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'ڕووشان', url: 'https://lex.vejin.net/ck/def/henbaneborine/%DA%95%D9%88%D9%88%D8%B4%D8%A7%D9%86' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'کڕانەوە · 1–2', url: 'https://lex.vejin.net/ck/def/henbaneborine/%DA%A9%DA%95%D8%A7%D9%86%DB%95%D9%88%DB%95' },
    ],
  },
  121: {
    text: tr(
      'The list prints pîase; Ferhenga Destî records piyase as “a stroll,” while meşîn is a verb for walking. Sorani \u2067ڕۆیشتن\u2069 can mean simply “to go,” without saying how.',
      'Di lîsteyê de pîase hatiye nivîsîn; di Ferhenga Destî de piyase navê gereke hêdî li ser piyan e, lê meşîn lêker e. Di soranî de \u2067ڕۆیشتن\u2069 dikare tenê çûnê bide zanîn, bê ku diyar bike mirov çawa diçe.',
      'لە لیستەکەدا \u2066pîase\u2069 نووسراوە؛ فەرهەنگا دەستی \u2066piyase\u2069 بە مانای «پیاسەیەک» تۆمار دەکات، بەڵام \u2066meşîn\u2069 کردارە بۆ بە پێ ڕۆیشتن. لە سۆرانیدا «ڕۆیشتن» دەکرێت تەنیا مانای «چوون» بدات، بێ ئەوەی شێوازی چوونەکە دیاری بکات.',
    ),
    evidence: [
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'piyase', url: 'https://lex.vejin.net/nk/def/demirhan/piyase' },
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'bi rê ve çûn · meşîn', url: 'https://lex.vejin.net/nk/def/demirhan/bi%20r%C3%AA%20ve%20%C3%A7%C3%BBn' },
      { author: 'شێخ محەممەد خاڵ', title: 'فەرهەنگی خاڵ', locator: 'ڕۆیشتن', url: 'https://lex.vejin.net/ck/def/xall/%DA%95%DB%86%DB%8C%D8%B4%D8%AA%D9%86' },
    ],
  },
  125: {
    text: tr(
      'In Zaxoyî’s example zaro hesta ser piyan, the child gets up. Being on one’s feet is the posture itself, a sense recorded for Sorani \u2067وەستان\u2069; the list gives westyîa without a usage example.',
      'Di mînaka Zaxoyî de, zaro hesta ser piyan, zarok radibe. Li ser piyan bûn rewş e, ne tevgera rabûnê; ev wate ji bo \u2067وەستان\u2069 a soranî hatiye tomarkirin, lê lîste westyîa bê mînak dide.',
      'لە نموونەی زاخۆییدا، «\u2066zaro hesta ser piyan\u2069»، منداڵەکە هەڵدەستێت. لەسەر پێ بوون خودی دۆخەکەیە و یەکێکە لە ماناکانی «وەستان» لە سۆرانیدا؛ لیستەکە \u2066westyîa\u2069 بێ نموونەی بەکارهێنان دەهێنێت.',
    ),
    evidence: [
      { author: 'Îbrahîm Remezan Zaxoyî', title: 'Ferheng ê Pîşk ên Kurdî', locator: 'hestan · jêder 1 · zaro hesta ser piyan', url: 'https://lex.vejin.net/nk/def/pishken-kurdi/hestan' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'وەستان · 2', url: 'https://lex.vejin.net/ck/def/henbaneborine/%D9%88%DB%95%D8%B3%D8%AA%D8%A7%D9%86' },
    ],
  },
  126: {
    text: tr(
      'The sense here is a wheel turning, not someone turning it: Kurmanji zivirîn and Sorani \u2067سووڕانەوە\u2069 both fit. The list prints zivrrî and surawe in its Kurmanji column.',
      'Li vir çerx dizivire, ne ku kesek çerxê dizivirîne: zivirîn a kurmancî û \u2067سووڕانەوە\u2069 a soranî her du bi vê wateyê tên. Di stûna kurmancî ya lîsteyê de zivrrî û surawe hatine nivîsîn.',
      'مەبەست ئەوەیە چەرخەکە دەسووڕێتەوە، نەک کەسێک بیسووڕێنێتەوە؛ \u2066zivirîn\u2069ـی کورمانجی و «سووڕانەوە»ی سۆرانی هەردووکیان ئەو مانایە دەگەیەنن. لیستەکە لە ستوونی کورمانجیدا \u2066zivrrî\u2069 و \u2066surawe\u2069 دەهێنێت.',
    ),
    evidence: [
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'zivirîn · fetilîn', url: 'https://lex.vejin.net/nk/def/demirhan/zivir%C3%AEn' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'سووڕانەوە · 1', url: 'https://lex.vejin.net/ck/def/henbaneborine/%D8%B3%D9%88%D9%88%DA%95%D8%A7%D9%86%DB%95%D9%88%DB%95' },
    ],
  },
  129: {
    text: tr(
      'The Sorani column gives \u2067ڕاگرتن\u2069, which can mean keeping something in place or stopping it. Wahby and Edmonds also give “hold” and “keep” for plain \u2067گرتن\u2069.',
      'Stûna soranî \u2067ڕاگرتن\u2069 dide; ew dikare bi wateya li cihê xwe hiştin an rawestandina tiştekî bê. Wehbî û Edmonds wateyên girtinê û li cem xwe hiştinê ji bo \u2067گرتن\u2069 a bê pêşgir jî didin.',
      'لە ستوونی سۆرانیدا «ڕاگرتن» هاتووە، کە دەکرێت مانای هێشتنەوەی شتێک لە جێی خۆی یان وەستاندنی بێت. وەهبی و ئەدمۆندز مانای دەست پێوەگرتن و هەڵگرتن بۆ «گرتن»ی بێ پێشگر تۆمار دەکەن.',
    ),
    evidence: [
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'ڕاگرتن · 1–2', url: 'https://lex.vejin.net/ck/def/henbaneborine/%DA%95%D8%A7%DA%AF%D8%B1%D8%AA%D9%86' },
      { author: 'Taufiq Wahby & C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'girtin (gir)', url: 'https://lex.vejin.net/ck/def/wahby-edmonds/girtin' },
    ],
  },
  131: {
    text: tr(
      'The list has firkand; Blau gives the Kurmanji infinitive firikandin for rubbing. Xall includes rubbing over a surface under Sorani \u2067ماڵین\u2069.',
      'Di lîsteyê de firkand hatiye nivîsîn; Blau di kurmancî de ji bo malandinê jêdera firikandin dide. Xall di madeya \u2067ماڵین\u2069 a soranî de behsa malandina serê tiştekî jî dike.',
      'لیستەکە \u2066firkand\u2069 دەهێنێت؛ بلەو \u2066firikandin\u2069 وەک سەرچاوەی کرداری ماڵین لە کورمانجیدا تۆمار دەکات. خاڵ پێداماڵین بە یەکێک لە ماناکانی «ماڵین»ی سۆرانی دەزانێت.',
    ),
    evidence: [
      { author: 'Joyce Blau', title: 'Dictionnaire Kurde-Français-Anglais/Kurdish-French-English Dictionary', locator: 'firikandin (bifirikîne)', url: 'https://lex.vejin.net/nk/def/blau/firikandin' },
      { author: 'شێخ محەممەد خاڵ', title: 'فەرهەنگی خاڵ', locator: 'ماڵین · پێداماڵین', url: 'https://lex.vejin.net/ck/def/xall/%D9%85%D8%A7%DA%B5%DB%8C%D9%86' },
    ],
  },
  133: {
    text: tr(
      'Sorani \u2067سڕین\u2069 covers wiping a surface; \u2067سڕینەوە\u2069 can also mean erasing a mark. The list prints sirrîewe in the Kurmanji column, without a usage example.',
      '\u2067سڕین\u2069 a soranî ji bo paqijkirina rûyê tiştekî tê; \u2067سڕینەوە\u2069 dikare wateya jêbirina şopekê jî bide. Di stûna kurmancî ya lîsteyê de sirrîewe bê mînak hatiye nivîsîn.',
      '«سڕین» بۆ پاککردنەوەی ڕووی شتێک بەکار دێت؛ «سڕینەوە» دەکرێت مانای لابردنی شوێنەوارێکیش بدات. لیستەکە \u2066sirrîewe\u2069 لە ستوونی کورمانجیدا بێ نموونەی بەکارهێنان دەهێنێت.',
    ),
    evidence: [
      { author: 'شێخ محەممەد خاڵ', title: 'فەرهەنگی خاڵ', locator: 'سڕین', url: 'https://lex.vejin.net/ck/def/xall/%D8%B3%DA%95%DB%8C%D9%86' },
      { author: 'Taufiq Wahby & C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'siṟîn (siṟ) · siṟînewe', url: 'https://lex.vejin.net/ck/def/wahby-edmonds/si%E1%B9%9F%C3%AEn' },
    ],
  },
  141: {
    text: tr(
      'Chyet records sitran as a variant of the Kurmanji verb “to sing” and also gives a Sorani noun of the same form meaning “song.” Sorani \u2067خوێندن\u2069 can mean singing as well as studying or reciting.',
      'Chyet sitran wek formeke lêkera kurmancî ya stran gotinê qeyd dike; ew navdêreke soranî bi heman formê û bi wateya stranê jî dide. \u2067خوێندن\u2069 a soranî dikare wateya stran gotinê bide, ne tenê wateya ders xwendinê an tilawetkirinê.',
      'چەیەت \u2066sitran\u2069 وەک شێوەیەکی کرداری گۆرانی گوتن لە کورمانجی و هەروەها وەک ناوێکی سۆرانی بە مانای «گۆرانی» تۆمار دەکات. «خوێندن» لە سۆرانیدا، جگە لە خوێندنی وانە یان تلاوەتکردن، دەکرێت مانای گۆرانی گوتنیش بدات.',
    ),
    evidence: [
      { author: 'Michael L. Chyet', title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî', locator: '562 · stiran I · sitran', url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt' },
      { author: 'Taufiq Wahby & C. J. Edmonds', title: 'A Kurdish-English Dictionary', locator: 'xönḍin (xön)', url: 'https://lex.vejin.net/ck/def/wahby-edmonds/x%C3%B6n%E1%B8%8Din' },
    ],
  },
  142: {
    text: tr(
      'Sorani \u2067یاریکردن\u2069 fits playing a game. The list also gives \u2067لێدان\u2069, which Hazhar illustrates with someone playing a zurna; it can also mean hitting.',
      'Di soranî de \u2067یاریکردن\u2069 ji bo lîstikê tê bikaranîn. Lîste \u2067لێدان\u2069 jî dide; Hejar wê bi mînaka kesekî ku li zirneyê dixe nîşan dide, lê ew dikare wateya lêxistinê jî bide.',
      '«یاریکردن» بۆ کایە و گەمە بەکار دێت. لیستەکە «لێدان»یش دەهێنێت؛ هەژار بە نموونەی زوڕنا لێدان مانای ژەنینی نیشان دەدات، بەڵام ئەم کردارە مانای قوتانیشی هەیە.',
    ),
    evidence: [
      { author: 'عەبدوڵڵا عەبدوڵڵازادە', title: 'فەرهەنگی ژیان', locator: 'Play [2] · یاریکردن', url: 'https://lex.vejin.net/ck/def/zhyan/play' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'لێدان · 1, 6 · زوڕناکەی زۆر خۆش لێ دەدا', url: 'https://lex.vejin.net/ck/def/henbaneborine/%D9%84%DB%8E%D8%AF%D8%A7%D9%86' },
    ],
  },
  144: {
    text: tr(
      'The list prints rîja, while Kurmanji herikîn describes water flowing along. Sorani \u2067ڕژان\u2069 can describe flow too, especially when liquid pours down.',
      'Di lîsteyê de rîja hatiye nivîsîn, lê herikîn a kurmancî ji bo ava ku diçe tê bikaranîn. \u2067ڕژان\u2069 a soranî jî dikare herikînê bide zanîn, bi taybetî dema ku şileyek ber bi jêr ve dirije.',
      'لە لیستەکەدا \u2066rîja\u2069 نووسراوە، بەڵام \u2066herikîn\u2069ـی کورمانجی بۆ بەردەوام ڕۆیشتنی ئاو بەکار دێت. «ڕژان»ی سۆرانی دەکرێت مانای ڕەوانبوونیش بدات، بە تایبەتی کاتێک شلەیەک بەرەو خوارەوە دەڕژێت.',
    ),
    evidence: [
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'herikîn · av', url: 'https://lex.vejin.net/nk/def/demirhan/herik%C3%AEn' },
      { author: 'عەبدوڵڵا عەبدوڵڵازادە', title: 'فەرهەنگی ژیان', locator: 'flow · ڕژان', url: 'https://lex.vejin.net/ck/def/zhyan/flow' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'ڕژان', url: 'https://lex.vejin.net/ck/def/henbaneborine/%DA%95%DA%98%D8%A7%D9%86' },
    ],
  },
  145: {
    text: tr(
      'The list prints tezî, but in Demîrhan’s ava tezî it describes cold water, not water turning to ice. Kurmanji cemidîn and Sorani \u2067بەستن\u2069 can describe the change as water freezes.',
      'Lîste tezî dide, lê di mînaka Demîrhan de ava tezî ava sar e, ne ava ku dicemide. Cemidîn a kurmancî û \u2067بەستن\u2069 a soranî dikarin ji bo dema ku av ji sermayê diqerise bên bikaranîn.',
      'لیستەکە \u2066tezî\u2069 دەهێنێت، بەڵام لە نموونەی دەمیرهانی، \u2066ava tezî\u2069 واتە ئاوی سارد، نە ئاوێک کە دەبێتە سەهۆڵ. \u2066cemidîn\u2069ـی کورمانجی و «بەستن»ی سۆرانی دەکرێت بۆ سەهۆڵبوونی ئاو بەکار بێن.',
    ),
    evidence: [
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'ava tezî', url: 'https://lex.vejin.net/nk/def/demirhan/ava%20tez%C3%AE' },
      { author: 'Umîd Demîrhan', title: 'Ferhenga Destî', locator: 'cemidîn · ji ber sermayê qerisîn', url: 'https://lex.vejin.net/nk/def/demirhan/cemid%C3%AEn' },
      { author: 'هەژار', title: 'هەنبانە بۆرینە', locator: 'بەستن · 2', url: 'https://lex.vejin.net/ck/def/henbaneborine/%D8%A8%DB%95%D8%B3%D8%AA%D9%86' },
    ],
  },
};
