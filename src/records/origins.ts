import { tr, type Citation, type Dossier } from '../data/schema';

const chyet = (locator: string): Citation => ({
  author: 'Michael L. Chyet',
  title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî',
  locator,
  url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt',
});

const thackston = (locator: string): Citation => ({
  author: 'W. M. Thackston',
  title: 'Kurmanji Kurdish: A Reference Grammar with Selected Readings',
  locator,
  url: 'https://raw.githubusercontent.com/sinaahmadi/KurdishCL/master/labs/Thackston_Kurmanji.pdf',
});

const bahdini = (form: string, meaningId: number): Citation => ({
  author: 'Baydaa Mustafa & Geoffrey Haig',
  title: 'Kurdish N.: Bahdini',
  locator: form,
  url: `https://iecor.clld.org/values/118-${meaningId}-1`,
});

const cognates = (id: number, meaning: string, locator: string): Citation => ({
  author: 'IE-CoR',
  title: `Cognate Set ${id} – Meaning: ${meaning}`,
  locator,
  url: `https://iecor.clld.org/cognatesets/${id}`,
});

const qewlEntry: Citation = {
  author: 'Wîkîferheng', title: 'qewl', locator: '§ 1.1–1.2.3',
  url: 'https://ku.wiktionary.org/wiki/qewl#Kurmanc%C3%AE',
};

const hymns: Citation = {
  author: 'Estelle Amy de la Bretèque & Khanna Omarkhali',
  title: 'The Yezidi Religious Music: A First Step in the Analysis of the Acoustic Shape of Qewls',
  locator: '312, 2.2 · 6–7',
  url: 'https://oraltradition.org/the-yezidi-religious-music/',
};

const waterClimate = thackston('av · 197');
const nameEntry = thackston('nav¹, nav², nemir · 227–228');
const eyeThanks = thackston('êşiyan · 211');
const fireStory = thackston('Mahmut Baksî, “Çar Aliyê Me Agir E” · 145–148');

