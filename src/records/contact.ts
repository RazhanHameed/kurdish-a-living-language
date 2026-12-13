import { tr, type Dossier } from '../data/schema';

const ltr = (form: string) => `\u2066${form}\u2069`;

export default [
  {
    id: 'language-contact',
    kind: 'concept',
    world: 'geography',
    title: tr('What travels between languages', 'Di navbera zimanan de çi derbas dibe?', 'چی لە نێوان زمانەکاندا دەگوازرێتەوە؟'),
    intro: tr(
      'A word can cross into Kurdish while the sentence around it stays Kurdish. A sentence can also come to resemble one in a neighboring language without taking a single word from it.',
      'Peyvek dikare derbasî kurdî bibe, lê hevoka ku peyv tê de ye her kurdî bimîne. Hevokek jî dikare bi hevokeke zimanekî cîran re bişibe bêyî ku peyvekê jê deyn bike.',
      'وشەیەک دەکرێت بێتە ناو کوردی و ئەو ڕستەیەی تێیدایە هەر بە کوردی بمێنێتەوە. ڕستەیەکیش دەکرێت لە ڕستەیەکی زمانێکی دراوسێ بچێت، بێ ئەوەی تەنانەت یەک وشەشی لێ وەرگرتبێت.',
    ),
    aliases: ['borrowing', 'convergence', 'deynkirina peyvan', 'وەرگرتنی وشە'],
    chapters: [14, 12, 26],
    claims: [
      {
        id: 'finish', kind: 'observation',
        text: tr(
          'In Kurmanji, xelas kirin means ‘to finish something’; xelas bûn means ‘to come to an end’. The Arabic-derived part is xelas. Kurdish supplies the verbs kirin and bûn, and the same way of building a verb with ‘do’ or ‘become’ is found well beyond Kurdish.',
          'Di kurmancî de xelas kirin tê wateya ‘tiştekî bi dawî anîn’, xelas bûn jî tê wateya ‘bi dawî bûn’. Beşa ku ji erebî hatiye xelas e; lê kirin û bûn kurdî ne. Ev awayê çêkirina lêkeran bi ‘kirin’ an ‘bûn’ li gelek zimanên din jî heye.',
          `لە کورمانجیدا ${ltr('xelas kirin')} واتە «شتێک تەواوکردن» و ${ltr('xelas bûn')} واتە «تەواوبوون». بەشە عەرەبییەکە ${ltr('xelas')} ـە؛ کردارەکانی ${ltr('kirin')} و ${ltr('bûn')} کوردین. ئەم شێوازەی دروستکردنی کردار بە «کردن» یان «بوون» لە زۆر زمانی دیکەشدا هەیە.`,
        ),
        evidence: [{ chapter: 14, pages: [382, 383] }],
      },
      {
        id: 'parallel-pasts', kind: 'interpretation',
        text: tr(
          'For ‘I stood up and opened the door’, Kurmanji switches from ez to min; Jewish Neo-Aramaic of Saqqez changes the way ‘I’ is marked on the verb. Both distinguish the past intransitive ‘stood up’ from the past transitive ‘opened the door’. Their constructions have different historical sources, so the parallel alone cannot identify a donor.',
          'Di hevoka ‘Ez rabûm û min derî vekir’ de kurmancî ji ez derbasî min dibe. Di neo-aramîya Cihûyên Seqizê de, awayê nîşankirina ‘ez’ li ser lêkerê diguhere. Her du jî di dema borî de lêkera negerguhêz a di ‘ez rabûm’ de ji lêkera gerguhêz a di ‘min derî vekir’ de vediqetînin, lê avahiyên wan ji çavkaniyên dîrokî yên cuda tên. Tenê ev şibandin nabêje kî ji kê wergirtiye.',
          `لە ڕستەی «هەستام و دەرگاکەم کردەوە»دا کورمانجی لە ${ltr('ez')} دەگۆڕێت بۆ ${ltr('min')}؛ لە ئارامیی نوێی جوولەکەکانی سەقزدا شێوازی نیشاندانی «من» لەسەر کردار دەگۆڕێت. هەردووکیان لە کاتی ڕابردوودا کرداری تێنەپەڕی «هەستام» لە کرداری تێپەڕی «دەرگاکەم کردەوە» جیا دەکەنەوە، بەڵام ڕێچکەی مێژووییەکانیان جیاوازن. لەو لێکچوونە بە تەنیا نازانرێت کامیان لە کامیانەوە وەریگرتووە.`,
        ),
        evidence: [{ chapter: 14, pages: [383, 384] }],
      },
      {
        id: 'domari', kind: 'origin',
        text: tr(
          'Kurdish has lent words, too. Matras traces kur ‘son’ and bapir ‘grandfather’ in northern varieties of Domari to Kurdish. Domari is Indo-Aryan, not Iranian: the kinship terms tell us about contact between speakers, not how the two languages are classified.',
          'Kurdî jî peyv daye zimanên din. Matras kur «zarokê nêr» û bapir «bavê dê an bavê bav» di devokên bakur ên domarî de bi kurdî ve girê dide. Domarî zimanekî hindo-aryayî ye, ne îranî ye. Ev peyvên xizmtiyê nîşana têkiliya navbera axêveran in, ne delîla dabeşkirina her du zimanan in.',
          `کوردیش وشەی داوەتە زمانانی دیکە. ماتراس ${ltr('kur')} «کوڕ» و ${ltr('bapir')} «باپیر» لە شێوە باکوورییەکانی دۆماریدا بە کوردییەوە دەبەستێتەوە. دۆماری زمانێکی هیندۆئاریاییە، نە ئێرانی. ئەم وشانەی خزمێتییە نیشانەی پەیوەندیی نێوان ئاخێوەرانن، نە بەڵگەی پۆلێنکردنی هەردوو زمانەکە.`,
        ),
        evidence: [{ chapter: 14, pages: [388, 389] }],
      },
    ],
    related: ['persian-contact', 'arabic-contact', 'turkish-contact', 'armenian-contact', 'sound-change', 'qewl'],
  },
  {
    id: 'persian-contact',
    kind: 'concept',
    world: 'geography',
    title: tr('Kurdish and Persian: kin and neighbors', 'Kurdî û farisî: xizm û cîran', 'کوردی و فارسی: خزم و دراوسێ'),
    intro: tr(
      'A single final consonant can help distinguish a word passed down in Kurdish from one borrowed from Persian. More recent contact leaves traces in everything from the word for a ticket to the grammar of an imagined situation.',
      'Dengekî dawî dikare alîkar be ku em peyveke ku di kurdî de ji nifşekî derbasî nifşekî bûye ji peyveke deynkirî ya ji farisî veqetînin. Şopa têkiliyên nûtir ji peyva bilêtê heta rêzimana rewşên xeyalî tê dîtin.',
      'هەندێک جار تەنها یەک دەنگی کۆتایی یارمەتیمان دەدات وشەیەکی میراتیی کوردی لە وشەیەکی وەرگیراو لە فارسی جیا بکەینەوە. شوێنەواری پەیوەندیی نوێتر لە وشەی بلیتەوە تا ڕێزمانی دۆخێکی خەیاڵی دەبینرێت.',
    ),
    aliases: ['Persian', 'farisî', 'فارسی'],
    chapters: [12, 14],
    claims: [
      {
        id: 'final-d', kind: 'reconstruction',
        text: tr(
          'Ludwig Paul compares Kurdish āzā ‘brave’ with āzād ‘free’. In his account, āzā reflects the loss of final d in inherited vocabulary; āzād kept its d because it came in later from Persian. The meanings help distinguish the pair, but the sound pattern is the evidence for the order.',
          'Ludwig Paul āzā ‘wêrek’ û āzād ‘azad’ di kurdî de dide ber hev. Li gorî wî, di āzā de d ya dawî wek di peyvên mîratî de winda bûye; di āzād de maye, ji ber ku peyv paşê ji farisî hatiye. Wate her du peyvan ji hev vediqetîne, lê delîla rêza guherînan di dengan de ye.',
          `لودڤیگ پاول دوو وشەی کوردیی ${ltr('āzā')} «ئازا» و ${ltr('āzād')} «ئازاد» بەراورد دەکات. بە بۆچوونی ئەو، ${ltr('d')} ـی کۆتایی لە وشەی میراتیی ${ltr('āzā')} ـدا کەوتووە، بەڵام لە ${ltr('āzād')} ـدا ماوەتەوە، چونکە ئەم وشەیە دواتر لە فارسییەوە هاتووە. واتا جیاوازیی دوو وشەکە دەردەخات، بەڵام بەڵگەی ڕیزبەندیی گۆڕانەکان لە دەنگەکانەوە دێت.`,
        ),
        evidence: [{ chapter: 12, pages: [337, 337] }],
      },
      {
        id: 'ticket', kind: 'origin',
        text: tr(
          'In the samples from Iran, bilît means ‘ticket’. Matras treats it as an international word that reached Kurdish through Persian. The last leg of a word’s journey is not necessarily its starting point, and its presence here does not tell us what speakers elsewhere call a ticket.',
          'Di nimûneyên ji Îranê de bilît tê wateya ‘bilet’. Li gorî Matras, ev peyveke navneteweyî ye ku bi rêya farisî gihîştiye kurdî. Qonaxa dawî ya rêwîtiya peyvekê ne mecbûr e ku destpêka wê be. Hebûna wê li vir jî nîşan nade ku axêverên li deverên din çi dibêjin biletê.',
          `لە نموونەکانی ئێراندا ${ltr('bilît')} بە واتای «بلیت» دێت. ماتراس بە وشەیەکی نێودەوڵەتیی دەزانێت کە لە ڕێی فارسییەوە گەیشتووەتە کوردی. دوا قۆناغی گەشتی وشەیەک هەر سەرچاوەکەی نییە؛ بوونی لێرەش نایسەلمێنێت ئاخێوەرانی شوێنانی دیکە چی بە بلیت دەڵێن.`,
        ),
        evidence: [{ chapter: 14, pages: [394, 394] }],
      },
      {
        id: 'imagined-past', kind: 'interpretation',
        text: tr(
          'The Naqadeh example uses the imperfect de-m-zanî in the condition and ne-de-hat-im in the result. Translation: “If I’d known you weren’t coming, I wouldn’t have gone to the wedding either.” Rather than using a dedicated conditional form, the speaker uses the imperfect in both clauses, a pattern also found in Persian.',
          'Di nimûneya Nexedeyê de de-m-zanî di beşa şertê de û ne-de-hat-im di beşa encamê de ne. Werger: «Heke min zanîba ku tu nayî, ez jî nediçûm dawetê.» Li şûna formeke taybet a şertî, axêver di her du beşan de dema borî ya netemam bi kar tîne, wek ku di farisî de jî tê dîtin.',
          `لە نموونەکەی نەغەدەدا ${ltr('de-m-zanî')} لە بەشی مەرج و ${ltr('ne-de-hat-im')} لە بەشی ئەنجامدا هاتوون. وەرگێڕان: «ئەگەر بمزانیایە کە نایەیت، منیش نەدەچوومە ئاهەنگی زەماوەندەکە.» ئاخێوەر لە جیاتی شێوەیەکی تایبەتی مەرجی، لە هەردوو بەشدا ڕابردووی ناتەواو بەکار دەهێنێت؛ ئەم شێوازە لە فارسیداش هەیە.`,
        ),
        evidence: [{ chapter: 14, pages: [390, 390] }],
      },
    ],
    related: ['language-contact', 'sound-change', 'arabic-contact'],
  },
  {
    id: 'arabic-contact',
    kind: 'concept',
    world: 'geography',
    title: tr('Arabic contact: from the throat to the signboard', 'Têkiliya bi erebî re: ji qirikê heta tabelayê', 'پەیوەندی لەگەڵ عەرەبی: لە گەرووەوە تا تابلۆ'),
    intro: tr(
      'An Arabic-derived word can point to centuries of shared written vocabulary or to a conversation across the street. An inherited Kurdish word can contain a sound associated with language contact without revealing which language it first came from.',
      'Peyveke ku ji erebî tê dikare şopa sedsalên peyvên hevpar ên nivîskî an şopa axaftineke bi cîranê li aliyê din ê kolanê hilgire. Di peyveke mîratî ya kurdî de dikare dengekî bi têkiliyên zimanan ve girêdayî hebe, bê ku em bizanin ew deng di destpêkê de ji kîjan zimanî hatiye.',
      'وشەیەکی عەرەبی‌ڕەگ دەکرێت شوێنەواری چەند سەدە وشەی هاوبەشی نووسراو بێت، یان شوێنەواری گفتوگۆیەک لەوبەری شەقام. وشەیەکی میراتیی کوردیش دەکرێت دەنگێکی پەیوەست بە بەرکەوتنی زمانەکانی تێدا بێت، بێ ئەوەی دیار بێت ئەو دەنگە لە سەرەتادا لە کام زمانەوە هاتووە.',
    ),
    aliases: ['Arabic', 'erebî', 'عەرەبی'],
    chapters: [14, 8, 3],
    claims: [
      {
        id: 'routes', kind: 'origin',
        text: tr(
          'The word for ‘government’ appears as hukūmat in Öpengin’s Kurdish examples and hokūmat in Persian. The final t in both fits a shared older way of taking in Arabic vocabulary. Recognizing the Arabic source does not tell us whether this particular word came directly or through another language.',
          'Peyva ‘hikûmet’ di nimûneyên kurdî yên Öpengin de wek hukūmat, di farisî de wek hokūmat xuya dike. Di her duyan de t ya dawî bi awayekî kevn û hevpar ê wergirtina peyvên erebî re li hev tê. Zanîna ku peyv ji erebî tê têrê nake ku em bêjin rasterast hatiye an bi rêya zimanekî din.',
          `وشەی «حکومەت» لە نموونە کوردییەکانی ئۆپەنگیندا بە شێوەی ${ltr('hukūmat')} و لە فارسیدا بە شێوەی ${ltr('hokūmat')} دێت. ${ltr('t')} ـی کۆتایی لە هەردووکیاندا لەگەڵ شێوازێکی کۆن و هاوبەشی وەرگرتنی وشەی عەرەبی دەگونجێت. زانینی سەرچاوە عەرەبییەکە بەس نییە بۆ ئەوەی بزانین ئەم وشەیە ڕاستەوخۆ هاتووە یان بە ناوبژیوانیی زمانێکی دیکە.`,
        ),
        evidence: [
          { chapter: 14, pages: [385, 385] },
          { author: 'Ergin Öpengin', title: 'Kurdish', locator: '§3.4 · 476–477', url: 'https://doi.org/10.5281/zenodo.3744541' },
        ],
      },
      {
        id: 'eight', kind: 'observation',
        text: tr(
          'The Arabic-derived word ḥemam ‘bath’ retains [ħ], a consonant made deep in the throat. The same sound occurs in some Kurmanji pronunciations of the inherited numeral ‘eight’: ḥeşt alongside heşt. As Öpengin notes, retaining the sound in an Arabic-derived word does not establish which contact language first introduced it into Kurdish.',
          'Peyva ḥemam «cihê şûştinê», ku ji erebî tê, dengê [ħ] diparêze; ev deng li kûra qirikê tê çêkirin. Di hin devokên kurmancî de heman deng di hejmara mîratî ya ‘heşt’ê de jî heye: li kêleka heşt, ḥeşt jî tê gotin. Wek Öpengin dibêje, mayîna deng di peyveke ji erebî hatî de nîşan nade ku ew deng cara yekem ji kîjan zimanê cîran derbasî kurdî bûye.',
          `وشەی ${ltr('ḥemam')} «حەمام» کە ڕەگی عەرەبییە، دەنگی ${ltr('[ħ]')} دەپارێزێت؛ ئەم دەنگە لە قوڵایی گەروودا دروست دەبێت. هەمان دەنگ لە هەندێک شێوازی وتنی ژمارەی میراتیی «هەشت» لە کورمانجیدا هەیە: ${ltr('ḥeşt')} لە تەنیشت ${ltr('heşt')}. وەک ئۆپەنگین ئاماژەی پێ دەکات، مانەوەی دەنگەکە لە وشەیەکی عەرەبی‌ڕەگدا دیاری ناکات کە یەکەم جار لە کام زمانی دراوسێوە هاتووەتە ناو کوردی.`,
        ),
        evidence: [
          { chapter: 14, pages: [386, 386] },
          { author: 'Ergin Öpengin', title: 'Kurdish', locator: '§3.1 · 462–465', url: 'https://doi.org/10.5281/zenodo.3744541' },
        ],
      },
      {
        id: 'airport', kind: 'usage',
        text: tr(
          'On an airport sign in Erbil, the Sorani wording puts Hewlêr before ‘international’, in the same order as the Arabic name. Öpengin found that the inherited order, with the city name last, was still more common in his search. A sign can document a pattern without making it the norm.',
          'Li ser tabelayeke balafirgeha Hewlêrê, di nivîsa soranî de Hewlêr berî peyva ‘navneteweyî’ tê, bi heman rêza navê erebî. Di lêgerîna xwe de Öpengin dît ku rêza mîratî, ku navê bajêr di dawiyê de tê, hîn berbelavtir e. Tabela nîşan dide ku ev şêwaz hatiye bikaranîn, ne ku bûye rêzik.',
          'لە تابلۆیەکی فڕۆکەخانەی هەولێردا، لە نووسینە سۆرانییەکەدا «هەولێر» پێش «نێودەوڵەتی» دێت، بە هەمان ڕیزبەندیی ناوە عەرەبییەکە. ئۆپەنگین لە گەڕانەکەیدا بینی کە ڕیزبەندیی میراتی، کە ناوی شار لە کۆتاییدا دێت، هێشتا باوتر بوو. تابلۆیەک بەکارهێنانی شێوازێک دەسەلمێنێت، نە ئەوەی بووبێتە ڕێسا.',
        ),
        evidence: [{ author: 'Ergin Öpengin', title: 'Kurdish', locator: '§3.3 · 476 · (11)–(12)', url: 'https://doi.org/10.5281/zenodo.3744541' }],
      },
    ],
    related: ['language-contact', 'persian-contact', 'sound-change', 'qewl'],
  },
  {
    id: 'turkish-contact',
    kind: 'concept',
    world: 'geography',
    title: tr('Turkish inside a Kurmanji sentence', 'Tirkî di hevokeke kurmancî de', 'تورکی لە ناو ڕستەیەکی کورمانجیدا'),
    intro: tr(
      'A speaker in İmranlı talks about earning money with a verb built from two languages. A different kind of evidence comes from asking that speaker group to translate: the prompt itself can leave a trace.',
      'Axêverek li Îmranliyê dema qala pere qezenc kirinê dike lêkerekî ji du zimanan bi kar tîne. Dema ji axêveran tê xwestin ku hevokan wergerînin, cureyekî din ê delîlê derdikeve holê: hevoka ku ji wan re tê xwendin dikare şopa xwe bihêle.',
      'ئاخێوەرێکی ئیمرانلی کە باسی پەیداکردنی پارە دەکات، کردارێک بەکار دەهێنێت کە لە دوو زمان پێک هاتووە. داواکردنی وەرگێڕان لە ئاخێوەران بەڵگەیەکی دیکە دەخاتە ڕوو: خودی ئەو ڕستەیەی بۆیان دەخوێندرێتەوە دەکرێت شوێنەوارێک بەجێ بهێڵێت.',
    ),
    aliases: ['Turkish', 'tirkî', 'تورکی'],
    chapters: [14, 2, 16],
    claims: [
      {
        id: 'earn', kind: 'observation',
        text: tr(
          'In an İmranlı recording, qazanmîş di-kir is part of a second-person conditional: if you had worked hard, you’d have earned a lot of money. The Turkish-derived form keeps its ending, while Kurdish di-kir does the grammatical work. The combination is one documented way of fitting a Turkish verb into Kurmanji.',
          'Di tomareke Îmranliyê de qazanmîş di-kir di hevokeke şertî ya bi kesê duyem de tê: heke tu gelek bixebitîya, te dê gelek pere qezenc bikira. Forma ji tirkî hatiye, dawiya xwe diparêze; di-kir ya kurdî karê rêzimanî dike. Ev yek ji awayên tomarkirî ye ku lêkereke tirkî tê de bi kurmancî re li hev tê.',
          `لە تۆمارێکی ئیمرانلیدا ${ltr('qazanmîş di-kir')} لە ڕستەیەکی مەرجیدا هاتووە کە بە کەسی دووەمە: ئەگەر زۆر کارت کردبایە، پارەیەکی زۆرت پەیدا دەکرد. شێوە وەرگیراوە تورکییەکە پاشگرەکەی دەپارێزێت و ${ltr('di-kir')} ـی کوردی کارە ڕێزمانییەکە دەکات. ئەمە یەکێکە لە ڕێگا تۆمارکراوەکانی گونجاندنی کرداری تورکی لە کورمانجیدا.`,
        ),
        evidence: [{ chapter: 14, pages: [387, 387] }, { chapter: 14, pages: [393, 393] }],
      },
      {
        id: 'school', kind: 'usage',
        text: tr(
          'In the same database, an İmranlı response uses Turkish-derived örencî ‘student’ and öretmen ‘teacher’. Responses to the same prompt elsewhere use such inherited words as xwendekar and mamoste. Comparing answers to the same prompt makes regional choices visible, but does not measure how often a speaker makes each choice in conversation.',
          'Di heman danegehê de di bersiveke ji Îmranliyê de örencî ‘xwendekar’ û öretmen ‘mamoste’ ji tirkî ne. Li deverên din, di bersivên heman hevokê de peyvên mîratî yên wek xwendekar û mamoste hene. Berawirdkirina bersivên heman hevokê tercîhên herêmî nîşan dide, lê napîve ku axêver di sohbetê de her peyvê çend caran bi kar tîne.',
          `لە هەمان بنکەدراوەدا، وەڵامێکی ئیمرانلی وشە وەرگیراوەکانی ${ltr('örencî')} «خوێندکار» و ${ltr('öretmen')} «مامۆستا» بەکار دەهێنێت. وەڵامەکانی هەمان داوا لە شوێنانی دیکە وشەی میراتیی وەک ${ltr('xwendekar')} و ${ltr('mamoste')} بەکار دەهێنن. بەراوردی وەڵامەکان هەڵبژاردنی ناوچەیی دەردەخات، بەڵام نایپێوێت کە ئاخێوەر هەر هەڵبژاردنێک چەند جار لە گفتوگۆدا بەکار دەهێنێت.`,
        ),
        evidence: [{ chapter: 14, pages: [394, 395] }],
      },
      {
        id: 'prompt', kind: 'limit',
        text: tr(
          'An Ergani speaker responding to a Turkish prompt said: mi li bajêr jinik-ek dî zengîn bû. Matras’s translation: “The woman I saw in the market was rich.” The place phrase li bajêr (literally ‘in town’) comes before the noun jinik-ek, an order that in this respect resembles Turkish. Matras found similar responses at several sites, but not in his free-speech samples.',
          'Axêverekî ji Erxeniyê dema hevokeke tirkî wergerand, got: mi li bajêr jinik-ek dî zengîn bû. Wergera Matras: «Jina ku min li sûkê dît dewlemend bû.» Desteya cihê li bajêr (bi wateya rasterast «li nav bajêr») berî navdêra jinik-ek tê; di vê xalê de rêza peyvan dişibe ya tirkî. Matras li çend deveran bersivên bi vî rengî dît, lê di nimûneyên axaftina azad de rastî wan nehat.',
          `ئاخێوەرێکی ئەرگەنی لە وەڵامی ڕستەیەکی تورکیدا گوتی: ${ltr('mi li bajêr jinik-ek dî zengîn bû')}. وەرگێڕانی ماتراس: «ئەو ژنەی لە بازاڕدا بینیم دەوڵەمەند بوو.» دەستەواژەی شوێنی ${ltr('li bajêr')} (بە واتای وشەبەوشەی «لە شاردا») پێش ناوی ${ltr('jinik-ek')} دێت؛ لەم خاڵەدا ڕیزبەندییەکە لە تورکی دەچێت. ماتراس لە چەند شوێنێک وەڵامی هاوشێوەی دۆزییەوە، بەڵام لە نموونەکانی ئاخاوتنی خۆڕسکدا نەیبینی.`,
        ),
        evidence: [{ chapter: 14, pages: [390, 390] }],
      },
    ],
    related: ['language-contact', 'arabic-contact', 'hawar'],
  },
  {
    id: 'armenian-contact',
    kind: 'concept',
    world: 'history',
    title: tr('Armenian encounters: prayer, alphabets and radio', 'Têkiliyên kurdî û ermenî: dua, alfabe û radyo', 'پەیوەندیی کوردی و ئەرمەنی: دوعا، ئەلفوبێ و ڕادیۆ'),
    intro: tr(
      'An Armenian letter can stand for a Kurdish sound; an Armenian singer can carry a Kurdish story to listeners he never meets. Neither encounter needs a disputed word origin to show what contact can do.',
      'Tîpeke ermenî dikare dengekî kurdî nîşan bide; dengbêjekî ermenî dikare çîrokeke kurdî bigihîne guhdarên ku wî qet nedîtine. Ji bo dîtina bandora van hevdîtinan ne hewce ye ku em li ser koka peyvekê nîqaş bikin.',
      'پیتێکی ئەرمەنی دەکرێت نوێنەرایەتیی دەنگێکی کوردی بکات؛ گۆرانیبێژێکی ئەرمەنیش دەکرێت چیرۆکێکی کوردی بگەیەنێتە گوێگرانی نەبینیوی. هیچ‌کام لەم دیدارانە پێویستی بە ڕەگێکی ناکۆکی‌لەسەر بۆ وشەیەک نییە تا ئەنجامی پەیوەندیی نێوان دوو زمان نیشان بدات.',
    ),
    aliases: ['Armenian', 'ermenî', 'ئەرمەنی', 'Karapetê Xaço'],
    chapters: [2, 14, 16, 26],
    claims: [
      {
        id: 'letters', kind: 'usage',
        text: tr(
          'In 1921, Soviet Armenian authorities began trying to introduce an Armenian-based alphabet for Kurdish as part of a wider literacy effort. That date marks the start of the attempt, not how widely the alphabet was adopted. Later in the 1920s a separate, Latin-based alphabet was developed.',
          'Di sala 1921ê de, rayedarên Ermenistana Sovyetî di çarçoveya bernameyeke berfirehtir a fêrbûna xwendin û nivîsandinê de dest bi hewldana danasîna alfabeyeke kurdî li ser bingeha tîpên ermenî kirin. Ev dîrok destpêka wê hewldanê nîşan dide, lê ne ku alfabe çiqas belav bû. Piştre, di heman dehsalê de, alfabeyeke din li ser bingeha tîpên latînî hat amadekirin.',
          'لە ساڵی ١٩٢١دا، دەسەڵاتدارانی ئەرمەنستانی سۆڤیەت لە چوارچێوەی هەوڵێکی فراوانتر بۆ فێرکردنی خوێندنەوە و نووسیندا، دەستیان بە هەوڵدان کرد بۆ ناساندنی ئەلفوبێیەکی کوردی لەسەر بنەمای پیتە ئەرمەنییەکان. ئەم بەروارە دەستپێکی هەوڵەکە نیشان دەدات، نە ئەوەی ئەلفوبێکە تا چەند بە کار هات. دواتر لە هەمان دەیەدا ئەلفوبێیەکی دیکە لەسەر بنەمای پیتە لاتینییەکان ئامادە کرا.',
        ),
        evidence: [
          { author: 'A. O. Pobedonostseva', title: 'Deconstructing Soviet Kurdish Policies: The Kurds between Moscow, Baku and Yerevan', locator: '6', url: 'https://aasjournal.spbu.ru/article/download/22533/13334#page=3' },
          { chapter: 16, pages: [469, 469] },
        ],
      },
      {
        id: 'front-pages', kind: 'observation',
        text: tr(
          'A Kurmanji translation of a prayer from the first half of the fifteenth century is written in Armenian letters. It documents the use of Armenian script for Kurmanji centuries before the Soviet literacy initiative; it does not establish a link between the two.',
          'Wergera duayekê ya bi kurmancî ji nîveka yekem a sedsala 15an bi tîpên ermenî hatiye nivîsîn. Ev nimûne nîşan dide ku çend sedsal berî bernameya xwendin û nivîsandinê ya Sovyetê tîpên ermenî ji bo kurmancî hatine bikaranîn, lê delîla têkiliyekê di navbera her duyan de nîne.',
          'وەرگێڕانی دوعایەک بۆ کورمانجی لە نیوەی یەکەمی سەدەی پازدەهەم بە پیتی ئەرمەنی نووسراوە. ئەم نموونەیە نیشان دەدات کە چەند سەدە پێش بەرنامەی خوێندنەوە و نووسینی سۆڤیەت، پیتی ئەرمەنی بۆ کورمانجی بە کار هاتووە؛ بەڵام بەڵگەی پەیوەندیی نێوان ئەم دوو ڕووداوە نییە.',
        ),
        evidence: [{ chapter: 2, pages: [19, 19] }],
      },
      {
        id: 'basket-seller', kind: 'observation',
        text: tr(
          'The Armenian Radio Archive lists a 1956 recording of Zembilfiroş under the title Զամբիլֆրոշ, sung by the Armenian dengbêj Karapetê Xaço. It is one version of the basket seller’s story, a Kurdish oral classic. The caption records the crossing of scripts; the performance records a crossing between communities.',
          'Arşîva Radyoya Ermenistanê tomareke Zembilfiroş a sala 1956an bi navê Զամբիլֆրոշ tomar dike; dengbêjê ermenî Karapetê Xaço dibêje. Ev vegotinek ji çîroka zembilfiroş e, ji çîrokên navdar ên devkî yên kurdî. Sernav şahidê derbasbûna ji alfabeyekê bo ya din e; deng şahidê derbasbûna ji civakekê bo ya din e.',
          `ئەرشیفی ڕادیۆی ئەرمەنستان تۆمارێکی «زەمبیلفرۆش»ی ساڵی ١٩٥٦ بە ناونیشانی ${ltr('Զամբիլֆրոշ')} هەڵگرتووە کە دەنگبێژی ئەرمەن کاراپەتێ خاچۆ گوتوویەتی. ئەمە یەک گێڕانەوەی چیرۆکی زەمبیلفرۆشە، لە چیرۆکە ناسراوە زارەکییەکانی کوردی. ناونیشانەکە گواستنەوە لە ئەلفوبێیەکەوە بۆ ئەلفوبێیەکی دیکە نیشان دەدات و دەنگەکەش گواستنەوە لە کۆمەڵێکەوە بۆ کۆمەڵێکی دیکە.`,
        ),
        evidence: [
          { chapter: 26, pages: [651, 651] },
          { chapter: 26, pages: [653, 653] },
          { author: 'Armenian Radio Archive', title: 'Զամբիլֆրոշ', locator: '1956 · 1:44', url: 'https://armradioarchive.am/en/song/zambilfrosh-3807' },
        ],
      },
      {
        id: 'verb-pattern', kind: 'limit',
        text: tr(
          'Kurmanji di-bîn-im and Western Armenian gǝ-desn-em both mean ‘I see’. Both put a marker before the verb stem and the person ending after it; that first slot behaves differently in the subjunctive. The resemblance is real, but the history of the prefixes is debated and the layout alone does not establish a direction of influence.',
          'Di kurmancî de di-bîn-im û di ermeniya rojavayî de gǝ-desn-em her du têne wateya ‘ez dibînim’. Di her duyan de nîşanek berî koka lêkerê û dawiya kesê piştî kokê tê; di raweya daxwazî de nîşana pêşîn bi rengekî din tevdigere. Şibandin heye, lê dîroka pêşgiran mijara nîqaşê ye. Tenê ev rêz nabêje bandor ji kîjan aliyî hatiye.',
          `هەردوو شێوەی ${ltr('di-bîn-im')} لە کورمانجی و ${ltr('gǝ-desn-em')} لە ئەرمەنیی ڕۆژاوایی بە واتای «دەبینم» دێن. هەردووکیان نیشانەیەک پێش ڕەگی کردار و پاشگری کەسی دوای ڕەگەکە دادەنێن؛ لە ڕەوشی خواستدا شوێنی نیشانەی یەکەم بە شێوەیەکی دیکە کار دەکات. لێکچوونەکە بەڵگەدارە، بەڵام مێژووی پێشگرەکان جێی گفتوگۆیە و ڕیزبەندییەکە بە تەنیا نیشان نادات کاریگەرییەکە لە کام لاوە هاتووە.`,
        ),
        evidence: [
          { chapter: 14, pages: [383, 383] },
          { author: 'Ergin Öpengin', title: 'Kurdish', locator: '§3.2 · 469–470', url: 'https://doi.org/10.5281/zenodo.3744541' },
        ],
      },
    ],
    related: ['language-contact', 'sound-change', 'hawar', 'qewl', 'yerevan'],
  },
  {
    id: 'sound-change',
    kind: 'concept',
    world: 'history',
    title: tr('Putting sound changes in order', 'Rêza guherînên dengan', 'ڕیزبەندیی گۆڕانە دەنگییەکان'),
    intro: tr(
      'The spelling of a greeting and the sounds in the word for ‘eye’ hold clues to changes that no one recorded as they happened. Historical linguists can often say which came first without giving either change a year.',
      'Nivîsandina silavê û dengên peyva ‘çav’ şopên guherînên ku di dema xwe de nehatine tomarkirin hil digirin. Zimannasên dîrokî gelek caran dikarin bêjin kîjan guherîn pêşî çêbûye, bêyî ku sala wê diyar bikin.',
      'شێوازی نووسینی سڵاو و دەنگەکانی وشەی «چاو» شوێنەواری گۆڕانێکیان پێوەیە کە لە کاتی ڕوودانیاندا تۆمار نەکراون. زمانەوانانی مێژوویی زۆرجار دەزانن کامیان پێشتر ڕوویداوە، بێ ئەوەی ساڵی هیچ‌کامیان دیاری بکەن.',
    ),
    aliases: ['historical phonology', 'relative chronology', 'guherîna dengan', 'گۆڕانی دەنگ'],
    chapters: [12, 8, 14],
    claims: [
      {
        id: 'know', kind: 'reconstruction',
        text: tr(
          'For ‘to know’, Avestan zānā- and Old Persian dānā- are recorded, as is Kurdish zān- at a much later date. Paul proposes *zānā- for the early Kurdish ancestor on comparative grounds. The asterisk marks a reconstruction: it is not a quotation from an ancient Kurdish text.',
          'Ji bo ‘zanîn’ formên avestayî zānā- û farisiya kevn dānā- di nivîsan de hatine tomarkirin; forma kurdî zān- jî pir paşê hatiye tomarkirin. Paul li ser bingeha berhevkirinê *zānā- ji bo qonaxeke kevn a kurdî pêşniyar dike. Stêrk nîşan dide ku form ji nû ve hatiye avakirin; ne jêgirtineke ji nivîseke kurdî ya kevnar e.',
          `بۆ «زانین»، شێوە ئەڤێستاییەکە ${ltr('zānā-')} و شێوە فارسییە کۆنەکە ${ltr('dānā-')} تۆمار کراون؛ شێوە کوردییەکەش ${ltr('zān-')} زۆر دواتر تۆمار کراوە. پاول لەسەر بنەمای بەراورد ${ltr('*zānā-')} بۆ قۆناغێکی کۆنی کوردی پێشنیار دەکات. ئەستێرەکە نیشان دەدات کە شێوەکە بە بەراورد داڕێژراوەتەوە، نەک لە دەقێکی کوردیی کۆنەوە وەرگیرابێت.`,
        ),
        evidence: [{ chapter: 12, pages: [326, 328] }],
      },
      {
        id: 'eye', kind: 'reconstruction',
        text: tr(
          'Kurdish čāv and čāw ‘eye’ have v and w where Middle Persian čašm has šm. Paul reconstructs two steps: the cluster first simplified to m, then m changed after a vowel. Zazaki čim offers a comparison for the intermediate consonant, not a missing Kurdish document or a direct ancestor.',
          'Di formên kurdî čāv û čāw ‘çav’ de, li cihê ku čašm ya farisiya navîn šm heye, v û w hene. Paul du qonax ji nû ve ava dike: pêşî koma dengan bû m; dû re m piştî dengdêrekê guherî. Forma zazakî čim ji bo berhevkirina dengê navîn kêr tê; ew ne nivîseke kurdî ya windabûyî ye û ne jî forma bavika kurdî ye.',
          `لە شێوە کوردییەکانی ${ltr('čāv')} و ${ltr('čāw')} «چاو»دا، ${ltr('v')} و ${ltr('w')} لەو شوێنە دان کە لە ${ltr('čašm')} ـی فارسیی ناوەڕاستدا ${ltr('šm')} هەیە. پاول دوو قۆناغ دادەڕێژێتەوە: یەکەم گرووپە دەنگییەکە بووە ${ltr('m')}؛ دواتر ${ltr('m')} دوای بزوێنێک گۆڕاوە. ${ltr('čim')} ـی زازاکی بۆ بەراوردی دەنگەکەی قۆناغی ناوەند بەسوودە، نە بەڵگەنامەیەکی ونبووی کوردییە و نە شێوەی باوانی ڕاستەوخۆی ئەو وشە کوردییە.`,
        ),
        evidence: [{ chapter: 12, pages: [333, 333] }, { chapter: 12, pages: [335, 336] }],
      },
      {
        id: 'greeting', kind: 'interpretation',
        text: tr(
          'The Arabic greeting salām shows up in Kurdish as silāv. Its final v makes sense if the word was already in Kurdish while m after a vowel could still change to v. The argument places that borrowing before the change stopped affecting such forms, not in a particular calendar year.',
          'Silava erebî salām di kurdî de bi forma silāv xuya dike. V ya dawî tê fêmkirin heke peyv berê ketibe kurdî, dema m piştî dengdêrekê hîn dikarîbû bibe v. Ev delîl deynkirinê bi saleke taybet ve girê nade; tenê nîşan dide ku peyv berî rawestana vê guherînê hatiye wergirtin.',
          `سڵاوی عەرەبیی ${ltr('salām')} لە کوردیدا بە شێوەی ${ltr('silāv')} دێت. ${ltr('v')} ـی کۆتایی بەوە ڕوون دەبێتەوە کە وشەکە کاتێک هاتووەتە کوردی کە ${ltr('m')} دوای بزوێنێک هێشتا دەیتوانی بگۆڕێت بۆ ${ltr('v')}. ئەم بەڵگەیە وەرگرتنی وشەکە دەخاتە پێش وەستانی گۆڕانەکە، نە ئەوەی ساڵێکی دیاریکراوی بۆ دابنێت.`,
        ),
        evidence: [{ chapter: 12, pages: [336, 336] }],
      },
    ],
    related: ['language-contact', 'persian-contact', 'arabic-contact', 'armenian-contact'],
  },
] satisfies Dossier[];
