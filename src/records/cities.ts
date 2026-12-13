import { tr, type Dossier } from '../data/schema';

const exeter = 'https://specialcollections.exeter.ac.uk/2021/09/07/rya-teze-and-the-kurds-in-armenia/';
const printing = 'https://kurdishacademy.org/?page_id=764';

export default [
  {
    id: 'duhok',
    kind: 'place',
    world: 'geography',
    title: tr('Duhok', 'Dihok', 'دهۆک'),
    aliases: ['Dohuk', 'Duhok', 'Dihok', 'دهۆک'],
    intro: tr(
      'One speaker from Duhok city gives us three words ending in the same sound: av, şev, nav. A storyteller’s recording puts that word-list evidence beside a voice with a family history.',
      'Axêvereke ji bajarê Dihokê sê peyv bi heman dengî diqedîne: av, şev, nav. Tomara çîrokbêjekî dengê wî û bîra malbata wî li kêleka vê lîsteya peyvan datîne.',
      'ئاخێوەرێکی خەڵکی شاری دهۆک سێ وشە دەڵێت کە بە هەمان دەنگ کۆتایی دێن: \u2066av, şev, nav\u2069. تۆماری چیرۆکبێژێک دەنگی ئەو و یادەوەریی خێزانەکەی دەخاتە تەنیشت ئەم لیستەی وشانە.',
    ),
    chapters: [2, 8, 17],
    claims: [
      {
        id: 'water', kind: 'observation',
        text: tr(
          'The Bahdini list was elicited from one woman from Duhok city. Her av “water”, şev “night” and nav “name” end in v; the Erbil list has aw, şew and naw. The contrast is in these words, not in which sounds a speaker can use: the Duhok list also has ʿewr “cloud”.',
          'Lîsteya Behdînî ji jineke ji bajarê Dihokê hatiye berhevkirin. Peyvên wê av, şev û nav bi v diqedin; di lîsteya Hewlêrê de aw, şew û naw hene. Cudahî di van peyvan de ye, ne di hemû dengên ku axêver dikare bi kar bîne de: di lîsteya Dihokê de ʿewr jî heye.',
          'لیستە بادینییەکە لە ژنێکی خەڵکی شاری دهۆکەوە کۆکراوەتەوە. وشەکانی \u2066av\u2069 «ئاو»، \u2066şev\u2069 «شەو» و \u2066nav\u2069 «ناو» بە \u2066v\u2069 کۆتایی دێن؛ لە لیستی هەولێردا \u2066aw\u2069، \u2066şew\u2069 و \u2066naw\u2069 هاتوون. جیاوازییەکە لەم وشانەدایە، نەک لە توانای ئاخێوەر بۆ گوتنی دەنگێک: لە لیستی دهۆکدا \u2066ʿewr\u2069 «هەور»یش هەیە.',
        ),
        evidence: [{ chapter: 2, pages: [40, 42] }, { chapter: 3, pages: [77, 78] }],
      },
      {
        id: 'grandmothers-story', kind: 'observation',
        text: tr(
          'Before the leopard enters his story, Bizhan Khoshavi Ahmad names the person he learned it from: his grandmother Pore. The Cambridge recording preserves his telling and his identification with Duhok city and the village of Bamarne; he is not the woman who supplied the Handbook word list.',
          'Berî ku piling bikeve çîrokê, Bizhan Khoshavi Ahmad navê kesê ku çîrok jê hîn bûye dibêje: dapîra wî Pore. Di tomara Cambridgeê de hem vegotina wî heye hem jî ew dibêje ku ji bajarê Dihokê û ji gundê Bamarnê ye; ew ne ew jin e ku peyvên lîsteya pirtûkê jê hatine berhevkirin.',
          'پێش ئەوەی پلنگ بێتە ناو چیرۆکەکە، \u2066Bizhan Khoshavi Ahmad\u2069 ناوی ئەو کەسە دەهێنێت کە چیرۆکەکەی لێ فێر بووە: داپیرەی، \u2066Pore\u2069. تۆمارەکەی کامبریج هەم گێڕانەوەکەی پاراستووە، هەم ئەوەی خۆی بە خەڵکی شاری دهۆک و گوندی بامەڕنێ دەناسێنێت؛ ئەو هەمان ژن نییە کە لیستی وشەکانی کتێبەکە لێی وەرگیراوە.',
        ),
        evidence: [
          { author: 'Bizhan Khoshavi Ahmad', title: 'Duhok: A Woman and a Leopard', locator: '0:00–0:22', url: 'https://kurdic.ames.cam.ac.uk/audio/244/' },
          { chapter: 2, pages: [40, 40] },
        ],
      },
      {
        id: 'spirex-press', kind: 'usage',
        text: tr(
          'Spîrêz, a Duhok publishing house, put Bahdini into children’s books, teaching materials and literary editions. The Handbook describes a written Bahdini norm in Arabic script alongside the Latin-script Hawar norm; a difference in alphabet is not, by itself, a difference in spoken language.',
          'Weşanxaneya Spîrêz li Dihokê pirtûkên zarokan, berhemên hînkirinê û berhemên edebî bi Behdînî weşandin. Pirtûk norma nivîskî ya Behdînî bi tîpên erebî li kêleka norma Hawarê ya bi tîpên latînî dide nasîn. Cudahiya alfabeyê bi tena serê xwe ne cudahiya zimanê axaftinê ye.',
          'دەزگای چاپەمەنیی سپیرێز لە دهۆک کتێبی منداڵان، کەرەستەی فێرکاری و بەرهەمی ئەدەبی بە بادینی بڵاو کردەوە. کتێبەکە باسی شێوەی نووسراوی بادینی بە پیتی عەرەبی لە تەنیشت شێوەی هاوار بە پیتی لاتینی دەکات؛ جیاوازیی ئەلفوبێ بە تەنیا بە مانای جیاوازیی زمانی ئاخاوتن نییە.',
        ),
        evidence: [{ chapter: 2, pages: [19, 19] }, { chapter: 17, pages: [489, 489] }],
      },
    ],
    related: ['erbil', 'diyarbakir', 'damascus'],
  },
  {
    id: 'erbil',
    kind: 'place',
    world: 'geography',
    title: tr('Erbil', 'Hewlêr', 'هەولێر'),
    aliases: ['Arbil', 'Erbil', 'Hewlêr', 'هەولێر', 'أربيل'],
    intro: tr(
      'In an Erbil word list, water ends in w; in a tale collected in the city, so does the word for name. The list and the tale catch Hewlêr speech doing two different things.',
      'Di lîsteya peyvên Hewlêrê de peyva avê bi w diqede; di çîrokeke ku li bajêr hatiye berhevkirin de peyva nav jî wisa ye. Lîste û çîrok axaftina Hewlêrê di du rewşên cuda de nîşan didin.',
      'لە لیستێکی وشەی هەولێردا وشەی «ئاو» بە \u2066w\u2069 کۆتایی دێت؛ لە چیرۆکێکیش کە لە هەمان شار تۆمار کراوە وشەی «ناو» هەر بەو دەنگە کۆتایی دێت. لیست و چیرۆک دوو شێوازی بەکارهێنانی ئاخاوتنی هەولێر نیشان دەدەن.',
    ),
    chapters: [3, 8, 17],
    claims: [
      {
        id: 'water', kind: 'observation',
        text: tr(
          'Two speakers supplied the Erbil list, where “water” is transcribed aw, beside av in the Duhok sample. Sanandaj also has aw in the same comparison, so the final w makes a good link between the two Central Kurdish samples, not a way to identify Erbil by itself.',
          'Peyvên lîsteya Hewlêrê ji du axêveran hatine berhevkirin. Peyva avê li Hewlêrê wek aw û di nimûneya Dihokê de wek av hatiye nivîsîn. Di heman berawirdê de li Sineyê jî aw heye; w ya dawî her du nimûneyên Kurdiya Navendî bi hev ve girê dide, lê bi tena xwe nîşana Hewlêrê nîne.',
          'لیستەکەی هەولێر لە دوو ئاخێوەرەوە کۆکراوەتەوە. وشەی «ئاو» لەو لیستەدا بە \u2066aw\u2069 و لە نموونەی دهۆکدا بە \u2066av\u2069 تۆمار کراوە. لە هەمان بەراورددا سنەش \u2066aw\u2069ی هەیە؛ کەواتە \u2066w\u2069ی کۆتایی خاڵی هاوبەشی هەردوو نموونەی کوردیی ناوەندییە، نە نیشانەی تایبەتی هەولێر.',
        ),
        evidence: [{ chapter: 2, pages: [41, 41] }, { chapter: 3, pages: [75, 77] }],
      },
      {
        id: 'house', kind: 'observation',
        text: tr(
          'For “home”, Öpengin gives Erbil mar beside mał elsewhere in Central Kurdish. The r here is a quick tap of the tongue; ł marks a dark l. The contrast concerns a sound away from the beginning of the word, not every l in the dialect.',
          'Ji bo wateya “mal”, Öpengin mar a Hewlêrê li kêleka mał a devokên din ên Kurdiya Navendî dide. Di vir de r bi lêdaneke sivik a serê zimên derdikeve û ł nîşana l-ya stûr e. Ev cudahî ji bo dengê ku ne li destpêka peyvê ye derbasdar e, ne ji bo her l-yekê.',
          '\u2066Öpengin\u2069 بۆ مانای «ماڵ»، لە هەولێر \u2066mar\u2069 و لە شێوەزارەکانی دیکەی کوردیی ناوەندی \u2066mał\u2069 دەهێنێتەوە. \u2066r\u2069 لێرەدا بە یەک لێدانی خێرای سەر زمان دەردەچێت و \u2066ł\u2069 نیشانەی «ڵ»ی قەڵەوە. لە شێوەزاری هەولێریدا «ر»ی یەک‌لێدان لەو شوێنانە دێت کە لە شێوەزارەکانی دیکەی کوردیی ناوەندیدا «ڵ» لە شوێنێکی جگە لە سەرەتای وشە دێت.',
        ),
        evidence: [{ chapter: 3, pages: [51, 51] }, { chapter: 3, pages: [54, 54] }],
      },
      {
        id: 'three-sons', kind: 'observation',
        text: tr(
          'In Shérzad Khan and Shimuluzar, a king’s three sons are introduced one by one. The repeated naw=î gives “his name” inside a sentence, not as a word-list prompt. MacKenzie collected this telling in Erbil in 1958; the Handbook retranscribes it and marks the attached pronoun with an equals sign.',
          'Di Shérzad Khan and Shimuluzar de sê kurên padîşa yek bi yek tên nasandin. Forma naw=î ku dubare dibe di nava hevokê de tê wateya “navê wî”, ne wek bersiva pirseke lîsteya peyvan. MacKenzie ev vegotin di 1958an de li Hewlêrê berhev kir; pirtûkê ew ji nû ve nivîsandiye û cînavê pêvekirî bi nîşana wekheviyê veqetandiye.',
          'لە \u2066Shérzad Khan and Shimuluzar\u2069 سێ کوڕی پاشایەک یەک بە یەک دەناسێنرێن. \u2066naw=î\u2069 کە دووبارە دەبێتەوە، لە ناو ڕستەدا بە مانای «ناوی ئەو»ە، نەک وەڵامی پرسیارێکی لیستی وشە. \u2066MacKenzie\u2069 ئەم گێڕانەوەیەی لە ١٩٥٨ لە هەولێر کۆ کردەوە؛ کتێبەکە بە شێوازێکی دیکە دەینووسێتەوە و جێناوە لکێنراوەکە بە نیشانەی یەکسانی جیا دەکاتەوە.',
        ),
        evidence: [{ chapter: 3, pages: [79, 79] }],
      },
    ],
    related: ['duhok', 'sanandaj', 'sulaymaniyah'],
  },
  {
    id: 'sanandaj',
    kind: 'place',
    world: 'geography',
    title: tr('Sanandaj', 'Sine', 'سنە'),
    aliases: ['Sanandaj', 'Sine', 'Sinê', 'سنە', 'سنندج'],
    intro: tr(
      'In Sanandaj, even the word for a chick can send a reader beyond a standard Sorani grammar. In a separate recording, a speaker remembers how houses were built, in the city’s Jewish Neo-Aramaic.',
      'Li Sineyê, heta peyva ji bo cûcikê jî dikare xwendevan ji çarçoveya rêzimana soraniya standard derxe. Di tomareke din de, axêverek bi aramîya nû ya Cihûyên Sineyê bi bîr tîne ku mal çawa dihatin avakirin.',
      'لە سنەدا تەنانەت وشەیەک بۆ جوجکیش دەکرێت خوێنەر لە چوارچێوەی ڕێزمانی سۆرانیی ستاندارد تێپەڕێنێت. لە تۆمارێکی جیاوازدا ئاخێوەرێک بە ئارامیی نوێی جوولەکەکانی شارەکە باسی ئەوە دەکاتەوە کە چۆن ماڵەکان دروست دەکران.',
    ),
    chapters: [3, 4, 14],
    claims: [
      {
        id: 'rounded-vowel', kind: 'observation',
        text: tr(
          'Öpengin uses cücik “chick” to show the vowel ü [y], made with the tongue forward and the lips rounded. The Sanandaj/Erdelani and Germiyani descriptions both have this vowel. It sits outside the eight-vowel set the chapter identifies across Central Kurdish, so it need not appear in a standard inventory.',
          'Öpengin bi mînaka cücik “çêlika mirîşkê” dengdêra ü [y] nîşan dide: ziman ber bi pêş ve ye û lêv girover dibin. Ev dengdêr hem di danasîna devoka Sineyê ya Erdelanî de hem jî di ya Germiyanî de heye. Ew ne yek ji heşt dengdêrên hevpar ên Kurdiya Navendî ye; lewma di lîsteyeke standard de mecbûr nîne ku hebe.',
          '\u2066Öpengin\u2069 بە وشەی \u2066cücik\u2069 «جوجک» بزوێنی \u2066ü [y]\u2069 نیشان دەدات: زمان بەرەو پێشەوەیە و لێوەکان بازنەیی دەبن. ئەم بزوێنە هەم لە وەسفی شێوەزاری سنە، واتە ئەردەڵانی، هەیە و هەم لە گەرمیانیدا. ئەمە یەکێک نییە لە هەشت بزوێنە هاوبەشەکەی کوردیی ناوەندی، بۆیە پێویست ناکات لە لیستێکی ستاندارددا هەبێت.',
        ),
        evidence: [{ chapter: 3, pages: [53, 54] }],
      },
      {
        id: 'participle', kind: 'observation',
        text: tr(
          'The ending -ig, used to make a past participle, links Erdelani and some Germiyani forms to neighbouring Southern Kurdish varieties. In Öpengin’s comparison, Erbil instead has -î. Shared endings help locate a connection, but this one does not turn Sanandaj’s Central Kurdish sample into Southern Kurdish.',
          'Paşgira -ig ya ku forma partîsîpa dema borî çêdike, Erdelanî û hin formên Germiyanî bi devokên Kurdiya Başûr ên cîran ve girê dide. Di berawirda Öpengin de li Hewlêrê -î heye. Paşgirên hevpar nêzîkbûnekê nîşan didin, lê ji ber vê yekê nimûneya Kurdiya Navendî ya Sineyê nabe Kurdiya Başûr.',
          'پاشگری \u2066-ig\u2069 بۆ دروستکردنی شێوەیەکی کردار بە کار دێت کە بە «پارتیسیپی ڕابردوو» ناسراوە. ئەم پاشگرە ئەردەڵانی و هەندێک شێوەی گەرمیانی بە شێوەزارە دراوسێکانی کوردیی باشوورییەوە دەبەستێتەوە. لە بەراوردەکەی \u2066Öpengin\u2069دا هەولێر لە جێی ئەوە \u2066-î\u2069ی هەیە. پاشگری هاوبەش نزیکی نیشان دەدات، بەڵام نموونەکەی سنە هەر بە کوردیی ناوەندی دەمێنێتەوە.',
        ),
        evidence: [{ chapter: 3, pages: [52, 52] }],
      },
      {
        id: 'houses', kind: 'observation',
        text: tr(
          'Yeskel Paz recalls willow laid across roofs and mud mixed with straw in a recording archived at Cambridge. It was made in Israel, in the Jewish Neo-Aramaic of Sanandaj. This is testimony carried away from the city, not a sample of Kurdish or of the Christian Neo-Aramaic once spoken there.',
          'Yeskel Paz di tomareke ku li Cambridgeê tê parastin de behsa darên bîyê yên li ser banan û heriya bi kayê re tevlihevkirî dike. Ev tomar bi aramîya nû ya Cihûyên Sineyê ye. Ev bîranîneke ji Sineyê ye ku li Îsraîlê hatiye tomarkirin, ne nimûneyeke kurdî an aramîya nû ya Xirîstiyanên bajêr.',
          'لە تۆمارێک کە لە کامبریج پارێزراوە، \u2066Yeskel Paz\u2069 باسی داری بید دەکات کە لەسەر بان ڕیزیان دەکرد و گڵ کە لەگەڵ کا تێکەڵیان دەکرد. تۆمارەکە لە ئیسرائیل بە ئارامیی نوێی جوولەکەکانی سنە گیراوە. ئەمە یادەوەرییەکی لە شارەکەوە هەڵگیراوە، نە نموونەی کوردییە و نە نموونەی ئارامیی نوێی مەسیحییەکانی شارەکە.',
        ),
        evidence: [
          { author: 'Yeskel Paz', title: 'Sanandaj, Jewish: Houses', locator: '0:00', url: 'https://nena.ames.cam.ac.uk/audio/341/' },
          { author: 'Geoffrey Khan', title: 'The Jewish Neo-Aramaic Dialect of Sanandaj', locator: '25–35', url: 'https://www.gorgiaspress.com/the-jewish-neo-aramaic-dialect-of-sanandaj' },
        ],
      },
    ],
    related: ['erbil', 'sulaymaniyah', 'language-contact'],
  },
  {
    id: 'diyarbakir',
    kind: 'place',
    world: 'geography',
    title: tr('Diyarbakır', 'Amed', 'ئامەد'),
    aliases: ['Diyarbakır', 'Diyarbakir', 'Dîyarbekir', 'Amed', 'ئامەد', 'دیاربەکر'],
    intro: tr(
      'The “Diyarbakir” column in the Handbook leads to a speaker from Bismil, not to the city centre. In the city itself, a meeting about municipal terminology offers a different kind of evidence: work on written Zazaki.',
      'Stûna “Diyarbakir” a pirtûkê me dibe cem axêverekî ji Bismilê, ne navenda bajêr. Lê di nav bajêr de, civîneke li ser ferhengoka şaredariyê delîleke din dide me: xebata li ser zazakiya nivîskî.',
      'ستوونی «\u2066Diyarbakir\u2069» لە کتێبەکەدا دەمانگەیەنێتە ئاخێوەرێکی خەڵکی بیسمیل، نەک ناوەندی شار. لە خودی شارەکەدا کۆبوونەوەیەک لەسەر زاراوەکانی شارەوانی بەڵگەیەکی جیاواز دەخاتە بەردەست: کارکردن لەسەر زازاکیی نووسراو.',
    ),
    chapters: [2, 6, 16, 17],
    claims: [
      {
        id: 'bismil', kind: 'limit',
        text: tr(
          'Öpengin and Haig took the “Diyarbakir” forms from one 28-year-old man from Bismil district in Diyarbakır Province. He gave win for plural “you”; the Duhok speaker gave hîn. The column heading makes the comparison easy to scan, but the speaker’s locality is the more precise label.',
          'Formên stûna “Diyarbakir” ji aliyê Öpengin û Haig ve ji mêrekî 28-salî yê ji navçeya Bismilê, li parêzgeha Amedê, hatine berhevkirin. Wî ji bo cînava kesê duyem ê pirjimar win got; axêvera Dihokê hîn got. Sernavê stûnê berawirdê hêsan dike, lê navê devera axêver hûrtir e.',
          '\u2066Öpengin\u2069 و \u2066Haig\u2069 وشەکانی ستوونی «\u2066Diyarbakir\u2069»یان لە پیاوێکی ٢٨ ساڵەی خەڵکی قەزای بیسمیل لە پارێزگای ئامەد وەرگرتووە. ئەو بۆ جێناوی کەسی دووەمی کۆ «ئێوە» \u2066win\u2069ی گوتووە و ئاخێوەرەکەی دهۆک \u2066hîn\u2069ی گوتووە. ناونیشانی ستوونەکە بەراوردکردن ئاسان دەکات، بەڵام ناوی شوێنی ئاخێوەرەکە وردترە.',
        ),
        evidence: [{ chapter: 2, pages: [40, 40] }],
      },
      {
        id: 'swim', kind: 'observation',
        text: tr(
          'Both speakers gave av for “water”, but they did not give the same expression for “swim”: the Bismil list has avjenî kirin, and the Duhok list has melevanî kirin. Agreement on a noun does not predict which expression a speaker will use for the activity.',
          'Her du axêveran av got, lê ji bo kiryara avjeniyê heman biwêj bi kar neanîn: di lîsteya Bismilê de avjenî kirin û di ya Dihokê de melevanî kirin heye. Ku navdêrek hevpar be, nayê wê wateyê ku biwêja ji bo kiryarê jî dê yek be.',
          'هەردوو ئاخێوەر بۆ «ئاو» \u2066av\u2069یان گوتووە، بەڵام دەربڕینی «مەلەکردن» لە هەردوو لیستەکەدا یەک نییە: لە هی بیسمیلدا \u2066avjenî kirin\u2069 و لە هی دهۆکدا \u2066melevanî kirin\u2069 هاتووە. هاوبەشبوونی ناوێک نیشان نادات ئاخێوەر بۆ کردارەکە چ دەربڕینێک بە کار دەهێنێت.',
        ),
        evidence: [{ chapter: 2, pages: [40, 41] }],
      },
      {
        id: 'municipal-terms', kind: 'usage',
        text: tr(
          'In April 2026 the metropolitan municipality reported hosting the Vate Working Group to develop terms for municipal work in Kirmanjki (Zazaki). Writers and teachers came from several cities. The meeting documents an effort to build a public vocabulary, not how often residents use that vocabulary or what they speak at home.',
          'Di nîsana 2026an de Şaredariya Bajarê Mezin a Amedê ragihand ku wê mêvandariya Koma Xebatê ya Vateyê kiriye da bi kirmanckî (zazakî) ji bo karê şaredariyê terman amade bikin. Nivîskar û mamoste ji çend bajaran hatin. Civîn hewldana ji bo amadekirina termên karê şaredariyê nîşan dide, ne ku şêniyên bajêr çiqas van peyvan bi kar tînin an li malê bi çi zimanî diaxivin.',
          'لە نیسانی ٢٠٢٦دا شارەوانیی گەورەی ئامەد ڕایگەیاند کە میوانداریی گرووپی کاری واتەی کردووە بۆ دانانی زاراوەی کاری شارەوانی بە کرمانجکی (زازاکی). نووسەر و مامۆستا لە چەند شارێکەوە هاتن. کۆبوونەوەکە بەڵگەی هەوڵدانە بۆ دانانی زاراوە بۆ کاری گشتی، نە بەڵگەی ئەوەی دانیشتووان چەند ئەو زاراوانە بە کار دەهێنن یان لە ماڵەوە بە چی دەدوێن.',
        ),
        evidence: [{ author: 'Diyarbakır Metropolitan Municipality', title: 'Municipal terminology work continues in the Zazaki dialect', locator: '2026-04-25', url: 'https://www.diyarbakir.bel.tr/en/news/municipal-terminology-work-continues-in-the-zazaki-dialect' }],
      },
    ],
    related: ['duhok', 'sulaymaniyah', 'damascus'],
  },
  {
    id: 'sulaymaniyah',
    kind: 'place',
    world: 'geography',
    title: tr('Sulaymaniyah', 'Silêmanî', 'سلێمانی'),
    aliases: ['Sulaimani', 'Sulaymaniyah', 'Silêmanî', 'سلێمانی', 'السليمانية'],
    intro: tr(
      'A poet’s verse, a school grammar and a hand-operated press tell different parts of the story of written Sorani in Sulaymaniyah. They also show what a literary standard can leave out.',
      'Beytên helbestvanekî, rêzimaneke dibistanê û makîneyeke çapê ya bi dest beşên cuda yên çîroka soraniya nivîskî li Silêmaniyê vedibêjin. Her wiha nîşan didin ku standardeke edebî dikare çi li derve bihêle.',
      'شیعری شاعیرێک، ڕێزمانێکی قوتابخانە و چاپخانەیەکی دەستی، هەر یەکەیان بەشێکی جیاواز لە مێژووی سۆرانیی نووسراو لە سلێمانی دەگێڕنەوە. هەروەها نیشان دەدەن کە ستانداردێکی ئەدەبی دەکرێت چی لە خۆ نەگرێت.',
    ),
    chapters: [3, 17, 25],
    claims: [
      {
        id: 'baban-poets', kind: 'observation',
        text: tr(
          'In the later Baban period, Nalî, Salim and Kurdî made verse in the local variety, drawing on Gorani and Persian expressions. Sulaymaniyah speech later provided the basis for standard Central Kurdish, but the poetry shows that this written tradition was never simply a transcription of one way of speaking.',
          'Di dawiya serdema Babanan de Nalî, Salim û Kurdî bi devoka herêmê helbest nivîsîn û ji biwêjên goranî û farisî sûd wergirtin. Piştre axaftina Silêmaniyê bû bingeha Kurdiya Navendî ya standard, lê helbest nîşan dide ku ev kevneşopiya nivîskî ne tenê tomarkirina yek awayê axaftinê bû.',
          'لە کۆتایی سەردەمی باباندا، نالی و سالم و کوردی بە شێوەزاری ناوچەکە شیعریان دەنووسی و سوودیان لە دەربڕینە گۆرانی و فارسییەکان دەبینی. دواتر ئاخاوتنی سلێمانی بووە بناغەی کوردیی ناوەندیی ستاندارد، بەڵام ئەو شیعرانە نیشان دەدەن کە ئەم نەریتە نووسراوە تەنیا تۆمارکردنی یەک شێوازی ئاخاوتن نەبوو.',
        ),
        evidence: [{ chapter: 17, pages: [484, 484] }, { chapter: 3, pages: [50, 51] }],
      },
      {
        id: 'government-press', kind: 'observation',
        text: tr(
          'The government press set up in Sulaymaniyah in 1920 was a hand-operated letterpress. It printed books and weeklies; for a time it was even moved out of the city to the caves at Jasna. A growing printed language still depended on a machine that had to be moved, repaired and supplied.',
          'Çapxaneya hikûmetê ku di 1920an de li Silêmaniyê hat vekirin, bi makîneyeke destî dixebitî ku ji ser tîpên bilindkirî çap dikir. Pirtûk û heftename çap dikirin; demekê heta makîne ji bajêr birin şikeftên Jasna. Zimanê çapkirî berfireh dibû, lê hîn jî girêdayî makîneyeke bû ku diviya bihata veguhastin, tamîrkirin û pêdiviyên wê bên peydakirin.',
          'چاپخانەی حکومەت کە لە ١٩٢٠ لە سلێمانی دامەزرا، ئامێرێکی چاپی هەبوو کە بە دەست کار دەکرا و لەسەر پیتە بەرزکراوەکانەوە چاپی دەکرد. کتێب و هەفتەنامەی چاپ دەکرد؛ تەنانەت بۆ ماوەیەک لە شارەکەوە گواسترایەوە بۆ ئەشکەوتەکانی جاسنە. زمانی چاپ هەرچەندە گەشەی دەکرد، هێشتا بەو ئامێرەوە بەستراو بوو کە دەبوو بیگوازنەوە، چاکی بکەنەوە و کەرەستەی بۆ دابین بکەن.',
        ),
        evidence: [
          { chapter: 17, pages: [484, 484] },
          { author: 'Amir Hassanpour', title: 'Printing in Iraq: The 1920-58 Period', locator: '§ A', url: printing },
        ],
      },
      {
        id: 'school-grammars', kind: 'interpretation',
        text: tr(
          'Sa‘id Sidqi’s 1928 grammar, Muxteser serf û nehwî kurdî, had government backing. Tawfiq Wahby proposed a spelling further from established Arabic conventions; his grammar was not adopted for schools, yet his modified Arabic script gained ground among writers. The classroom decision and the choices of authors did not coincide.',
          'Rêzimana Sa‘id Sidqi ya 1928an, Muxteser serf û nehwî kurdî, piştgiriya hikûmetê girtibû. Tawfiq Wahby rastnivîsîneke dûrtir ji rêbaza adetî ya erebî pêşniyar kir. Rêzimana wî ji bo dibistanan nehat pejirandin, lê rastnivîsa wî ya bi alfabeya erebî, ku wî li gorî kurdî saz kiribû, hêdî hêdî di nav nivîskaran de bêtir dihat bikaranîn. Biryarên dibistanê û hilbijartinên nivîskaran yek nebûn.',
          'ڕێزمانەکەی \u2066Sa‘id Sidqi\u2069 لە ١٩٢٨، \u2066Muxteser serf û nehwî kurdî\u2069، پشتگیریی حکومەتی هەبوو. \u2066Tawfiq Wahby\u2069 ڕێنووسێکی پێشنیار کرد کە لە نەریتی نووسینی عەرەبی دوورتر بوو؛ ڕێزمانەکەی بۆ قوتابخانەکان وەرنەگیرا، بەڵام ڕێنووسە دەستکاریکراوەکەی بە ئەلفوبێی عەرەبی وردەوردە لەنێو نووسەراندا زیاتر بە کار هات. بڕیاری قوتابخانە و هەڵبژاردنی نووسەران یەکیان نەگرتەوە.',
        ),
        evidence: [{ chapter: 17, pages: [484, 485] }],
      },
      {
        id: 'jiyan-press', kind: 'usage',
        text: tr(
          'Pîremerd’s Jiyan Press began operating in 1937. Alongside short fiction, it brought readers Sorani translations of poets such as Mewlewi, whose verse was originally in Gorani. Finding a poem in Sorani print therefore tells us something about how it circulated, not necessarily what language it was composed in.',
          'Çapxaneya Jiyan a Pîremerd di 1937an de dest bi kar kir. Li kêleka çîrokên kurt, çapxaneyê wergerên bi soranî yên helbestên bi goranî yên Mewlewi û helbestvanên din gihandin xwendevanan. Ji ber vê yekê helbesteke bi soranî çapkirî li ser awayê belavbûna wê tiştekî dibêje, lê ne her tim li ser zimanê ku pê hatiye nivîsîn.',
          'چاپخانەی ژیانی پیرەمێرد لە ١٩٣٧ دەستی بە کار کرد. لەگەڵ چیرۆکی کورتدا، وەرگێڕانی سۆرانیی شیعری شاعیرانی وەک مەولەوی، کە بە گۆرانی هۆنرابوونەوە، گەیاندە خوێنەران. کەواتە چاپی شیعرێک بە سۆرانی شتێک لەبارەی چۆنیەتیی بڵاوبوونەوەی دەڵێت، بەڵام هەمیشە زمانی سەرەتایی شیعرەکە دیاری ناکات.',
        ),
        evidence: [
          { chapter: 17, pages: [486, 486] },
          { author: 'Amir Hassanpour', title: 'Printing in Iraq: The 1920-58 Period', locator: '§ C', url: printing },
        ],
      },
    ],
    related: ['erbil', 'sanandaj', 'diyarbakir'],
  },
  {
    id: 'damascus',
    kind: 'place',
    world: 'geography',
    title: tr('Damascus', 'Şam', 'دیمەشق'),
    aliases: ['Damascus', 'Şam', 'شام', 'دیمەشق', 'دمشق'],
    intro: tr(
      'A reader opening Hawar in Damascus in 1932 could find Kurmanji in two scripts in one issue. The magazine made the alphabet something readers could see in use, not just a list of letters.',
      'Xwendevanekî ku di 1932an de li Şamê Hawar vedikir, di heman hejmarê de Kurmancî bi du alfabetan didît. Kovarê alfabe ne tenê wek lîsteyeke tîpan, lê di nav nivîsê de nîşanî xwendevanan da.',
      'خوێنەرێک کە لە ١٩٣٢ لە دیمەشق گۆڤاری هاواری دەکردەوە، لە هەمان ژمارەدا کورمانجیی بە دوو ئەلفوبێ دەبینی. خوێنەران ئەلفوبێیان لە ناو دەقدا دەبینی، نەک تەنیا لە لیستی پیتەکاندا.',
    ),
    chapters: [2, 16, 25],
    claims: [
      {
        id: 'two-scripts', kind: 'observation',
        text: tr(
          'Hawar began publication in Damascus in May 1932 under the French Mandate. Its first 23 issues printed Kurdish in both Arabic-based and Latin-based scripts; from issue 24 in April 1934, the Kurdish text was in Latin script only. That change dates a decision by one magazine, not the end of Arabic-script Kurmanji.',
          'Hawar di gulana 1932an de li Şamê, di dema Mandaya Fransayê de, dest bi weşanê kir. Di 23 hejmarên pêşîn de kurdî bi tîpên erebî û latînî hat çapkirin; ji hejmara 24an, di nîsana 1934an de, metna kurdî tenê bi tîpên latînî hat çapkirin. Ev tarîxa biryara kovarekê ye, ne dawiya Kurmanciya bi tîpên erebî.',
          'گۆڤاری هاوار لە ئایاری ١٩٣٢ لە دیمەشق، لە سەردەمی قەیومیەتی فەرەنسا، دەستی بە بڵاوکردنەوە کرد. لە ٢٣ ژمارەی یەکەمدا کوردی بە پیتی عەرەبی و لاتینی چاپ کرا؛ لە ژمارەی ٢٤ەوە لە نیسانی ١٩٣٤ دەقی کوردی تەنیا بە پیتی لاتینی چاپ کرا. ئەمە بەرواری بڕیاری گۆڤارێکە، نە کۆتایی کورمانجیی نووسراو بە پیتی عەرەبی.',
        ),
        evidence: [{ chapter: 16, pages: [469, 469] }, { chapter: 2, pages: [19, 19] }],
      },
      {
        id: 'alphabet-and-speech', kind: 'limit',
        text: tr(
          'The Hawar alphabet has 31 letters. It does not mark the puff of air that distinguishes aspirated from unaspirated consonants in some Kurmanji words. Akin gives pʰar “share” and par “last year”: the raised h belongs to the sound notation, not to the magazine’s alphabet.',
          'Di alfabeya Hawarê de 31 tîp hene. Ew pifa ku di hin peyvên Kurmancî de dengên bi pif ji yên bê pif cuda dike, nîşan nade. Akin pʰar “para kesekî” û par “sala borî” wek mînak dide: h-ya biçûk a li jor nîşana dengê ye, ne tîpeke alfabeya kovarê.',
          'ئەلفوبێی هاوار ٣١ پیتی هەیە. ئەو دەمەهەوایە نانیشانێت کە لە هەندێک وشەی کورمانجیدا دەنگە نەبزوێنە هەوادارەکان لە بێ‌هەواکان جیا دەکاتەوە. \u2066Akin\u2069 نموونەی \u2066pʰar\u2069 «بەش» و \u2066par\u2069 «ساڵی پار» دەهێنێتەوە: \u2066h\u2069ی بەرزکراوە نیشانەی تۆمارکردنی دەنگە، نە پیتێک لە ئەلفوبێی گۆڤارەکە.',
        ),
        evidence: [{ chapter: 16, pages: [470, 471] }],
      },
      {
        id: 'notice-from-yerevan', kind: 'observation',
        text: tr(
          'The eighth issue carried a piece by Herekol Azizan about Yerevan’s Rya T’eze. Exeter’s Special Collections reproduces the clipping alongside the newspaper’s early history. The item shows that the Damascus editors took notice of another Kurmanji press; it does not mean the two publications used the same Latin alphabet.',
          'Di hejmara heştem de nivîseke Herekol Azizan li ser Rya T’eze ya Rewanê derket. Koleksiyonên Taybet ên Exeterê wê perçeya kovarê li kêleka dîroka destpêka rojnameyê nîşan didin. Nivîs nîşan dide ku edîtorên li Şamê ji weşaneke din a Kurmancî haydar bûn; ev nayê wê wateyê ku her du weşanan heman alfabeya latînî bi kar dianîn.',
          'لە ژمارەی هەشتەمدا نووسینێکی \u2066Herekol Azizan\u2069 لەبارەی ڕۆژنامەی \u2066Rya T’eze\u2069ی یێرەڤان بڵاو کرایەوە. کۆکراوە تایبەتەکانی ئێکسەتەر وێنەی ئەو بڕگەیە لە تەنیشت مێژووی سەرەتای ڕۆژنامەکە دادەنێن. بڕگەکە نیشان دەدات دەستەی نووسەرانی دیمەشق ئاگاداری چاپەمەنییەکی دیکەی کورمانجی بوون، نەک ئەوەی هەردووکیان هەمان ئەلفوبێی لاتینییان بە کار هێناوە.',
        ),
        evidence: [
          { author: 'University of Exeter Special Collections', title: 'Rya T’eze and the Kurds in Armenia', locator: '1930–1937 · Hawar № 8', url: exeter },
          { chapter: 16, pages: [469, 470] },
        ],
      },
    ],
    related: ['yerevan', 'duhok', 'hawar'],
  },
  {
    id: 'yerevan',
    kind: 'place',
    world: 'geography',
    title: tr('Yerevan', 'Rewan', 'یێرەڤان'),
    aliases: ['Erivan', 'Yerevan', 'Rewan', 'یێرەڤان', 'Երևան'],
    intro: tr(
      'Two front pages from Yerevan carry the same newspaper’s name in different alphabets. The city’s radio archive preserves another side of Kurdish public life: voices and instruments recorded for broadcast.',
      'Du rûpelên pêşîn ji Rewanê navê heman rojnameyê bi du alfabetên cuda nîşan didin. Arşîva radyoya bajêr aliyekî din ê jiyana giştî ya kurdî diparêze: deng û amûrên muzîkê ku ji bo weşanê hatine tomarkirin.',
      'دوو بەرگی ڕۆژنامە لە یێرەڤان ناوی هەمان ڕۆژنامە بە دوو ئەلفوبێی جیاواز نیشان دەدەن. ئەرشیفی ڕادیۆی شارەکە لایەنێکی دیکەی ژیانی گشتیی کوردی پاراستووە: دەنگ و سازەکانی مۆسیقا کە بۆ پەخش تۆمار کراون.',
    ),
    chapters: [2, 16, 18, 27],
    claims: [
      {
        id: 'first-front-page', kind: 'observation',
        text: tr(
          'The first issue of Rya T’eze appeared on 25 March 1930. Its front page sets Kurmanji in the Latin-based alphabet developed by Erebê Şemo and Isaac Marogulov, next to a portrait of Lenin. The alphabet and the portrait record two things at once: Kurdish publishing and its Soviet institutional setting.',
          'Hejmara yekem a Rya T’eze di 25ê adara 1930an de derket. Li rûpela pêşîn, Kurmancî bi alfabeya latînî ya ku Erebê Şemo û Isaac Marogulov pêş xistibûn, li kêleka wêneyê Lenîn hatiye çapkirin. Alfabe û wêne bi hev re hem weşana kurdî hem jî çarçoveya sazûmanî ya Sovyetê nîşan didin.',
          'یەکەم ژمارەی \u2066Rya T’eze\u2069 لە ٢٥ی ئاداری ١٩٣٠ بڵاو کرایەوە. لە بەرگەکەیدا کورمانجی بە ئەلفوبێیەکی بنەما لاتینی کە \u2066Erebê Şemo\u2069 و \u2066Isaac Marogulov\u2069 پەرەیان پێ دابوو، لە تەنیشت وێنەی لێنین چاپ کراوە. ئەلفوبێ و وێنەکە هەردووکیان پێکەوە چاپەمەنیی کوردی و چوارچێوەی دامەزراوەیی سۆڤیەت نیشان دەدەن.',
        ),
        evidence: [
          { author: 'University of Exeter Special Collections', title: 'Rya T’eze and the Kurds in Armenia', locator: '№ 1 · 1930-03-25', url: exeter },
          { chapter: 16, pages: [469, 469] },
        ],
      },
      {
        id: 'return-in-cyrillic', kind: 'observation',
        text: tr(
          'When Rya T’eze returned on 1 February 1955, its masthead was printed in Cyrillic, and its Kurmanji used the Cyrillic-based alphabet devised by Heciyê Cindî. The two front pages show what was in use on those dates; they cannot tell us when individual readers learned the new letters.',
          'Dema Rya T’eze di 1ê sibata 1955an de dîsa derket, navê rojnameyê bi tîpên kîrîlî hatibû çapkirin û Kurmanciya wê bi alfabeya kîrîlî ya ku Heciyê Cindî amade kiribû dihat nivîsîn. Her du rûpel nîşan didin ku di wan tarîxan de kîjan alfabe dihat bikaranîn, lê ne ku xwendevan kengî tîpên nû hîn bûn.',
          'کاتێک \u2066Rya T’eze\u2069 لە ١ی شوباتی ١٩٥٥ دووبارە دەرچووەوە، ناوی ڕۆژنامەکە بە سیریلیک چاپ کرا و کورمانجیی ڕۆژنامەکە بە ئەلفوبێ سیریلیکییەکەی \u2066Heciyê Cindî\u2069 دەنووسرا. هەردوو بەرگەکە نیشان دەدەن لەو بەروارانەدا کام ئەلفوبێ بە کار دەهات، بەڵام نایسەلمێنن هەر خوێنەرێک کەی فێری پیتە نوێیەکان بووە.',
        ),
        evidence: [{ author: 'University of Exeter Special Collections', title: 'Rya T’eze and the Kurds in Armenia', locator: '№ 1 (613) · 1955-02-01', url: exeter }],
      },
      {
        id: 'radio-archive', kind: 'observation',
        text: tr(
          'The public-radio archive brings together the bilûr playing of Egîdê Cimo and Kurdish song performances by Karapetê Xaço, among many others. Its “Yazidi and Kurdish” collection documents a broadcast repertoire: the instruments and singers it preserves are not a survey of how everyone in Yerevan spoke.',
          'Di arşîva radyoya giştî de, di nav gelek tomarên din de, bilûra Egîdê Cimo û stranên kurdî bi dengê Karapetê Xaço hene. Koleksiyona “Yazidi and Kurdish” repertûara radyoyê nîşan dide: saz û dengbêjên ku li wir hatine parastin nîşan nadin ku hemû şêniyên Rewanê çawa diaxivîn.',
          'لە ئەرشیفی ڕادیۆی گشتیدا، لەنێو زۆر تۆماری دیکەدا، دەنگی بلووری \u2066Egîdê Cimo\u2069 و گۆرانیی کوردی بە دەنگی \u2066Karapetê Xaço\u2069 پارێزراون. کۆکراوەی «\u2066Yazidi and Kurdish\u2069» مۆسیقای تۆمارکراو بۆ پەخشە کوردییەکانی ڕادیۆکە نیشان دەدات؛ ساز و گۆرانیبێژە تۆمارکراوەکان توێژینەوەیەک نین لەسەر شێوازی ئاخاوتنی هەموو دانیشتووانی یێرەڤان.',
        ),
        evidence: [{ author: 'Public Radio of Armenia', title: 'Yazidi and Kurdish', locator: '1952–1985', url: 'https://armradioarchive.am/en/genres/kurdish-and-yazidi' }],
      },
    ],
    related: ['damascus', 'hawar', 'diaspora', 'armenian-contact'],
  },
] satisfies Dossier[];
