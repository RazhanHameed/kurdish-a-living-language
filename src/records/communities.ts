import { tr, type Dossier } from '../data/schema';

export default [
  {
    id: 'diaspora',
    kind: 'community',
    world: 'geography',
    title: tr('Kurdish in diaspora', 'Kurdî li diyasporayê', 'کوردی لە دیاسپۆرا'),
    intro: tr(
      'A magazine can gather readers who would never share a street. Kurdish in diaspora takes shape in such meeting places, from the printed page to an online group.',
      'Kovar dikare xwendevanên ku tu carî li heman kolanê najîn li hev bicivîne. Kurdî li diyasporayê li cihên hevdîtinê yên bi vî rengî, ji rûpela çapkirî heta koma serhêl, şekil digire.',
      'گۆڤارێک دەتوانێت خوێنەرانی لە شوێنی جیاواز لە دەوری یەک کۆ بکاتەوە. کوردی لە دیاسپۆرا لە شوێنی لەم جۆرەدا شێوە دەگرێت، لە لاپەڕەی چاپکراوەوە تا گرووپێکی سەرهێڵ.',
    ),
    aliases: ['Kurdish diaspora', 'Diyasporaya kurdî', 'دیاسپۆرای کوردی'],
    chapters: [2, 16, 23],
    claims: [
      {
        id: 'beyond-the-core', kind: 'observation',
        text: tr(
          'A map of Kurmanji has room for long-established communities in southwestern Armenia and enclaves in Khorasan as well as a large diaspora in Western Europe. The same variety label connects these places; it does not give them a common migration history.',
          'Li ser nexşeya Kurmancî, cih ji civakên kevnar ên başûrê rojavayê Ermenîstanê, ji deverên Kurmancîaxêv ên Xorasanê û ji diyasporayeke mezin li Ewropaya Rojava re heye. Navê heman cureyê zimanî van cihan bi hev ve girê dide, lê dîroka koça wan ne yek e.',
          'لە نەخشەی کورمانجیدا، جێگا بۆ کۆمەڵگە دێرینەکانی باشووری ڕۆژاوای ئەرمەنستان و ناوچە کورمانجی‌ئاخێوەکانی خوراسان هەیە، هەروەها بۆ دیاسپۆرایەکی گەورە لە ئەورووپای ڕۆژاوا. هەموو ئەم شوێنانە لە ناوی یەک شێوەی زماندا هاوبەشن، بەڵام مێژووی کۆچیان یەک نییە.',
        ),
        evidence: [{ chapter: 2, pages: [17, 18] }],
      },
      {
        id: 'magazine', kind: 'usage',
        text: tr(
          'In Sweden, a federation of Kurdish associations began publishing Berbang in 1982. In Clémence Scalbert-Yücel’s account, the magazine had sections in Kurmanji, Zazaki and Sorani: belonging to the same readership did not require reading the same section.',
          'Li Swêdê federasyoneke komeleyên kurd di sala 1982an de dest bi weşandina Berbang kir. Li gorî lêkolîna Clémence Scalbert-Yücel, beşên kovarê bi Kurmancî, Zazakî û Soranî bûn: xwendevanên heman kovarê ne mecbûr bûn ku heman beşê bixwînin.',
          'لە سوید، فیدراسیۆنێکی کۆمەڵە کوردییەکان لە ساڵی ١٩٨٢ دەستی کرد بە بڵاوکردنەوەی ⁦Berbang⁩. بەگوێرەی توێژینەوەکەی ⁦Clémence Scalbert-Yücel⁩، گۆڤارەکە بەشی کورمانجی، زازاکی و سۆرانیی هەبوو: خوێنەرانی هەمان گۆڤار پێویست نەبوو هەمان بەش بخوێننەوە.',
        ),
        evidence: [{ author: 'Clémence Scalbert-Yücel', title: 'La diaspora kurde en Suède. Conservation, production et diffusion d’un savoir linguistique', locator: '2006 · ¶ 6', url: 'https://journals.openedition.org/ejts/771' }],
      },
      {
        id: 'census-category', kind: 'limit',
        text: tr(
          'The 2021 census in England and Wales counted Kurdish among the main languages reported by usual residents aged three and over. That category leaves out people who use Kurdish but report another main language. It neither counts everyone who identifies as Kurdish nor measures how fluently people speak it.',
          'Di serjimêriya Îngilistan û Gallerê ya sala 2021ê de, Kurdî yek ji zimanên sereke bû ku kesên ku bi gelemperî li wir dijîn û sê salî an mezintir in ragihandin. Kesên ku Kurdî bi kar tînin lê zimanekî din wek zimanê sereke qeyd dikin, li vê kategoriyê nayên jimartin. Ev kategorî ne jimara hemû kesên ku xwe Kurd dizanin dide, ne jî diyar dike ku xelk çiqasî bi rehetî Kurdî diaxivin.',
          'لە سەرژمێریی ساڵی ٢٠٢١ی ئینگلتەرا و وێڵزدا، کوردی یەکێک بوو لەو زمانانەی کە ئەوانەی بە شێوەی ئاسایی لەوێ دەژین و تەمەنیان سێ ساڵ یان زیاترە وەک زمانی سەرەکیی خۆیان دیارییان کرد. ئەم پۆلە ئەوانە ناگرێتەوە کە کوردی بەکار دەهێنن، بەڵام زمانێکی دیکە بە زمانی سەرەکیی خۆیان دەزانن. نە ژمارەی هەموو ئەوانە دەدات کە خۆیان بە کورد دەزانن، نە ئاستی ڕەوانیی قسەکردن بە کوردی دەپێوێت.',
        ),
        evidence: [{ author: 'Office for National Statistics', title: 'Main language (detailed)', locator: 'TS024 · 2021-03-21', url: 'https://www.ons.gov.uk/datasets/TS024/editions/2021/versions/3?showAll=main_language_detailed' }],
      },
      {
        id: 'online-neighbours', kind: 'usage',
        text: tr(
          'In a study published in 2022, Agnes Grond found that some Facebook groups linked to Şexbizinî let dispersed members share news of weddings and births; others made room for learning to write the variety. The groups show two uses of online space, not how often families spoke Şexbizinî at home.',
          'Di lêkolîneke ku di sala 2022an de hate weşandin de, Agnes Grond dît ku hin komên Facebookê yên girêdayî Şexbizinî rê didan endamên li cihên cuda ku nûçeyên dawet û jidayikbûnê parve bikin. Hin komên din cih ji fêrbûna nivîsandina vê şêwaza kurdî re vedikirin. Ev kom du awayên bikaranîna cihê serhêl nîşan didin, ne ku malbat li malê çend caran bi Şexbizinî diaxivîn.',
          'لە توێژینەوەیەکدا کە لە ٢٠٢٢ بڵاو کرایەوە، ⁦Agnes Grond⁩ بینیی هەندێک گرووپی فەیسبووک کە بە ⁦Şexbizinî⁩ـەوە پەیوەندیدار بوون، ڕێگایان دەدا ئەندامانی دانیشتووی شوێنە جیاوازەکان هەواڵی هاوسەرگیری و لەدایکبوون بڵاو بکەنەوە. هەندێک گرووپی دیکە جێگایان بۆ فێربوونی نووسین بەو شێوەیەی کوردی خۆش کردبوو. ئەمانە دوو جۆری بەکارهێنانی بۆشایی سەرهێڵ نیشان دەدەن، نە ئەوەی خێزانەکان لە ماڵەوە چەند جار بەو شێوەیە قسەیان دەکرد.',
        ),
        evidence: [{ author: 'Agnes Grond', title: 'Community-Based Online Language Teaching as an “Act of Linguistic Citizenship”', locator: '2022 · 18–19', url: 'https://edoc.hu-berlin.de/server/api/core/bitstreams/63e2e93f-ed02-49e8-877d-c7cd57ba914f/content' }],
      },
    ],
    related: ['sweden', 'multilingual-childhood', 'digital-kurdish'],
  },
  {
    id: 'heritage-education',
    kind: 'concept',
    world: 'culture',
    title: tr('Learning the Kurdish of home', 'Fêrbûna kurdiya malê', 'فێربوونی کوردیی ماڵەوە'),
    intro: tr(
      'The first Kurdish book a learner opens may use a different script or variety from the one they know. A heritage classroom has to make room for what learners already bring, as well as for what they came to learn.',
      'Dibe ku pirtûka kurdî ya yekem a ku xwendekarek vedike bi alfabeyekî an bi şêwazeke kurdî ya ji ya ku ew dizane cuda be. Di dersa zimanê mîrasê de hem ji zanîna ku xwendekar bi xwe re tînin hem ji ya ku hatine fêr bibin re divê cih hebe.',
      'لەوانەیە یەکەم کتێبی کوردی کە فێرخوازێک دەیکاتەوە، بە ئەلفوبێ یان شێوەیەکی کوردیی جیاواز لەوە نووسرابێت کە ئەو دەیناسێت. پۆلی زمانی میرات دەبێ جێگا بکاتەوە هەم بۆ ئەوەی فێرخوازەکان لەگەڵ خۆیان دەیهێنن، هەم بۆ ئەوەی هاتوون فێری ببن.',
    ),
    aliases: ['Kurdish heritage language', 'Zimanê mîrasê', 'زمانی میرات'],
    chapters: [20, 23, 24],
    claims: [
      {
        id: 'teacher-voices', kind: 'limit',
        text: tr(
          'In May and June 2021, the Handbook team gathered accounts from 39 Kurdish heritage-language teachers and interviewed 27 of them. Teachers recruited through colleagues could describe how they kept classes going; their accounts cannot tell us what share of children could attend one.',
          'Di Gulan û Hezîrana 2021ê de, tîma destpirtûkê bersivên 39 mamosteyên kurdî wek zimanê mîrasê berhev kir û bi 27 ji wan re hevpeyvîn kir. Mamosteyên ku bi rêya hevkarên xwe beşdar bûn dikaribûn vebêjin ka wan ders çawa domandin; bersivên wan nîşan nadin ku çend ji zarokan dikaribûn biçin dersekê.',
          'لە مانگەکانی ئایار و حوزەیرانی ٢٠٢١دا، تیمی کتێبە ڕێبەرەکە وەڵامی ٣٩ مامۆستای کوردی وەک زمانی میراتی کۆ کردەوە و لەگەڵ ٢٧ کەسیان چاوپێکەوتنی کرد. ئەو مامۆستایانەی بە ناساندنی هاوکارەکانیان بەشدار بوون، دەیانتوانی باسی چۆنیەتی بەردەوامکردنی وانەکان بکەن؛ بەڵام لە وەڵامەکانیانەوە نازانین چەند لە منداڵان دەیانتوانی بەشداری وانەیەک بکەن.',
        ),
        evidence: [{ chapter: 23, pages: [601, 602] }],
      },
      {
        id: 'two-classrooms', kind: 'interpretation',
        text: tr(
          'Two teachers interviewed in Canada drew different conclusions from the variety in their classrooms. One saw a common written standard as important to teaching; the other taught Central Kurdish in its Arabic-based script and reported a good rapport with her pupils, regardless of the script normally used to write their standard variety of Kurdish. Neither account settles the question for every class.',
          'Du mamosteyên ku li Kanadayê bi wan re hevpeyvîn hat kirin, li ser cihêrengiya di polên xwe de gihîştin encamên cuda. Yekê standardeke hevpar a nivîskî ji bo hînkirinê girîng didît; ya din Kurdiya Navîn bi alfabeya xwe ya li ser bingeha erebî hîn dikir û digot ku têkiliya wê bi şagirtên xwe re baş bû, alfabeya ku standarda şêwaza kurdî ya wan pê tê nivîsîn çi be jî. Tu yek ji van ezmûnan bersivekê ji bo hemû polan nade.',
          'دوو مامۆستا کە لە کەنەدا چاوپێکەوتنیان لەگەڵ کرا، لە فرەچەشنیی پۆلەکانیان ئەنجامی جیاوازیان وەرگرت. یەکێکیان پێی وابوو ستانداردێکی نووسینی هاوبەش بۆ وانەوتنەوە گرنگە؛ ئەوی دیکە وانەی کوردیی ناوەندی بە ئەلفوبێی لەسەر بنەمای عەرەبی دەوتەوە و دەیگوت پەیوەندیی باشی لەگەڵ قوتابییەکانی هەبوو، جا شێوەی ستانداردی کوردیی ئەوان بە ئاسایی بە هەر ئەلفوبێیەک بنووسرێت. ئەزموونی هیچ کامیان وەڵامێک بۆ هەموو پۆلەکان نادات.',
        ),
        evidence: [{ chapter: 23, pages: [605, 605] }],
      },
      {
        id: 'berlin-timetable', kind: 'observation',
        text: tr(
          'Yekmal started a Kurdish class at a primary school in 2017. In September 2019, the Berlin Senate reported state-run Kurdish lessons at two primary schools initially; it later reported that five primary schools had set up Kurdish learning groups over the 2019/20 school year. In Şerif Derince’s account, lessons mostly took place after regular classes, competing with activities such as music and sport. The study describes the launch and its constraints, not today’s school timetable.',
          'Yekmalê di sala 2017an de li dibistaneke seretayî dest bi dersa Kurdî kir. Di Îlona 2019an de Senatoya Berlînê ragihand ku dersên Kurdî yên ku dewletê saz kiribûn di destpêkê de li du dibistanên seretayî bûn. Senatoyê paşê ragihand ku di sala xwendinê ya 2019–2020an de li pênc dibistanên seretayî komên fêrbûna Kurdî hatin avakirin. Li gorî Şerif Derince, ders bi piranî piştî dersên asayî bûn û bi çalakiyên wek muzîk û werzîşê re dikeftin heman demê. Lêkolîn destpêk û astengên wê vedibêje, ne bernameya dersên îro.',
          'یەکماڵ لە ساڵی ٢٠١٧دا لە قوتابخانەیەکی سەرەتایی دەستی بە وانەی کوردی کرد. لە ئەیلوولی ٢٠١٩دا، سەنای بەرلین ڕایگەیاند کە وانەکانی کوردی بە بەڕێوەبردنی دەوڵەت لە سەرەتادا لە دوو قوتابخانەی سەرەتایی بوون. سەنا دواتر ڕایگەیاند کە لە ساڵی خوێندنی ⁦٢٠١٩–٢٠٢٠⁩دا لە پێنج قوتابخانەی سەرەتایی گرووپی فێربوونی کوردی پێکهێنران. بەگوێرەی ⁦Şerif Derince⁩، زۆربەی وانەکان دوای وانە ئاساییەکان بوون و کاتەکەیان لەگەڵ چالاکییەکانی وەک میوزیک و وەرزش دەکەوتە یەک. توێژینەوەکە باسی دەستپێک و بەربەستەکانی ئەو کاتە دەکات، نە خشتەی وانەکانی ئەمڕۆ.',
        ),
        evidence: [
          { author: 'Şerif Derince', title: 'Great Expectations, Trivialised Gains: a Critical Enquiry into Kurdish Heritage Language Teaching in Berlin', locator: '2025 · “Inauguration of the Lessons” / “Challenges and Limitations”', url: 'https://brill.com/display/book/9789004726253/BP000010.xml' },
          { author: 'Senatsverwaltung für Bildung, Jugend und Familie', title: 'Maßnahmen zur Förderung der Mehrsprachigkeit in Kitas und Schulen', locator: '2019-09-04 · 2', url: 'https://www.parlament-berlin.de/ados/18/BildJugFam/vorgang/bjf18-0253-017-v.pdf#page=2' },
          { author: 'Senatsverwaltung für Bildung, Jugend und Familie', title: 'Erstsprachlicher Unterricht: Fokus staatenlose Sprachen', locator: '2024-06-03 · 6', url: 'https://pardok.parlament-berlin.de/starweb/adis/citat/VT/19/SchrAnfr/S19-19153.pdf#page=6' },
        ],
      },
    ],
    related: ['diaspora', 'sweden', 'multilingual-childhood', 'language-rights'],
  },
  {
    id: 'digital-kurdish',
    kind: 'concept',
    world: 'writing',
    title: tr('When machines read and hear Kurdish', 'Dema makîne Kurdî dixwînin û dibihîzin', 'کاتێک ئامێر کوردی دەخوێنێتەوە و دەیبیستێت'),
    intro: tr(
      'A page of Kurdish can look right and still turn into garbled text when copied. What a tool can read or hear depends on how its data were made and whose Kurdish they capture.',
      'Dibe ku rûpeleke kurdî rast xuya bike, lê nivîsa wê bi kopîkirinê tevlihev bibe. Tiştê ku amûrek dikare bixwîne an bibihîze, girêdayî awayê amadekirina daneyan e û girêdayî wê yekê ye ku kurdiya kê di wan daneyan de heye.',
      'لاپەڕەیەکی کوردی دەکرێت بە ڕواڵەت دروست بێت، بەڵام بە کۆپیکردن دەقەکەی تێک بچێت. ئەوەی ئامرازێک دەتوانێت بیخوێنێتەوە یان بیبیستێت، بەوە بەستراوەتەوە کە داتاکانی چۆن ئامادە کراون و کوردیی کێیان تێدایە.',
    ),
    aliases: ['Kurdish corpora', 'Speech recognition', 'Korpusa kurdî', 'کۆرپەسی کوردی', 'ناسینەوەی وتار'],
    chapters: [3, 21, 22],
    claims: [
      {
        id: 'legacy-fonts', kind: 'observation',
        text: tr(
          'Older documents set in Ali fonts can display the intended Kurdish letters yet yield unusable text when extracted from a PDF. Hassani identifies this as a problem for building searchable collections. It is a quirk of particular fonts and encodings, not a limitation of Arabic-based writing.',
          'Belgeyên kevntir ên ku bi fontên Ali hatine amadekirin dikarin tîpên kurdî rast nîşan bidin, lê dema nivîs ji pelê PDF tê derxistin, dibe ku êdî neyê bikaranîn. Hassani vê yekê wek astengekê li pêş berhevokên lêgerînbar nîşan dide. Pirsgirêk ji hin font û kodkirinan tê, ne ji nivîsa li ser bingeha alfabeya erebî.',
          'بەڵگە کۆنترەکان کە بە فۆنتەکانی ⁦Ali⁩ ئامادە کراون، دەکرێت پیتە کوردییەکان بە دروستی نیشان بدەن، بەڵام دەقەکە کاتێک لە پەڕگەی ⁦PDF⁩ دەردەهێنرێت، لەوانەیە بەکار نەیەت. حەسەنی ئەمە وەک بەربەستێک بۆ دروستکردنی کۆمەڵە دەقێکی گەڕان‌تێکراو دەستنیشان دەکات. کێشەکە لە هەندێک فۆنت و کۆدکردندایە، نە لە نووسینی لەسەر بنەمای ئەلفوبێی عەرەبی.',
        ),
        evidence: [{ chapter: 22, pages: [592, 593] }],
      },
      {
        id: 'dialogue-on-screen', kind: 'observation',
        text: tr(
          'For CORDI, a 2024 study, volunteers transcribed Central Kurdish dialogue from films and television. The result included more than 64 hours from Sulaymaniyah but less than half an hour from Sardasht. It makes regional speech searchable, but screen dialogue and such uneven coverage cannot stand in for everyday conversation everywhere.',
          'Ji bo CORDI, lêkolîneke sala 2024an, dilxwazan axaftinên bi Kurdiya Navîn ên fîlm û rêzefîlman nivîsandin. Di berhevokê de ji Silêmaniyê zêdetirî 64 saet, lê ji Serdeştê kêmtirî nîv saet hebû. Di axaftinên deveran de lêgerîn gengaz dibe, lê dîyalogên ekranê û ev belavbûna newekhev nikarin cihê axaftina rojane ya her deverê bigirin.',
          'بۆ توێژینەوەی ⁦CORDI⁩ لە ٢٠٢٤دا، خۆبەخشان گفتوگۆی فیلم و زنجیرە تەلەڤیزیۆنییەکانیان بە کوردیی ناوەندی نووسییەوە. ئەنجامەکە زیاتر لە ٦٤ کاتژمێر لە سلێمانی، بەڵام کەمتر لە نیو کاتژمێر لە سەردەشتی تێدا بوو. کۆرپەسەکە گەڕان بەدوای وتەی ناوچەیی ئاسان دەکات، بەڵام گفتوگۆی فیلم و دابەشبوونی نایەکسانی داتاکە جێگای قسەوباسی ڕۆژانەی هەموو شوێنێک ناگرنەوە.',
        ),
        evidence: [{ author: 'Sina Ahmadi, Daban Q. Jaff, Md Mahfuz Ibn Alam & Antonios Anastasopoulos', title: 'Language and Speech Technology for Central Kurdish Varieties', locator: '2024 · § 3.2–3.5 · 10035–10037', url: 'https://aclanthology.org/2024.lrec-main.877.pdf' }],
      },
      {
        id: 'badini-benchmark', kind: 'limit',
        text: tr(
          'A July 2026 study paired 5,224 recordings from 45 Badini speakers with written text. Even the best speech recognizer tested made about 55 word edits for every 100 reference words. That score describes this test of sentences read aloud, not the accuracy of all Kurdish dictation tools.',
          'Di lêkolîneke Tîrmeha 2026an de, 5.224 tomarên dengî yên 45 axêverên Behdînî bi nivîsên wan re hatin cotkirin. Di derketina baştirîn amûra naskirina axaftinê ya ku hat ceribandin de jî, ji bo her 100 peyvên nivîsa bingehê nêzîkî 55 sererastkirinên peyvan pêwîst bûn. Ev encam ji ceribandina hevokên bi dengê bilind hatine xwendin tê; ew nîşan nade ku hemû amûrên veguhastina axaftina kurdî bo nivîs çiqas rast in.',
          'توێژینەوەیەکی تەممووزی ٢٠٢٦، ٥٬٢٢٤ تۆماری دەنگیی ٤٥ ئاخێوەری بادینیی لەگەڵ دەقیان جووت کرد. تەنانەت لە بەرهەمی وردترین ئامێری تاقیکراوە بۆ ناسینەوەی قسەدا، بۆ هەر ١٠٠ وشەی دەقی بنەما نزیکەی ٥٥ دەستکاریی وشە پێویست بوو. ئەم ڕێژەیە ئەنجامی تاقیکردنەوە بەو ڕستانەیە کە بە دەنگ خوێندراونەتەوە، نە پێوانەی وردیی هەموو ئامرازەکانی گۆڕینی قسەی کوردی بۆ دەق.',
        ),
        evidence: [{ author: 'Mohammad Mohammadamini et al.', title: 'FLEURS-Badini: Translation and Recording FLEURS Dataset for Badini Variant of Northern Kurdish', locator: '2026-07 · §§ 2.2–2.4, 3.1 · 121–123', url: 'https://aclanthology.org/2026.iwslt-1.14.pdf' }],
      },
    ],
    related: ['diaspora', 'duhok', 'hawar'],
  },
  {
    id: 'sweden',
    kind: 'place',
    world: 'geography',
    title: tr('A place for Kurdish in Swedish schools', 'Cihê kurdî li dibistanên Swêdê', 'جێگای کوردی لە قوتابخانەکانی سوید'),
    intro: tr(
      'There is a difference between qualifying for a Kurdish lesson and sitting down for one. Swedish school records make that gap visible, and the history of teacher training shows some of the work behind each class.',
      'Cûdahî heye di navbera mafê beşdarbûna dersa kurdî û çûyîna wê dersê de. Qeydên dibistanên Swêdê vê cûdahiyê eşkere dikin; dîroka perwerdekirina mamosteyan jî nîşan dide ku li pişt her dersekê çi xebat heye.',
      'جیاوازی هەیە لە نێوان مافی بەشداری لە وانەی کوردی و ئامادەبوون لەو وانەیەدا. تۆمارەکانی قوتابخانەکانی سوید ئەم بۆشاییە دەردەخەن و مێژووی ڕاهێنانی مامۆستایان بەشێک لەو کارە نیشان دەدات کە لە پشتی هەر وانەیەکەوەیە.',
    ),
    aliases: ['Sweden', 'Swêd', 'سوید', 'modersmål'],
    chapters: [16, 23],
    claims: [
      {
        id: 'training-teachers', kind: 'observation',
        text: tr(
          'Stockholm’s teacher-training college had a first Kurdish cohort of 22 in 1984. Trainees studied both Kurmanji and Sorani and learned Latin, Arabic and Cyrillic alphabets as used for Kurdish. That curriculum shows what this cohort was preparing for, not how every school class was taught.',
          'Di sala 1984an de, li dibistana bilind a perwerdekirina mamosteyan li Stockholmê, di koma yekem a beşa Kurdî de 22 kes hebûn. Wan Kurmancî û Soranî xwendin û fêrî her sê alfabeyên ku ji bo Kurdî dihatin bikaranîn bûn: latînî, erebî û kîrîlî. Bernameya wan nîşan dide ku ew ji bo çi dihatin amadekirin, ne ku ders li her polê çawa dihat dayîn.',
          'لە ساڵی ١٩٨٤دا لە کۆلێژی ڕاهێنانی مامۆستایان لە ستۆکهۆڵم، یەکەم دەستەی بەشی کوردی ٢٢ کەس بوون. هەم کورمانجی و هەم سۆرانییان خوێند و فێری سێ ئەلفوبێ بوون بەو شێوەیەی بۆ کوردی بەکار دەهاتن: لاتینی، عەرەبی و سیریلیک. بەرنامەکە نیشان دەدات بۆ چی ئامادە دەکران، نە ئەوەی لە هەر پۆلێکدا وانە چۆن دەوترایەوە.',
        ),
        evidence: [{ author: 'Clémence Scalbert-Yücel', title: 'La diaspora kurde en Suède. Conservation, production et diffusion d’un savoir linguistique', locator: '2006 · ¶ 14', url: 'https://journals.openedition.org/ejts/771#tocto3n1' }],
      },
      {
        id: 'eligibility-and-attendance', kind: 'limit',
        text: tr(
          'In 2004, of 5,181 pupils eligible for Kurmanji lessons, 2,894 took part; for Sorani, 2,881 of 3,865 took part. Nearly the same number attended, but the pools of eligible pupils were different sizes. These figures are for grades one to nine, not a count of all Kurdish-speaking children in Sweden.',
          'Di sala 2004an de, ji 5.181 şagirtên ku mafê wan hebû beşdarî dersên Kurmancî bibin, 2.894 beşdar bûn; ji bo Soranî, 2.881 ji 3.865 şagirtan beşdar bûn. Jimarên beşdaran hema hema wek hev bûn, lê jimarên şagirtên xwedî maf cuda bûn. Ev hejmar ji bo polên yekê heta nehan in, ne jimara hemû zarokên kurdîaxêv ên li Swêdê.',
          'لە ٢٠٠٤دا، لە ٥٬١٨١ قوتابی کە مافی بەشداری لە وانەی کورمانجییان هەبوو، ٢٬٨٩٤ کەس بەشدار بوون؛ لە وانەی سۆرانییەکاندا، ٢٬٨٨١ کەس لە ٣٬٨٦٥ قوتابیی خاوەن ماف بەشدار بوون. ژمارەی بەشداران نزیکەی یەک بوو، بەڵام ژمارەی قوتابیانی خاوەن ماف جیاواز بوو. ئەمانە ئاماری پۆلی یەکەم تا نۆیەمن، نە ژمارەی هەموو منداڵە کوردی‌ئاخێوەکانی سوید.',
        ),
        evidence: [{ author: 'Clémence Scalbert-Yücel', title: 'La diaspora kurde en Suède. Conservation, production et diffusion d’un savoir linguistique', locator: '2006 · Tableau 1 · 2004', url: 'https://journals.openedition.org/ejts/771#tocto3n2' }],
      },
      {
        id: 'organising-tuition', kind: 'usage',
        text: tr(
          'Sweden’s November 2026 guidance for compulsory schools distinguishes eligibility from provision. To qualify initially under the ordinary rule, a pupil must have a guardian whose mother tongue is Kurdish, use Kurdish as their daily language of communication at home and have basic knowledge of Kurdish. Adopted pupils whose mother tongue is Kurdish qualify with basic knowledge of it, even if it is not their daily language of communication at home. The school provider must arrange tuition if at least five eligible pupils request it and a suitable teacher is available.',
          'Rêbera Swêdê ya Mijdara 2026an ji bo dibistanên perwerdehiya mecbûrî mafê beşdarbûnê ji peydakirina dersê cuda dike. Li gorî qaîdeya giştî, ji bo mafê beşdarbûnê di destpêkê de divê zimanê zikmakî yê yek ji weliyên şagirt Kurdî be, Kurdî zimanê axaftina rojane ya şagirt li malê be û şagirt Kurdî di asta bingehîn de bizane. Şagirtên ku bi qanûnî wek zarok hatine wergirtin, heke zimanê wan ê zikmakî Kurdî be û Kurdî di asta bingehîn de bizanin, mafê wan heye ku beşdarî dersê bibin, herçend Kurdî ne zimanê axaftina wan a rojane li malê be. Heke herî kêm pênc şagirtên xwedî maf dersê bixwazin û mamosteyekî guncaw hebe, divê saziya berpirsiyar a dibistanê dersê saz bike.',
          'ڕێنماییی تشرینی دووەمی ٢٠٢٦ی سوید بۆ قوتابخانەکانی خوێندنی ناچاری جیاوازی لە نێوان مافی بەشداری و دابینکردنی وانە دادەنێت. بەپێی ڕێسای گشتی، بۆ ئەوەی قوتابی لە سەرەتادا مافی بەشداریی هەبێت، دەبێ زمانی دایکیی یەکێک لە سەرپەرشتانی کوردی بێت، کوردی زمانی پەیوەندیی ڕۆژانەی قوتابی لە ماڵەوە بێت و زانیاریی بنەڕەتیی لە کوردیدا هەبێت. قوتابییانی بە فرزەندی وەرگیراو، ئەگەر زمانی دایکییان کوردی بێت و زانیاریی بنەڕەتییان لە کوردیدا هەبێت، مافی بەشداری لە وانەکەیان هەیە، تەنانەت ئەگەر کوردی زمانی پەیوەندیی ڕۆژانەیان لە ماڵەوە نەبێت. ئەگەر لانیکەم پێنج قوتابیی خاوەن ماف داوای وانەکە بکەن و مامۆستایەکی گونجاو هەبێت، لایەنی بەرپرسی قوتابخانە دەبێ وانەکە دابین بکات.',
        ),
        evidence: [{ author: 'Skolverket', title: 'Rätt till modersmålsundervisning', locator: '2026-11-16 · “Modersmålsundervisning i grundskolan och motsvarande skolformer”', url: 'https://www.skolverket.se/styrning-och-ansvar/regler-och-ansvar/ansvar-i-skolfragor/ratt-till-modersmalsundervisning#h-Modersmalsundervisningigrundskolanochmotsvarandeskolformer' }],
      },
    ],
    related: ['diaspora', 'heritage-education', 'language-rights'],
  },
  {
    id: 'multilingual-childhood',
    kind: 'concept',
    world: 'culture',
    title: tr('Growing up with several languages', 'Mezinbûn bi çend zimanan', 'گەورەبوون لەگەڵ چەند زمانێک'),
    intro: tr(
      'The language a child first writes in need not be the language they first told a story in. Nor does entering a new classroom erase what they know about telling one.',
      'Zimanê ku zarok cara yekem pê dinivîse ne hewce ye heman ziman be ku cara yekem pê çîrok gotiye. Ketina poleke nû jî zanîna wî ya çîrokgotinê ji holê ranake.',
      'پێویست ناکات ئەو زمانەی منداڵ یەکەم جار پێی دەنووسێت هەمان زمان بێت کە یەکەم جار چیرۆکی پێ گێڕاوەتەوە. چوونە ناو پۆلێکی نوێش شارەزاییی منداڵ لە چیرۆکگێڕانەوە ناسڕێتەوە.',
    ),
    aliases: ['Multilingual acquisition', 'Pirzimanî', 'فرەزمانی', 'فێربوونی زمان'],
    chapters: [14, 23, 24],
    claims: [
      {
        id: 'home-and-street', kind: 'observation',
        text: tr(
          'The Handbook illustrates an Anatolian setting where a child can speak Southern Kurdish Şêx Bizînî at home, hear Circassian nearby, encounter Kurmanji further afield and use Turkish at school. Each setting offers different chances to listen, speak or write; this is one possible childhood, not a typical timetable.',
          'Destpirtûk mînakekê ji Anatolyayê dide: zarokek dikare li malê bi Şêx Bizînî, şêwazeke Kurdiya Başûr, biaxive; li taxê Çerkezî bibihîze; li derveyî taxê rastî Kurmancî bê û li dibistanê Tirkî bi kar bîne. Her cih derfetên cuda yên guhdarîkirin, axaftin an nivîsandinê dide. Ev yek ji gelek awayên mezinbûnê ye, ne rêza ku hemû zarok pê mezin dibin.',
          'کتێبە ڕێبەرەکە نموونەیەک لە ئەنادۆڵ دەهێنێتەوە: منداڵێک لە ماڵەوە بە ⁦Şêx Bizînî⁩، شێوەیەکی کوردیی باشووری، قسە دەکات؛ لە گەڕەکەکەی چەرکەسی دەبیستێت؛ لە دەرەوەی گەڕەکەکە ڕووبەڕووی کورمانجی دەبێتەوە و لە قوتابخانە تورکی بەکار دەهێنێت. هەر شوێنێک دەرفەتی جیاواز بۆ گوێگرتن، قسەکردن یان نووسین دەدات. ئەمە یەکێکە لە شێوەکانی گەورەبوون، نە ڕێڕەوی هەموو منداڵان.',
        ),
        evidence: [{ chapter: 24, pages: [616, 616] }],
      },
      {
        id: 'reading-across-scripts', kind: 'observation',
        text: tr(
          'In one family studied, a mother who had never attended school drew on her experience reading religious texts in Arabic script to help her son begin reading and writing in Turkish, in Latin script. Having no school record was not the same as having no knowledge to pass on.',
          'Di yek ji malbatên lêkolînê de, dayikeke ku tu carî neçûbû dibistanê ji ezmûna xwendina metnên olî bi alfabeya erebî sûd wergirt da ku alîkariya kurê xwe bike dest bi xwendin û nivîsandinê bi Tirkî û bi alfabeya latînî bike. Ew neçûbû dibistanê, lê tiştên ku wê dikaribû bigihîne kurê xwe hebûn.',
          'لە یەکێک لەو خێزانانەی لێکۆڵینەوەیان لەسەر کرا، دایکێک کە هەرگیز نەچووبووە قوتابخانە، کەڵکی لە ئەزموونی خوێندنەوەی دەقە ئایینییەکان بە ئەلفوبێی عەرەبی وەرگرت تا یارمەتیی کوڕەکەی بدات دەست بە خوێندنەوە و نووسین بە تورکی و ئەلفوبێی لاتینی بکات. نەچوونە قوتابخانە بەو مانایە نەبوو کە ئەو هیچ زانیارییەکی بۆ گواستنەوە نەبێت.',
        ),
        evidence: [{ chapter: 24, pages: [621, 622] }],
      },
      {
        id: 'first-kurdish-writing', kind: 'usage',
        text: tr(
          'In an Istanbul study, first-graders writing Kurmanji for the first time drew on spelling they had learned in Turkish. The study reports the Turkish letter ğ used to write the consonant sequence at the start of Kurmanji xwe. This was a learner’s spelling strategy, not the standard spelling.',
          'Di lêkolîneke li Stenbolê de, şagirtên pola yekê dema cara yekem bi Kurmancî dinivîsandin, ji rastnivîsa tirkî ya ku fêr bûbûn sûd wergirtin. Li gorî lêkolînê, tîpa tirkî ğ ji bo nivîsandina du bêdengên li destpêka peyva kurmancî xwe hat bikaranîn. Ev rêya nivîsandina şagirtan bû, ne rastnivîsa standard.',
          'لە توێژینەوەیەکی ئیستانبوڵدا، قوتابیانی پۆلی یەکەم کە بۆ یەکەم جار بە کورمانجی دەیانووسی، سوودیان لە شێوازی نووسینی تورکی وەرگرت کە پێشتر فێری ببوون. توێژینەوەکە تۆماری کردووە کە پیتی تورکیی ⁦ğ⁩ بۆ نووسینی دوو نەبزوێنی سەرەتای وشەی کورمانجیی ⁦xwe⁩ بەکار هاتووە. ئەمە شێوازێکی نووسینی فێرخوازان بوو، نە ڕێنووسی ستاندارد.',
        ),
        evidence: [{ chapter: 24, pages: [622, 623] }],
      },
    ],
    related: ['diaspora', 'heritage-education', 'language-contact'],
  },
  {
    id: 'language-rights',
    kind: 'concept',
    world: 'history',
    title: tr('Language rights on paper and in practice', 'Mafên zimanî li ser kaxezê û di kiryarê de', 'مافە زمانییەکان لەسەر کاغەز و لە کردەوەدا'),
    intro: tr(
      'Look for Kurdish on a passport or in a school timetable. Each can show where a language has a public role, but neither speaks for every institution or every Kurdish variety.',
      'Li ser pasaportekê an di bernameya dersan de li Kurdî bigere. Her yek dikare nîşan bide ku Kurdî li ku derê xwedî roleke giştî ye, lê tu yek nikare li ser hemû sazî an hemû cureyên kurdî agahî bide.',
      'لەسەر پاسپۆرتێک یان لە خشتەی وانەکانی قوتابخانەیەکدا بەدوای کوردیدا بگەڕێ. هەر کامیان دەکرێت نیشان بدات کوردی لە کوێدا ڕۆڵێکی گشتی هەیە، بەڵام هیچ کامیان باسی هەموو دامەزراوەکان یان هەموو شێوەکانی کوردی ناکات.',
    ),
    aliases: ['Language policy', 'Siyaseta zimanî', 'سیاسەتی زمان'],
    chapters: [17, 18, 20],
    claims: [
      {
        id: 'article-four', kind: 'observation',
        text: tr(
          'Article 4 of Iraq’s 2005 Constitution names Arabic and Kurdish as official languages and lists settings such as the official gazette, courts, passports and banknotes. The list describes the scope of official recognition, not whether both languages are available in each office or on each document.',
          'Xala 4an a Destûra Iraqê ya sala 2005an Erebî û Kurdî wek zimanên fermî destnîşan dike û cihên bikaranîna wan, wek rojnameya fermî, dadgeh, pasaport û pereyên kaxez, rêz dike. Ev lîste çarçoveya naskirina fermî dide, lê nîşan nade ku her du ziman li her dezgehê an li ser her belgeyê hene.',
          'ماددەی ٤ی دەستووری ٢٠٠٥ی عێراق عەرەبی و کوردی وەک زمانی فەرمی دیاری دەکات و شوێنەکانی بەکارهێنانیان وەک ڕۆژنامەی فەرمی، دادگا، پاسپۆرت و پارەی کاغەزی دەژمێرێت. لیستەکە چوارچێوەی دانپێدانانی فەرمی دیاری دەکات، نە ئەوەی هەردوو زمان لە هەر فەرمانگەیەک یان لەسەر هەر بەڵگەنامەیەکدا بەردەستن.',
        ),
        evidence: [{ author: 'Republic of Iraq', title: 'The Permanent Constitution of the Republic of Iraq 2005', locator: '§ 4(1)–(3) · 3–4', url: 'https://peacemaker.un.org/sites/default/files/document/files/2022/07/iqiraqconstitutionenglish2005.pdf#page=3' }],
      },
      {
        id: 'local-working-language', kind: 'limit',
        text: tr(
          'The Iraqi Constitution says “Kurdish” without choosing a variety. The Handbook describes a more specific pattern in practice: Central Kurdish predominates, while Bahdini, a Northern Kurdish variety, serves as a working language in education, administration and media in Duhok province. The constitutional label does not predict local usage.',
          'Destûra Iraqê dibêje «Kurdî», bê ku şêwazekê bibijêre. Destpirtûk di kiryarê de rewşeke berbiçavtir vedibêje: Kurdiya Navîn serdest e, lê li parêzgeha Dihokê Behdînî, şêwazeke Kurdiya Bakur, di perwerde, rêvebirin û medyayê de wek zimanê kar tê bikaranîn. Navê di destûrê de bi serê xwe nîşan nade ku li her deverê kîjan Kurdî tê bikaranîn.',
          'دەستووری عێراق دەڵێت «کوردی»، بەبێ ئەوەی شێوەیەکی دیاری بکات. کتێبە ڕێبەرەکە وێنەیەکی وردتر لە بەکارهێنان دەدات: کوردیی ناوەندی زاڵە، بەڵام لە پارێزگای دهۆک بادینی، کە شێوەیەکە لە کوردیی باکووری، زمانی کارکردنە لە پەروەردە، کارگێڕی و میدیادا. تەنها ناوەکە لە دەستووردا نایڵێت لە هەر شوێنێک کام شێوەی کوردی بەکار دەهێنرێت.',
        ),
        evidence: [{ chapter: 18, pages: [500, 500] }],
      },
      {
        id: 'medium-or-subject', kind: 'interpretation',
        text: tr(
          'A college in Yerevan opened in 1931 with instruction in Kurdish. After a later interruption in Soviet Armenia, Kurdish returned to public schools in Kurdish areas as a two-hour weekly class. Both arrangements put Kurdish in education, but learning a language and learning other subjects through it are different opportunities.',
          'Di sala 1931ê de li Rewanê dibistaneke bilind vebû ku perwerde lê bi Kurdî bû. Piştî navbereke paşê li Ermenîstana Sovyetê, Kurdî wek derseke hefteyî ya du saetan vegeriya dibistanên dewletê yên li deverên kurdîaxêv. Di her du rewşan de Kurdî di perwerdehiyê de cih girt, lê fêrbûna zimanekî bi xwe û fêrbûna dersên din bi wî zimanî du derfetên cuda ne.',
          'لە ساڵی ١٩٣١دا لە یێرەڤان کۆلێژێک کرایەوە کە وانەکانی بە کوردی بوون. دواتر لە ئەرمەنستانی سۆڤیەت، دوای ماوەیەک پچڕان، کوردی وەک وانەیەکی دوو کاتژمێری لە هەفتەدا گەڕایەوە قوتابخانە حکومییەکانی ناوچە کوردی‌ئاخێوەکان. لە هەردوو حاڵەتدا کوردی لە پەروەردەدا جێگای هەبوو، بەڵام فێربوونی زمانێک و فێربوونی بابەتەکانی دیکە بەو زمانە دوو دەرفەتی جیاوازن.',
        ),
        evidence: [{ chapter: 20, pages: [544, 545] }],
      },
    ],
    related: ['duhok', 'heritage-education', 'sweden'],
  },
] satisfies Dossier[];