export default [
  {
    id: 'qewl', kind: 'word', world: 'culture',
    title: tr('qewl', 'qewl', 'قەول'),
    intro: tr(
      'You can give your qewl to someone. But at an Êzidî ceremony, hearing a qewl may mean listening to a sacred text recited from memory.',
      'Tu dikarî qewlê xwe bidî kesekî. Lê di merasîmeke Êzidiyan de, guhdarîkirina qewlekî dikare guhdarîkirina deqeke pîroz be ku ji ber tê xwendin.',
      'دەتوانیت بە کەسێک قول بدەیت. بەڵام لە ڕێوڕەسمێکی ئێزیدیدا، گوێگرتن لە قەولێک دەکرێت گوێگرتن بێت لە دەقێکی پیرۆز کە لەبەرەوە دەخوێندرێتەوە.',
    ),
    aliases: ['qewil', 'qewl dan', 'قَوْل'], chapters: [13, 14, 26, 27],
    example: {
      form: 'Qewlê Kofa', lang: 'kmr',
      gloss: tr('Hymn of the Headdress', 'Qewla Kofiyê', 'قەولی سەرپۆش'), source: hymns,
    },
    claims: [
      {
        id: 'loan', kind: 'origin',
        text: tr(
          'Chyet traces Kurmanji qewl to Arabic \u2067قَوْل\u2069 (qawl), “saying” or “speech.” This identifies the source of the borrowed noun, not the route or date of borrowing, and not the origin of the genres that now bear its name.',
          'Chyet peyva kurmancî qewl bi peyva erebî \u2067قَوْل\u2069 (qawl), bi wateya “gotin” an “axaftin”, ve girê dide. Ev çavkaniya navdêra deynkirî nîşan dide, ne rê û dema deynkirinê, ne jî eslê cureyên ku îro bi vî navî tên naskirin.',
          'چەیەت وشەی کورمانجیی «قەول» بە وشەی عەرەبیی قَوْل (\u2066qawl\u2069)، بە مانای «گوتە» یان «قسە»، دەبەستێتەوە. ئەمە سەرچاوەی ناوە خوازراوەکە دیاری دەکات، نە ڕێگا و کاتی خواستنەکەی و نە سەرەتای ئەو ژانرانەی کە ئەمڕۆ بەم ناوە ناسراون.',
        ), evidence: [chyet('qewl')],
      },
      {
        id: 'promise', kind: 'usage',
        text: tr(
          'In everyday Kurmanji, qewl dan means “to give one’s word.” Dan is “to give”; what the speaker gives here is a commitment. The noun can also mean “word” or “agreement,” so “promise” is not a translation for every occurrence.',
          'Di kurmanciya rojane de qewl dan bi wateya soz dan e. Di vê gotinê de, ya ku axêver dide soz e. Navdêra qewl bi wateya gotin an lihevkirinê jî tê; ji ber vê yekê her qewl ne soz e.',
          'لە کورمانجیی ڕۆژانەدا \u2066qewl dan\u2069 واتە «بەڵێن دان». وشەی \u2066dan\u2069 واتە «دان»؛ لێرەدا قسەکەر پابەندییەک لە ئەستۆ دەگرێت. ناوی «قەول» مانای «گوتە» یان «ڕێککەوتن»یش دەگەیەنێت، بۆیە هەموو جارێک بە «بەڵێن» وەرناگێڕدرێت.',
        ), evidence: [qewlEntry, chyet('qewl')],
      },
      {
        id: 'genres', kind: 'usage',
        text: tr(
          'Christine Robins sets two uses side by side: a devotional hymn among Êzidîs, and a story about princes in Muslim usage from Botan or Hekarî. They are distinct traditions. The label alone cannot tell you whether the next voice will recite a hymn or tell a story.',
          'Christine Robins du karanînên peyvê li ber hev dide: li cem Êzidiyan qewl straneke pîroz a ayînî ye ku tê xwendin; di karanîna Misilmanên Botan an Hekariyê de, çîrokeke li ser mîran e. Ev du kevneşopiyên cuda ne. Ji navê bi tenê nayê zanîn ka dê straneke ayînî bê xwendin an çîrokek bê vegotin.',
          'کریستین ڕۆبینز دوو بەکارهێنان دەخاتە بەرامبەر یەک: لای ئێزیدییەکان قەول سرودێکی ئایینییە؛ لای موسڵمانانی بۆتان یان هەکاری چیرۆکێکە دەربارەی میرەکان. ئەمانە دوو نەریتی جیان. لە ناوەکە بە تەنیا نازانرێت سرودێک دەخوێندرێتەوە یان چیرۆکێک دەگێڕدرێتەوە.',
        ), evidence: [{ chapter: 26, pages: [649, 649] }],
      },
      {
        id: 'two-melodies', kind: 'observation',
        text: tr(
          'Merwanê Xelîl recites Qewlê Kofa in two recordings studied by Amy de la Bretèque and Omarkhali. One kubrî, or melody, is quick and the other is slow. It is the same reciter and the same named hymn; the melody is not fixed by either name.',
          'Di du tomarên ku Amy de la Bretèque û Omarkhali lêkolîn li ser kirine de, Merwanê Xelîl Qewlê Kofa dixwîne. Yek ji her du kubrîyan (awazan) bilez e, ya din hêdî ye. Qewlbêj û navê qewlê yek in, lê awaz diguhere.',
          'لە دوو تۆماردا کە ئەمی دۆ لا برەتێک و ئۆمارخالی لێکۆڵینەوەیان لێ کردوون، مەروانێ خەلیل \u2066Qewlê Kofa\u2069 دەخوێنێتەوە. یەکێک لە دوو کوبرییەکە (ئاوازەکان) خێرایە و ئەوی دیکە هێواشە. هەم خوێنەرەوە و هەم ناوی قەولەکە هەمانن، بەڵام ئاوازەکە دەگۆڕێت.',
        ), evidence: [hymns],
      },
    ],
    related: ['language-contact', 'sev'],
  },
  {
    id: 'av', kind: 'word', world: 'sound',
    title: tr('av', 'av', 'ئاو'),
    intro: tr(
      'Av and \u2067ئاو\u2069 name the same thing: water. Their last sounds invite a comparison, but the history starts with a different consonant altogether.',
      'Peyvên av û \u2067ئاو\u2069 navên heman tiştî ne. Dengên wan ên dawî li ber hev tên, lê dîroka wan bi konsonanteke bi tevahî cuda dest pê dike.',
      'هەردوو وشەی \u2066av\u2069 و «ئاو» ناوی هەمان شتن. دەنگی کۆتایییان بەراورد هەڵدەگرێت، بەڵام مێژوویان بە نەبزوێنێکی تەواو جیاواز دەست پێ دەکات.',
    ),
    aliases: ['aw', 'ئاو'], chapters: [2, 3, 8, 12], pronunciation: '[ɑːv]',
    example: {
      form: 'av û hewa', lang: 'kmr',
      gloss: tr('Climate; literally “water and air.”', 'Rewşa hewayê ya demdirêj li herêmekê; bi peyvên xwe, “av û hewa”.', 'کەشوهەوا؛ وشە بە وشە «ئاو و هەوا».'),
      source: waterClimate,
    },
    claims: [
      {
        id: 'four-samples', kind: 'observation',
        text: tr(
          'The handbook lists av for its Bismil and Duhok speakers and aw for its Erbil and Sanandaj speakers. The reading shown here comes from the Bahdini entry in IE-CoR. These are local samples, not a rule for every speaker on either side.',
          'Di pirtûkê de ji bo axêverên Bismil û Dihokê av hatiye qeydkirin, ji bo yên Hewlêr û Sineyê jî aw. Bilêvkirina li vir ji madeya Behdînî ya IE-CoR e. Ev nimûneyên herêmî ne, ne qaîdeyek ji bo hemû axêveran.',
          'لە دەستنیشانەکانی ئەم کتێبەدا، ئاخێوەرانی بسمیل و دهۆک \u2066av\u2069 دەڵێن و ئاخێوەرانی هەولێر و سنە \u2066aw\u2069. خوێندنەوەی ئێرە لە تۆماری بادینیی \u2066IE-CoR\u2069 وەرگیراوە. ئەمانە نموونەی ناوچەیین، نە یاسایەک بۆ هەموو ئاخێوەران.',
        ), evidence: [{ chapter: 2, pages: [40, 41] }, { chapter: 3, pages: [75, 77] }, bahdini('av', 188)],
      },
      {
        id: 'older-p', kind: 'reconstruction',
        text: tr(
          'Avestan has the attested stem āp-/ap-. Ludwig Paul compares Kurdish av and aw with Persian āb and reconstructs an older form, *api-. In his account, *p after a vowel has different outcomes in Kurdish and Persian. The Persian word is a relative, not a step on the way to av.',
          'Di avestayî de koka āp-/ap- hatiye belgekirin. Ludwig Paul av û aw yên kurdî bi āb ya farisî re dide ber hev û forma kevntir *api- ji nû ve ava dike. Li gor analîza wî, *p piştî dengdêrekê di kurdî û farisî de bi awayên cuda guheriye. Peyva farisî xizima avê ye, ne qonaxeke di dîroka wê de.',
          'لە ئەڤێستاییدا بنەی \u2066āp-/ap-\u2069 بەڵگەدارە. لودڤیگ پاول \u2066av\u2069 و \u2066aw\u2069ـی کوردی بە \u2066āb\u2069ـی فارسی بەراورد دەکات و شێوەی کۆنتر، \u2066*api-\u2069، دادەڕێژێتەوە. بە لێکدانەوەی ئەو، \u2066*p\u2069 دوای بزوێن لە کوردی و فارسیدا بە دوو شێوەی جیاواز گۆڕاوە. وشە فارسییەکە هاوڕەگی \u2066av\u2069ـە، نە قۆناغێک لە مێژووی ئەودا.',
        ), evidence: [{ chapter: 12, pages: [333, 335] }, cognates(157, 'water', 'āp-/ap-, av, āw, āb')],
      },
      {
        id: 'climate', kind: 'usage',
        text: tr(
          'In av û hewa, speakers put water and air together to name the climate, not to list two separate substances. Thackston records the whole expression under av; the meaning “climate” belongs to the combination, not to av by itself.',
          'Di av û hewa de, av û hewa bi hev re navê rewşa hewayê ya demdirêj li herêmekê ne, ne lîsteya du tiştên cuda. Thackston tevahiya vê gotinê di bin madeya av de dide; ev wate ya her du peyvan bi hev re ye, ne ya avê bi tenê.',
          'لە دەربڕینی \u2066av û hewa\u2069 دا، ئاو و هەوا پێکەوە ناوی کەشوهەوان؛ مەبەست ژماردنی دوو ماددەی جیاواز نییە. تاکستن تەواوی دەربڕینەکە لە ژێر وشەی \u2066av\u2069 تۆمار دەکات. مانای «کەشوهەوا» هی تەواوی دەربڕینەکەیە، نە هی وشەی «ئاو» بە تەنیا.',
        ), evidence: [waterClimate],
      },
    ],
    related: ['sev', 'nav', 'cav', 'duhok'],
  },
  {
    id: 'sev', kind: 'word', world: 'sound',
    title: tr('şev', 'şev', 'شەو'),
    intro: tr(
      'Night is when the danger starts in one Serhed tale. The word for night itself carries a much older story, told by the consonants at either end.',
      'Di çîrokeke Serhedê de xeter bi şevê dest pê dike. Di peyva şev de çîrokeke gelek kevntir heye; konsonantên serî û dawiya wê wê çîrokê dibêjin.',
      'لە چیرۆکێکی سەرحەددا مەترسی بە هاتنی شەو دەست پێ دەکات. خودی وشەی «شەو» چیرۆکێکی کۆنتر لە خۆ دەگرێت؛ نەبزوێنەکانی سەرەتا و کۆتایی وشەکە دەیگێڕنەوە.',
    ),
    aliases: ['şew', 'شەو'], chapters: [2, 3, 12, 26], pronunciation: '/ʃæv/',
    example: {
      form: 'bişev', lang: 'kmr', gloss: tr('“At night,” as transcribed in a Serhed folktale.', '“Bi şev”, wek ku ji çîrokeke gelêrî ya Serhedê hatiye nivîsandin.', '«بە شەو»، بەو شێوەیەی لە چیرۆکێکی فۆلکلۆریی سەرحەددا تۆمار کراوە.'),
      source: { chapter: 2, pages: [44, 44] },
    },
    claims: [
      {
        id: 'night-forms', kind: 'observation',
        text: tr(
          'Both Northern Kurdish speakers in the handbook’s wordlist give şev for “night”; the speakers sampled in Erbil and Sanandaj give şew. The reading above is IE-CoR’s phonemic transcription for Bahdini, not a recording or a prescription for every Kurmanji vowel.',
          'Di lîsteya pirtûkê de her du axêverên kurdiya bakur şev dibêjin; forma ji Hewlêr û Sineyê hatiye qeydkirin şew e. Bilêvkirina li jor transkrîpsiyona fonemî ya Behdînî di IE-CoR de ye, ne tomareke dengî ye û ne jî qaîdeyeke ji bo dengdêrên hemû devokên kurmancî.',
          'لە لیستی وشەکانی کتێبەکەدا هەردوو ئاخێوەری کوردیی باکوور \u2066şev\u2069 دەڵێن؛ لە هەولێر و سنەدا \u2066şew\u2069 تۆمار کراوە. خوێندنەوەی سەرەوە نووسینەوەی فۆنیمیی بادینییە لە \u2066IE-CoR\u2069، نە تۆمارێکی دەنگی و نە یاسایەک بۆ بزوێنەکانی هەموو شێوەزارەکانی کورمانجی.',
        ), evidence: [{ chapter: 2, pages: [40, 42] }, { chapter: 3, pages: [75, 78] }, bahdini('šev', 111)],
      },
      {
        id: 'two-edges', kind: 'reconstruction',
        text: tr(
          'Compare the attested Avestan stem xšap- with Bahdini šev and modern Persian šab in IE-CoR. The old initial cluster is simplified in both modern forms. Their endings illustrate the broader pattern Paul describes for *p after a vowel: v or w in Kurdish, b in Persian. These relatives do not supply a dated sequence of intermediate Kurdish forms.',
          'Di IE-CoR de koka avestayî ya belgekirî xšap- bi šev a Behdînî û šab a farisiya nû re bide ber hev. Di her du formên nû de koma konsonantên destpêkê sivik bûye. Dawiyên wan nimûneyên cudahiya giştîtir in ku Paul ji bo *p piştî dengdêrekê rave dike: v an w di kurdî de, b di farisî de. Ev peyvên xizm rêzek ji formên navber ên kurdî bi tarîxên diyarkirî nadin me.',
          'لە \u2066IE-CoR\u2069 دا بنەی بەڵگەداری ئەڤێستایی \u2066xšap-\u2069 بە \u2066šev\u2069ـی بادینی و \u2066šab\u2069ـی فارسیی نوێ بەراورد بکە. لە هەردوو شێوە نوێیەکەدا کۆمەڵە نەبزوێنە سەرەتاییە کۆنەکە سادە بووەتەوە. کۆتاییەکانیان نموونەی ئەو جیاوازییە گشتییەترەن کە پاول بۆ \u2066*p\u2069 دوای بزوێن باسی دەکات: لە کوردیدا \u2066v\u2069 یان \u2066w\u2069، لە فارسیدا \u2066b\u2069. ئەم وشە هاوڕەگانە بەرواری قۆناغەکانی ئەو گۆڕانانە لە کوردیدا دیاری ناکەن.',
        ), evidence: [cognates(87, 'night', 'xšap, šev, šaw, šab'), { chapter: 12, pages: [333, 335] }],
      },
      {
        id: 'time-in-tale', kind: 'usage',
        text: tr(
          'In the handbook’s Serhed tale, îşev places a plan “this evening.” A girl’s warning instead uses bişev, “at night,” to say when her mother gets up. The same noun helps set a particular time in one line and a recurring time in another.',
          'Di çîroka Serhedê ya di pirtûkê de, bi îşev dema pêkanîna planekê tê diyarkirin. Lê keçikek di hişyariya xwe de bişev dibêje: ew dibêje diya wê kengî radibe. Heman navdêr di gotineke de demeke taybet, di gotineke din de demeke dubare destnîşan dike.',
          'لە چیرۆکە سەرحەدییەکەی کتێبدا، \u2066îşev\u2069 واتە «ئەمشەو» و کاتی پلانێک دیاری دەکات. بەڵام کچێک لە ئاگادارکردنەوەکەیدا \u2066bişev\u2069، واتە «بە شەو»، دەڵێت تا باس بکات دایکی کەی هەڵدەستێت. هەمان ناو لە یەک دێڕدا کاتێکی دیاریکراو و لە دێڕێکی دیکەدا کاتێکی دووبارەبووەوە دەگەیەنێت.',
        ), evidence: [{ chapter: 2, pages: [43, 44] }],
      },
    ],
    related: ['av', 'agir'],
  },
  {
    id: 'nav', kind: 'word', world: 'language',
    title: tr('nav', 'nav', 'ناو'),
    intro: tr(
      'A name can outlive its bearer. In nav, even the word for “name” has a long history, though its final consonant has not stayed put.',
      'Nav dikare piştî mirina xwediyê xwe jî bimîne. Peyva nav bi xwe jî xwedî dîrokeke dirêj e, lê dengê wê yê dawî wek berê nemaye.',
      'ناو دەتوانێت دوای مردنی خاوەنەکەشی بمێنێتەوە. خودی وشەی «ناو» مێژوویەکی درێژی هەیە، بەڵام دەنگی کۆتاییەکەی بە شێوەی جاران نەماوەتەوە.',
    ),
    aliases: ['naw', 'ناو'], chapters: [2, 3, 12, 21], pronunciation: '[nɑːv]',
    example: {
      form: 'navekî nemir', lang: 'kmr', gloss: tr('An immortal name.', 'Navek ku namire.', 'ناوێکی نەمر.'), source: nameEntry,
    },
    claims: [
      {
        id: 'name-forms', kind: 'observation',
        text: tr(
          'The handbook records nav “name” in its Bismil and Duhok samples and naw in its Erbil and Sanandaj samples. That resembles av beside aw, but the resemblance is only on the surface: the older consonant in the word for “name” was not p.',
          'Pirtûk nav ji Bismil û Dihokê, naw jî ji Hewlêr û Sineyê qeyd dike. Ev cudahî dişibe ya di navbera av û aw de, lê wekhevî tenê di dengê îroyîn de ye: konsonanta kevn a dawiya peyva nav ne p bû.',
          'کتێبەکە \u2066nav\u2069 بە مانای «ناو» لە نموونەکانی بسمیل و دهۆکدا، و \u2066naw\u2069 لە نموونەکانی هەولێر و سنەدا تۆمار دەکات. ئەم جیاوازییە لە جیاوازیی نێوان \u2066av\u2069 و \u2066aw\u2069 دەچێت، بەڵام تەنیا لە ڕووکەشدا: نەبزوێنی کۆتاییی کۆنی وشەی «ناو» \u2066p\u2069 نەبوو.',
        ), evidence: [{ chapter: 2, pages: [40, 42] }, { chapter: 3, pages: [75, 78] }, { chapter: 12, pages: [333, 338] }, bahdini('nav', 106)],
      },
      {
        id: 'older-m', kind: 'reconstruction',
        text: tr(
          'Paul compares attested Avestan nāman- and Persian nām with Kurdish nav and naw. In his model, Kurdish had an intermediate *nām, with m after the vowel. That m became v or w in Kurdish; the asterisk marks a reconstruction, not a spelling found in an early Kurdish text.',
          'Paul nāman- a avestayî û nām a farisî, ku hatine belgekirin, bi nav û naw ên kurdî re dide ber hev. Di modela wî de, forma navber a kurdî *nām e, bi m piştî dengdêrê. Di kurdî de ew m bûye v an w. Stêrk nîşana formeke ji nû ve avakirî ye, ne formeke ku di nivîseke kevn a kurdî de hatiye dîtin.',
          'پاول شێوە بەڵگەدارەکانی \u2066nāman-\u2069ـی ئەڤێستایی و \u2066nām\u2069ـی فارسی بە \u2066nav\u2069 و \u2066naw\u2069ـی کوردی بەراورد دەکات. لە مۆدێلەکەیدا شێوەی ناوەندیی کوردی \u2066*nām\u2069 بووە. \u2066m\u2069 دوای بزوێن لە کوردیدا بووە بە \u2066v\u2069 یان \u2066w\u2069. ئەستێرەکە نیشانەی شێوەیەکی داڕێژراوە، نە وشەیەک کە لە دەقێکی کۆنی کوردیدا دۆزرابێتەوە.',
        ), evidence: [{ chapter: 12, pages: [336, 338] }],
      },
      {
        id: 'a-name-made', kind: 'usage',
        text: tr(
          'To name someone is nav kirin; navdar means “renowned.” Thackston places both under the masculine noun nav “name,” alongside a separate feminine nav meaning “middle.” Matching letters are not enough to work out which noun a phrase contains.',
          'Nav kirin ango navekî dan e; navdar bi wateya binavûdeng e. Thackston her du di bin navdêra nêr nav de dide. Navdêreke mê ya cuda jî heye, bi wateya navînê. Ji nivîsîna wan bi tenê nayê zanîn ka di gotinekê de kîjan navdêr hatiye bikaranîn.',
          'لە کورمانجیدا \u2066nav kirin\u2069 واتە «ناونان» و \u2066navdar\u2069 واتە «ناودار». تاکستن هەردووکیان لە ژێر \u2066nav\u2069ـی نێر، بە مانای «ناو»، تۆمار دەکات؛ \u2066nav\u2069ـێکی مێش هەیە بە مانای «ناوەڕاست». یەکسانی نووسین بەس نییە بۆ زانینی ئەوەی کام ناو لە دەربڕینێکدا بەکار هاتووە.',
        ), evidence: [nameEntry],
      },
    ],
    related: ['cav', 'av', 'qewl'],
  },
  {
    id: 'cav', kind: 'word', world: 'sound',
    title: tr('çav', 'çav', 'چاو'),
    intro: tr(
      'In Kurmanji, an eye is something you can close or wish free of pain when thanking someone. The word also lets us see two layers of sound change.',
      'Di kurmancî de çav tiştek e ku tu dikarî bigirî, an jî dema spas dikî ji bo çavê kesekî saxî bixwazî. Ev peyv herwiha du qonaxên guherîna dengan nîşan dide.',
      'لە کورمانجیدا چاو هەم ئەوەیە کە دەتوانیت دایبخەیت، هەم لە سوپاسکردندا دەتوانیت ئاوات بخوازیت چاوی کەسێک نەیەشێت. وشەکە دوو قۆناغی گۆڕانی دەنگیش نیشان دەدات.',
    ),
    aliases: ['çaw', 'چاو', 'çeʿv'], chapters: [2, 3, 8, 12], pronunciation: '/t͡ʃɑv/',
    example: {
      form: 'ser û çavê te neêşe', lang: 'kmr',
      gloss: tr('A thank-you: “May your head and eye not hurt.”', 'Gotineke ji bo spasiyê: bila ser û çavê te neêşe.', 'دەربڕینێک بۆ سوپاسکردن: «سەر و چاوت نەیەشێت».'), source: eyeThanks,
    },
    claims: [
      {
        id: 'local-readings', kind: 'observation',
        text: tr(
          'The Bahdini reading above is one way of saying çav, “eye.” The handbook’s sample from Duhok is written ç’av, while Erbil and Sanandaj have çaw. Its discussion also records a form with a throat consonant, çeʿv, in northern speech. The everyday spelling does not capture that range.',
          'Bilêvkirina Behdînî ya li jor yek ji awayên gotina çav e. Di pirtûkê de nimûneya Dihokê ç’av hatiye nivîsandin; ya Hewlêr û Sineyê çaw e. Di devokên bakur de forma çeʿv, bi konsonanteke qirikê, jî hatiye qeydkirin. Rastnivîsa rojane hemû vê cihêwariyê nîşan nade.',
          'خوێندنەوەی بادینیی سەرەوە یەکێکە لە شێوازەکانی گوتنی وشەی «چاو». لە کتێبەکەدا نموونەی دهۆک بە \u2066ç’av\u2069 نووسراوە و لە هەولێر و سنەدا \u2066çaw\u2069 تۆمار کراوە. کتێبەکە لە هەندێک شێوەزاری باکوور \u2066çeʿv\u2069ـیش تۆمار دەکات، بە نەبزوێنێکی قوڕگی. ڕێنووسی ڕۆژانە هەموو ئەم جیاوازییانە نیشان نادات.',
        ), evidence: [{ chapter: 2, pages: [22, 22] }, { chapter: 2, pages: [41, 41] }, { chapter: 3, pages: [77, 77] }, bahdini('čav', 40)],
      },
      {
        id: 'two-changes', kind: 'reconstruction',
        text: tr(
          'Avestan čašman- and Persian čašm keep a cluster missing from çav and çaw. Paul proposes two changes: first *šm simplified, giving a reconstructed *čām, then the remaining m became v or w. The intermediate Kurdish form is inferred by comparison; it is not Persian čašm passing unchanged into Kurdish.',
          'Di čašman- a avestayî û čašm a farisî de komeke konsonantan maye ku di çav û çaw de tune ye. Paul du guherînan pêşniyar dike: pêşî *šm sivik bûye û forma *čām derketiye; paşê m bûye v an w. Forma navber ji berawirdê hatiye avakirin; ne čašm a farisî ye ku bêguherîn derbasî kurdî bûbe.',
          'لە \u2066čašman-\u2069ـی ئەڤێستایی و \u2066čašm\u2069ـی فارسیدا کۆمەڵە نەبزوێنێک ماوەتەوە کە لە \u2066çav\u2069 و \u2066çaw\u2069 دا نییە. پاول دوو گۆڕان پێشنیار دەکات: سەرەتا \u2066*šm\u2069 سادە بووەتەوە و \u2066*čām\u2069ـی لێ دروست بووە؛ پاشان \u2066m\u2069 بووە بە \u2066v\u2069 یان \u2066w\u2069. شێوە کوردییە ناوەندییەکە بە بەراورد داڕێژراوەتەوە؛ \u2066čašm\u2069ـی فارسی نییە کە بێ گۆڕان چووبێتە ناو کوردییەوە.',
        ), evidence: [{ chapter: 12, pages: [333, 335] }, { chapter: 12, pages: [338, 338] }],
      },
      {
        id: 'thanks', kind: 'usage',
        text: tr(
          'Thackston records ser û çavê te neêşe as a way to thank someone. The words express a wish that the other person feel no pain in their head and eye; the phrase does the work of “thank you,” rather than asking whether something hurts.',
          'Thackston ser û çavê te neêşe wek gotineke ji bo spasiyê qeyd dike. Axêver bi vê gotinê dixwaze ku ser û çavê kesê hember neêşe. Lê armanca gotinê spasî ye, ne pirsîna ku ka ciyekî kesî diêşe.',
          'تاکستن \u2066ser û çavê te neêşe\u2069 وەک دەربڕینێک بۆ سوپاسکردن تۆمار دەکات. وشەکان ئاواتی ئەوە دەخوازن سەر و چاوی بەرامبەر نەیەشێت؛ بەڵام دەربڕینەکە بۆ سوپاسکردنە، نە بۆ پرسین لەوەی شوێنێکی دەئێشێت یان نا.',
        ), evidence: [eyeThanks],
      },
    ],
    related: ['nav', 'av', 'duhok'],
  },
  {
    id: 'agir', kind: 'word', world: 'history',
    title: tr('agir', 'agir', 'ئاگر'),
    intro: tr(
      'In a story, agir heats a pot of tea. In a Newroz greeting, a flame can take the place of a letter. The word’s own past is harder to see than either fire.',
      'Di çîrokekê de çay li ser agir germ dibe. Di pîrozbahiya Newrozê de, alavek dikare cihê tîpekê bigire. Lê dîroka peyva agir ne bi qasî wan her du agiran zelal e.',
      'لە چیرۆکێکدا چای لەسەر ئاگر گەرم دەبێت. لە پیرۆزباییەکی نەورۆزدا بڵێسەیەک دەکرێت شوێنی پیتێک بگرێتەوە. بەڵام ڕابردووی خودی وشەی «ئاگر» هێندەی هیچ یەکێک لەو دوو ئاگرە ڕوون نییە.',
    ),
    aliases: ['ئاگر'], chapters: [2, 3, 4, 12, 19], pronunciation: '/ɑɡɨr/',
    example: {
      form: 'Çar Aliyê Me Agir E', lang: 'kmr',
      gloss: tr('Fire on all four sides of us — a story title by Mahmut Baksî.', 'Ji her çar aliyên me agir e — sernavê çîrokeke Mahmut Baksî.', 'لە هەر چوار لامان ئاگرە؛ ناونیشانی چیرۆکێکی مەحموت باکسی.'),
      source: fireStory,
    },
    claims: [
      {
        id: 'fire-forms', kind: 'observation',
        text: tr(
          'The handbook lists agir “fire” for its Bismil, Duhok, Erbil and Sanandaj samples. The phonemic reading shown is the Bahdini one from IE-CoR. The database also records āwır for Jafi Central Kurdish, so the four matching spellings do not exhaust the Kurdish forms.',
          'Pirtûk ji bo Bismil, Dihok, Hewlêr û Sineyê agir qeyd dike. Bilêvkirina fonemî ya li jor ya Behdînî ye, ji IE-CoR. Di heman danegehê de ji bo kurdiya navîn a Cafî āwır hatiye qeydkirin. Ji ber vê yekê, ev çar nimûneyên wekhev hemû formên kurdî nagirin nav xwe.',
          'کتێبەکە \u2066agir\u2069 بە مانای «ئاگر» لە نموونەکانی بسمیل، دهۆک، هەولێر و سنەدا تۆمار دەکات. خوێندنەوە فۆنیمییەکەی سەرەوە لە تۆماری بادینیی \u2066IE-CoR\u2069ـە. هەمان بنکەی دراوە لە کوردیی ناوەڕاستی جافیدا \u2066āwır\u2069 تۆمار دەکات؛ کەواتە ئەو چوار نموونە هاوشێوەیە هەموو شێوە کوردییەکان ناگرنەوە.',
        ), evidence: [{ chapter: 2, pages: [41, 41] }, { chapter: 3, pages: [78, 78] }, cognates(1957, 'fire', 'agɨr, āwır')],
      },
      {
        id: 'old-fire', kind: 'reconstruction',
        text: tr(
          'IE-CoR groups agir with Avestan ātar and Middle Persian ādur under reconstructed Iranian fire stems *ātr- and *ātar-. Chyet’s entry reports Martin Schwartz’s proposal linking forms with g, w and neither consonant through an intermediate *a’ur. That is a proposed route, not a documented chain from Persian to Kurdish.',
          'IE-CoR agir, ātar a avestayî û ādur a farisiya navîn di bin kokên îranî yên ji nû ve avakirî *ātr- û *ātar- de kom dike. Di ferhenga Chyet de Martin Schwartz formên bi g, bi w û bê her du konsonantan bi forma navber *a’ur ve girê dide. Ev rêyeke pêşniyarkirî ye, ne zincîreke belgekirî ji farisî ber bi kurdî ve.',
          'بنکەی \u2066IE-CoR\u2069، \u2066agir\u2069 و \u2066ātar\u2069ـی ئەڤێستایی و \u2066ādur\u2069ـی فارسیی ناوەڕاست لە ژێر دوو بنەی ئێرانیی داڕێژراوەی \u2066*ātr-\u2069 و \u2066*ātar-\u2069 کۆ دەکاتەوە. لە فەرهەنگی چەیەتدا، مارتین شوارتس شێوەکانی بە \u2066g\u2069 و بە \u2066w\u2069 و بێ هەردوو دەنگەکە بە شێوەی ناوەندیی \u2066*a’ur\u2069 دەبەستێتەوە. ئەمە ڕێڕەوێکی پێشنیارکراوە، نە زنجیرەیەکی بەڵگەدار لە فارسییەوە بۆ کوردی.',
        ), evidence: [cognates(1957, 'fire', 'agɨr, ātar, ādur'), chyet('agir')],
      },
      {
        id: 'story-fire', kind: 'usage',
        text: tr(
          'When uncle Temo arrives in Mahmut Baksî’s story, curses and fire rain from his face. Later, after the family has taken shelter in a cave, he sets a teapot on the fire. The first agir makes anger visible; the second is a fire the family can sit around.',
          'Di çîroka Mahmut Baksî de, gava apê Temo tê, nifirîn û agir ji rûyê wî dibarin. Paşê, dema malbat xwe digihîne şikeftekê, ew çaydanê datîne ser agir. Agirê pêşîn hêrsê nîşan dide; li dora yê duyemîn malbat dikare rûne.',
          'لە چیرۆکەکەی مەحموت باکسیدا، کاتێک مامە تەمۆ دەگات، نەفرین و ئاگر لە ڕوویەوە دەبارێت. دواتر کە خێزانەکە لە ئەشکەوتێکدا پەنا دەگرێت، قورییەک دەخاتە سەر ئاگرەکە. ئاگری یەکەم تووڕەیی دەردەخات؛ ئاگری دووەم ئەو ئاگرەیە کە خێزانەکە دەتوانێت لە دەوری دابنیشێت.',
        ), evidence: [fireStory],
      },
      {
        id: 'newroz-fire', kind: 'interpretation',
        text: tr(
          'Anne A. Schluter notes Newroz designs in which the î of pîroz depicts a legendary hilltop fire. A reader can recognize the flame without reading the whole greeting. This is a visual reference to a festival story, not evidence for the age or origin of the word agir.',
          'Anne A. Schluter behsa hin sêwiranên Newrozê dike ku tê de î ya pîroz nîşana agirê efsaneyî yê ser gir e. Xwendevan dikare agir nas bike bê ku hemû pîrozbahiyê bixwîne. Ev îşareteke dîtbarî ye bo efsaneya cejnê, ne belgeyek li ser temen an eslê peyva agir.',
          'ئان ئەی. شلووتەر باسی هەندێک دیزاینی نەورۆز دەکات کە تێیدا پیتی \u2066î\u2069 لە وشەی \u2066pîroz\u2069 وێنەی ئاگری ئەفسانەیی سەر گردێکە. خوێنەر دەتوانێت بڵێسەکە بناسێتەوە بێ ئەوەی تەواوی پیرۆزباییەکە بخوێنێتەوە. ئەمە ئاماژەیەکی بینراوە بە چیرۆکی جەژنەکە، نە بەڵگەی تەمەن یان ڕەچەڵەکی وشەی «ئاگر».',
        ), evidence: [{ chapter: 19, pages: [521, 522] }],
      },
    ],
    related: ['sev', 'av', 'diaspora'],
  },
] satisfies Dossier[];
