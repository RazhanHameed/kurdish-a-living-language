import { tr, type Dossier } from '../data/schema';

const cite = (source: { author: string; title: string; url: string }, locator: string) => ({ ...source, locator });

const leezenberg = {
  author: 'Michiel Leezenberg',
  title: 'Nation, Kingship, and Language: the Ambiguous Politics of Ehmedê Xanî’s Mem û Zîn',
  url: 'https://brill.com/edcollchap-oa/book/9789004708488/BP000008.xml',
};
const khani = {
  author: 'Farhad Shakely',
  title: 'AḤMAD-E ḴĀNI',
  url: 'https://www.iranicaonline.org/articles/ahmad-e-kani/',
};
const alan = {
  author: 'Philip G. Kreyenbroek',
  title: 'MEM-Ê ALAN',
  url: 'https://www.iranicaonline.org/articles/meme-alan/',
};
const jaziri = {
  author: 'Joyce Blau',
  title: 'JAZIRI',
  url: 'https://www.iranicaonline.org/articles/jaziri/',
};
const diwan = {
  author: 'Abdurrahman Adak, Hayrullah Acar & Yakup Aykaç',
  title: 'Bîbliyografyaya Melayê Cizîrî',
  url: 'https://dergipark.org.tr/tr/download/article-file/387842',
};
const nali = {
  author: 'Keith Hitchins',
  title: 'NALÎ',
  url: 'https://www.iranicaonline.org/articles/nali/',
};
const ottoman = {
  author: 'Hemin Omar Ahmad',
  title: 'نالی لە بەڵگەنامەكانی عوسمانیدا',
  url: 'https://dergipark.org.tr/tr/download/article-file/392543',
};
const erdman = {
  author: 'Michael Erdman',
  title: 'A testament to diversity: Kurdish manuscript collections at the British Library',
  url: 'https://bl.iro.bl.uk/entities/publication/238e461d-7f15-432b-81f9-f2ffb50ab49f',
};
const codex = {
  author: 'British Library',
  title: 'Codex',
  url: 'https://searcharchives.bl.uk/catalog/032-003468688',
};
const jaba = {
  author: 'Kenan Subaşı',
  title: 'Destnivîsên Mecmû‘Eyên Kurd (21-22-47) ên di Koleksîyona Alexandre Jaba de (Nûbar Û Eqîdeya Îmanê)',
  url: 'https://dergipark.org.tr/en/download/article-file/1153862',
};

export default [
  {
    id: 'mem-u-zin', kind: 'work', world: 'writing',
    title: tr('Mem û Zîn', 'Mem û Zîn', 'مەم و زین'),
    intro: tr(
      'Two couples meet at Newroz in disguise. One pair gets a wedding; the other gives Ehmedê Xanî his tragedy.',
      'Du cot li Newrozê bi cilên ku nasnameya wan vedişêrin hev dibînin. Yek digihîje dawetê; ya din dibe mijara trajediya Ehmedê Xanî.',
      'دوو جووت لە نەورۆزدا بە جلی گۆڕاوەوە یەکتر دەبینن. جووتێکیان دەگاتە ئاهەنگی زەماوەند؛ ئەوی دیکە دەبێتە بابەتی تراژیدیای ئەحمەدی خانی.',
    ),
    aliases: ['Mam u Zin', 'Mam û Zîn'],
    chapters: [17, 26],
    claims: [
      {
        id: 'newroz', kind: 'observation',
        text: tr(
          'Zîn and Sitî dress as boys for Newroz; Mem and Tacdîn go dressed as girls. The encounter sets two love stories in motion. In the oral tale Memê Alan, by contrast, fairies bring the sleeping lovers together in a bedroom, and the rings they exchange prove the meeting was no dream.',
          'Zîn û Sitî ji bo Newrozê cilên kuran li xwe dikin; Mem û Tacdîn jî cilên keçan li xwe dikin. Bi vê hevdîtinê du çîrokên evînê dest pê dikin. Lê di çîroka devkî ya Memê Alan de, perî evîndarên di xew de di odeyeke razanê de digihînin hev; gustîlkên ku didin hev nîşan didin ku hevdîtin ne xewn bû.',
          'زین و ستی بۆ نەورۆز جلی کوڕان لەبەر دەکەن؛ مەم و تاجدینیش جلی کچان. بەو دیدارە دوو چیرۆکی خۆشەویستی دەست پێ دەکەن. بەڵام لە چیرۆکی زارەکیی مەمی ئالاندا، پەرییەکان هەردوو دڵدار لە خەودا لە ژوورێکی نووستندا پێک دەگەیەنن؛ ئەو ئەڵقانەی بە یەکتری دەدەن بەڵگەن کە دیدارەکە خەون نەبووە.',
        ),
        evidence: [cite(leezenberg, '“Nationalism in Mem û Zîn?” ¶ 1'), cite(alan, '¶ 3'), { chapter: 26, pages: [651, 651] }],
      },
      {
        id: 'chess', kind: 'interpretation',
        text: tr(
          'After a game of chess with the prince, Mem is goaded by Beko into declaring his love in public, and the prince has him imprisoned. The concealed love of the festival becomes something the court can punish. This is a turning point in Xanî’s poem, not a feature all oral tellings share.',
          'Piştî lîstika şetrencê bi mîr re, Beko Mem tahrîk dike ku evîna xwe li ber çavê xelkê eşkere bike; mîr jî wî davêje zindanê. Evîna ku di cejnê de veşartî bû, êdî dikeve ber destê mîr ku cezayê wê bide. Ev xala veguherînê di helbesta Xanî de ye, ne di hemû vegotinên devkî de.',
          'دوای یاریی شەترەنج لەگەڵ میر، بەکۆ مەم هان دەدات کە لەبەرچاوی خەڵک دانی بە خۆشەویستییەکەیدا بنێت؛ میر دەیخاتە زیندانەوە. ئەو خۆشەویستییەی لە جەژنەکەدا شاراوە بوو، ئیتر بە ئاشکرا دەکەوێتە بەر سزای میر. ئەمە خاڵی وەرچەرخانە لە شیعرەکەی خانیدا، نەک بەشێکی هاوبەشی هەموو گێڕانەوە زارەکییەکان.',
        ),
        evidence: [cite(leezenberg, '“Nationalism in Mem û Zîn?” ¶ 1'), cite(alan, '¶ 2–4')],
      },
      {
        id: 'coins', kind: 'interpretation',
        text: tr(
          'Xanî weighs his Kurmanji as if it were coinage. Shakely reads the prologue’s appeal for a Kurdish ruler as an early expression of nationalism; Leezenberg instead stresses the poem’s defense of Kurdish as a literary language and reads its talk of purity as a metaphor about metals, not a ban on borrowed words.',
          'Xanî Kurmanciya xwe wek pereyê metalî dikêşe. Şakelî daxwaza padîşahekî kurd di destpêkê de wek nîşaneke destpêkê ya neteweperweriyê dixwîne. Lê Leezenberg balê dikişîne ser parastina kurdî wek zimanê edebiyatê: li gorî wî, paqijiya ku Xanî behsa wê dike mecazeke li ser metalan e, ne qedexeya peyvên deynkirî.',
          'خانی کورمانجییەکەی وەک سکە دەکێشێت. شاکەلی داوای پاشایەکی کورد لە پێشەکییەکەدا بە دەربڕینێکی سەرەتایی نەتەوەگەرایی دەخوێنێتەوە. بەڵام لێزەنبێرگ جەخت لە بەرگریکردنی شیعرەکە لە کوردی وەک زمانێکی ئەدەبی دەکاتەوە: پاکی لێرەدا خوازەیەکە لەسەر کانزا، نەک قەدەغەکردنی وشەی وەرگیراو.',
        ),
        evidence: [
          { chapter: 17, pages: [483, 483] },
          cite(khani, '¶ 2'),
          { ...cite(leezenberg, 'pp. 44–45; bayts 265 and 267'), url: 'https://brill.com/downloadpdf/book/9789004708488/BP000008.pdf#page=13' },
        ],
      },
      {
        id: 'two-dates', kind: 'limit',
        text: tr(
          'Was the poem finished in 1694 or 1695? Farhad Shakely gives 1694; Michiel Leezenberg gives 1695. Either dating places the Kurmanji poem in the late seventeenth century. The first printed book edition followed in 1919, long after the poem had begun to circulate in manuscript.',
          'Helbest di 1694an de qediya an di 1695an de? Farhad Şakelî 1694an, Michiel Leezenberg jî 1695an dide. Li gorî her du tarîxan jî ev helbesta kurmancî ji dawiya sedsala hivdehan e. Yekem çapa wê ya bi awayê pirtûkê di 1919an de derket, gelek piştî ku helbest bi destnivîsan dest bi belavbûnê kiribû.',
          'شیعرەکە لە ۱۶۹۴ تەواو بووە یان ۱۶۹۵؟ فەرهاد شاکەلی ۱۶۹۴ دەدات و میخیل لێزەنبێرگ ۱۶۹۵. بە هەر دوو بەروارەکە، ئەم شیعرە کورمانجییە هی کۆتایی سەدەی حەڤدەیەمە. یەکەم چاپی بە شێوەی کتێب لە ۱۹۱۹ دەرچوو، زۆر دوای ئەوەی شیعرەکە بە دەستخەت باڵو بووبووەوە.',
        ),
        evidence: [cite(khani, '¶ 2'), cite(leezenberg, '“Introduction” ¶ 1'), { chapter: 17, pages: [484, 484] }],
      },
    ],
    related: ['ehmede-xani', 'oral-poetry', 'manuscripts'],
  },
  {
    id: 'ehmede-xani', kind: 'person', world: 'writing',
    title: tr('Ehmedê Xanî', 'Ehmedê Xanî', 'ئەحمەدی خانی'),
    intro: tr(
      'The poet who put two lovers into a courtly romance also put Arabic vocabulary into rhyme. For Xanî, verse could teach a lesson as well as tell a story.',
      'Helbestvanê ku çîroka du evîndaran kir mesnewî, peyvên erebî jî kirin helbesta bi qafîye. Ji bo Xanî helbest hem dikaribû dersê bide, hem jî çîrokê bibêje.',
      'ئەو شاعیرەی چیرۆکی دوو دڵداری کردە مەسنەوییەکی دەرباری، وشەی عەرەبیشی کردە شیعری سەرواڕێژ. لای خانی شیعر هەم دەیتوانی وانە بڵێتەوە، هەم چیرۆک بگێڕێتەوە.',
    ),
    aliases: ['Aḥmad-e Ḵāni', 'Ehmed Xanî', 'Ahmed-i Khani'],
    chapters: [17, 21, 25],
    example: {
      form: '‘eleyke li ser te', lang: 'kmr',
      gloss: tr(
        '“Upon you” in Arabic and then Kurmanji, as transcribed from the copy Kurd 22.',
        'Wateya her duyan «li ser te» ye: pêşî bi erebî, paşê bi kurmancî. Ji nusxeya Kurd 22 hatiye veguhastin.',
        'هەردووکیان بە واتای «لەسەر تۆ»ن: سەرەتا بە عەرەبی و پاشان بە کورمانجی. لەبەرگیراوەتەوە لە دەستخەتی \u2066Kurd 22\u2069.',
      ),
      source: cite(jaba, '35–36 · Kurd 22 · 47/91'),
    },
    claims: [
      {
        id: 'names-and-dates', kind: 'limit',
        text: tr(
          'Aḥmad-e Ḵāni is the form readers find in Encyclopaedia Iranica; Ehmedê Xanî is the Kurmanji spelling used here. Sources agree that he died in Bazîd, where Shakely says he spent his last years teaching, but Subaşı records both 1707 and 1709 as possible death years.',
          'Di Encyclopaedia Iranica de navê wî Aḥmad-e Ḵāni ye; li vir em bi rastnivîsa kurmancî Ehmedê Xanî dinivîsin. Çavkanî li hev dikin ku li Bazîdê wefat kiriye; li gorî Şakelî, wî salên xwe yên dawî li wir ders dane. Lê Subaşı 1707 û 1709an wek salên muhtemel ên wefata wî qeyd dike.',
          'لە ئینسایکڵۆپیدیای ئیرانیکادا ناوەکەی بە \u2066Aḥmad-e Ḵāni\u2069 هاتووە؛ لێرەدا بە ڕێنووسی کورمانجیی \u2066Ehmedê Xanî\u2069 دەینووسین. سەرچاوەکان لەسەر کۆچی دوایی لە بازید هاوڕان؛ بە گوتەی شاکەلی، لە ساڵانی کۆتایی ژیانیدا لەوێ وانەی گوتووەتەوە. بەڵام سوباشی هەردوو ساڵی ۱۷۰۷ و ۱۷۰۹ بە بەرواری ئەگەریی کۆچی دوایی تۆمار دەکات.',
        ),
        evidence: [cite(khani, '¶ 2'), cite(jaba, '25')],
      },
      {
        id: 'rhymed-lexicon', kind: 'usage',
        text: tr(
          'Nûbihara Biçûkan, completed in 1683, pairs Arabic words and expressions with Kurmanji equivalents in verse. The rhyme gives a learner something a bare list cannot: a sound to anticipate while recalling the next word. The book was made for learning Arabic, not as a general dictionary for looking up Kurdish words.',
          'Nûbihara Biçûkan, ku di 1683an de qediya, peyv û biwêjên erebî bi hemberên wan ên kurmancî re di helbestê de dide. Qafîye tiştekî dide xwendekar ku lîsteyeke sade nade: dengek ku li benda wî ye, dema peyva din tîne bîra xwe. Pirtûk ji bo hînbûna erebî hat amadekirin, ne wek ferhengeke giştî ji bo lêgerîna peyvên kurdî.',
          '«نوبهارا بچووکان»، کە لە ۱۶۸۳ تەواو بووە، وشە و دەربڕینە عەرەبییەکان و هاوتا کورمانجییەکانیان بە شیعر دەخاتە بەردەم خوێندکار. سەروا شتێک دەدات بە فێرخواز کە لیستێکی سادە نایداتێ: دەنگێک کە چاوەڕوانی دەکات تا وشەی دواتری بەبیر بێتەوە. کتێبەکە بۆ فێربوونی عەرەبی دانراوە، نەک وەک فەرهەنگێکی گشتی بۆ دۆزینەوەی وشەی کوردی.',
        ),
        evidence: [{ chapter: 21, pages: [550, 550] }, cite(khani, '¶ 1'), cite(jaba, '34–36')],
      },
      {
        id: 'faith-in-verse', kind: 'observation',
        text: tr(
          'Xanî also cast the tenets of Islam into Kurmanji verse in Eqîdeya Îmanê. In one British Library copy the poem has no heading, yet Xanî’s name appears in its final line. It comes right after his vocabulary lesson: two different things to learn, both set to verse.',
          'Xanî di Eqîdeya Îmanê de bingehên Îslamê jî bi helbesta kurmancî vegotin. Di nusxeyeke Pirtûkxaneya Brîtanyayê de helbest bênav e, lê navê Xanî di rêza dawî de derdikeve. Rasterast li pey dersa peyvan tê: du mijarên cuda ji bo hînbûnê, her du bi helbestê.',
          'خانی لە «عەقیدەیا ئیمانێ»دا بنەماکانی ئیسلامی بە شیعری کورمانجی خستووەتە ڕوو. لە یەکێک لە دەستخەتەکانی کتێبخانەی بەریتانیا، شیعرەکە سەردێڕی نییە، بەڵام ناوی خانی لە دێڕی کۆتاییدا هاتووە. ڕاستەوخۆ دوای وانەی وشەکان دێت: دوو بابەتی جیاواز بۆ فێربوون، هەردووکیان بە شیعر.',
        ),
        evidence: [{ chapter: 17, pages: [483, 483] }, cite(codex, 'Or 5932 · 9r–16r')],
      },
      {
        id: 'literary-company', kind: 'interpretation',
        text: tr(
          'In Mem û Zîn, Xanî names Kurmanji predecessors such as Melayê Cizîrî and Feqiyê Teyran, and invokes the Persian poets Nizâmî and Jâmî. Leezenberg hears Nizâmî’s influence particularly in the long prologue and the wordplay. Writing the poem in Kurdish did not mean shutting the door on Persian literature.',
          'Xanî di Mem û Zînê de navê helbestvanên kurmanc ên berî xwe, wek Melayê Cizîrî û Feqiyê Teyran, tîne ziman; herwiha behsa helbestvanên farisî Nîzamî û Camî dike. Leezenberg bandora Nîzamî bi taybetî di destpêka dirêj û lîstika bi peyvan de dibîne. Nivîsandina helbestê bi kurdî ne bi wateya girtina derî li ber edebiyata farisî bû.',
          'خانی لە «مەم و زین»دا ناوی شاعیرانی کورمانجیی پێش خۆی، وەک مەلای جزیری و فەقێ تەیران، دەهێنێت؛ ئاماژە بە نیزامی و جامیی شاعیری فارسیش دەکات. لێزەنبێرگ کاریگەریی نیزامی بەتایبەتی لە پێشەکییە درێژەکە و لە یاری بە وشەکاندا دەبینێت. نووسین بە کوردی بە واتای داخستنی دەرگا بەڕووی ئەدەبی فارسی نەبوو.',
        ),
        evidence: [cite(leezenberg, '“Oral and Literate Traditions in the Persianate World” ¶ 1–2')],
      },
    ],
    related: ['mem-u-zin', 'melaye-ciziri', 'manuscripts'],
  },
  {
    id: 'melaye-ciziri', kind: 'person', world: 'writing',
    title: tr('Melayê Cizîrî', 'Melayê Cizîrî', 'مەلای جزیری'),
    intro: tr(
      'A Persian metre and a voice from Botan meet in Cizîrî’s Dîwan. In its lyrics, love can intoxicate without a tavern.',
      'Di Dîwana Cizîrî de kêşeke farisî û dengek ji Botanê digihîjin hev. Di xezelên wî de evîn bê meyxane jî mirov serxweş dike.',
      'لە دیوانی جزیرێدا کێشێکی فارسی و دەنگێک لە بۆتان پێک دەگەن. لە غەزەلەکانیدا خۆشەویستی بێ مەیخانەش سەرخۆش دەکات.',
    ),
    aliases: ['Malâ-ye Jizrî', 'Mela Ehmedê Cizîrî', 'Shaykh Aḥmad'],
    chapters: [16, 17, 25],
    claims: [
      {
        id: 'dating-the-poet', kind: 'limit',
        text: tr(
          'The scholar Mehmûdê Bayezîdî, writing in the nineteenth century, placed Cizîrî in the sixth century of the Islamic calendar. Joyce Blau instead follows D. N. MacKenzie’s dating of about 1570 to 1640. Bayezîdî’s account is an early source on the poet, not a contemporary record of his life.',
          'Mela Mehmûdê Bayezîdî di sedsala nozdehan de nivîsî ku Cizîrî di sedsala şeşem a hicrî de jiyaye. Lê Joyce Blau li pey D. N. MacKenzie dikeve û jiyana wî dixe navbera nêzî 1570 û 1640an. Nivîsa Bayezîdî çavkaniyeke kevn a li ser helbestvan e, lê ne belgeyeke ji serdema wî ye.',
          'مەلا مەحموودی بایەزیدی لە سەدەی نۆزدەیەمدا نووسیویەتی کە جزیری لە سەدەی شەشەمی کۆچیدا ژیاوە. بەڵام جۆیس بلاو بەدوای دی ئێن مەکێنزی، ماوەی ژیانی بە نزیکەی ۱۵۷۰ تا ۱۶۴۰ دەزانێت. نووسینەکەی بایەزیدی سەرچاوەیەکی کۆنە لەبارەی شاعیرەکە، بەڵام بەڵگەیەک نییە لە سەردەمی ژیانی خۆی.',
        ),
        evidence: [cite(jaziri, '¶ 1'), { chapter: 25, pages: [637, 637] }],
      },
      {
        id: 'borrowed-metre', kind: 'observation',
        text: tr(
          'Blau identifies in Cizîrî’s verse a pattern of long and short syllables that Hafez often used in his Persian ghazals. The metre can travel between languages without the poem becoming a translation: Cizîrî writes in Kurmanji and makes the two halves of a couplet answer each other.',
          'Blau di helbesta Cizîrî de rêzek ji birgeyên dirêj û kurt destnîşan dike ku Hafiz gelek caran di xezelên xwe yên farisî de bi kar aniye. Kêş dikare ji zimanekî derbasî zimanekî din bibe bêyî ku helbest bibe werger: Cizîrî bi kurmancî dinivîse û du nîvên beytê dide bersiva hev.',
          'بلاو لە شیعری جزیریدا نەخشێک لە بڕگەی درێژ و کورت دەستنیشان دەکات کە حافز زۆرجار لە غەزەلە فارسییەکانیدا بەکاری هێناوە. کێش دەتوانێت لە زمانێکەوە بچێتە زمانێکی دیکە، بێ ئەوەی شیعرەکە ببێتە وەرگێڕان: جزیری بە کورمانجی دەنووسێت و دوو نیوەی بەیتەکە دەکاتە وەڵامی یەکتری.',
        ),
        evidence: [cite(jaziri, '¶ 3')],
      },
      {
        id: 'wine-of-ecstasy', kind: 'interpretation',
        text: tr(
          'In the Dîwan, the sensation of wine gives Cizîrî a way to write about mystical rapture. The image works because the reader knows what it means to lose one’s bearings. A Sufi reading explains what the image can do; it is not evidence about what the poet drank.',
          'Di Dîwanê de Cizîrî serxweşiya meyê dike mecazeke ji bo wecdê ruhanî. Ev wêne bi bandor e, ji ber ku xwendevan dizane mirov çawa rê û şopa xwe winda dike. Xwendineke sofîgerî hêza vê mecazê rave dike; ew ne belge ye ku helbestvan çi vedixwar.',
          'لە دیوانەکەدا هەستی سەرخۆشیی مەی ڕێگە بە جزیری دەدات کە لەسەر وەجدی عیرفانی بنووسێت. وێنەکە کاریگەرە چونکە خوێنەر دەزانێت سەرلێشێواوی چ هەستێکە. خوێندنەوەیەکی سۆفیگەرانە کاری ئەم وێنەیە ڕوون دەکاتەوە، نەک ئەوەی شاعیر چی خواردووەتەوە.',
        ),
        evidence: [cite(jaziri, '¶ 4')],
      },
      {
        id: 'moving-diwan', kind: 'observation',
        text: tr(
          'One Ankara copy of the Dîwan identifies Teyyar Paşa of Amêdî as its scribe and gives the year 1231 AH. Much later, Hawar printed portions in Latin letters. These are witnesses to the collection’s travels, not a single definitive text: even the order of poems can differ between copies.',
          'Di nusxeyeke Dîwanê ya li Enqereyê de Teyyar Paşayê Amêdiyê wek kopîker hatiye binavkirin û sala 1231ê hicrî hatiye dayîn. Gelek paşê, Hawarê beşên Dîwanê bi tîpên latînî çap kirin. Ev şopên belavbûna Dîwanê ne, ne metneke yekane û qetî: heta rêza helbestan jî ji nusxeyekê bo ya din dikare biguhere.',
          'لە دەستخەتێکی دیوانەکە لە ئەنقەرە، تەییار پاشای ئامێدی بە لەبەرگرەوە ناو براوە و ساڵی ۱۲۳۱ی کۆچی تۆمار کراوە. زۆر دواتر، گۆڤاری هاوار بەشێکی دیوانەکەی بە پیتی لاتینی چاپ کرد. ئەمانە بەڵگەی گەڕانی دیوانەکەن، نەک دەقێکی یەکلاکەرەوە: تەنانەت ڕیزبەندیی شیعرەکان لە نێوان دەستخەتەکاندا دەتوانێت بگۆڕێت.',
        ),
        evidence: [cite(diwan, '§§ 2.1–2.2 · 06 Mil Yz A 5086/1'), cite(jaziri, '¶ 3'), { chapter: 16, pages: [469, 469] }],
      },
    ],
    related: ['ehmede-xani', 'nali', 'manuscripts', 'hawar'],
  },
  {
    id: 'nali', kind: 'person', world: 'writing',
    title: tr('Nalî', 'Nalî', 'نالی'),
    intro: tr(
      'The speech of Silêmanî takes on the intricacies of the ghazal in Nalî’s verse. He worked alongside others, not at the beginning of a blank page.',
      'Di helbestên Nalî de axaftina Silêmaniyê dikeve qalibê hunerî yê xezelê. Wî li kêleka helbestvanên din nivîsî, ne li ser rûpeleke vala.',
      'لە شیعرەکانی نالیدا، ئاخاوتنی سلێمانی دەچێتە ناو قاڵبی پڕوردەکاریی غەزەلەوە. نالی لە تەنیشت شاعیرانی دیکە کاری کرد، نەک لەسەر لاپەڕەیەکی بەتاڵ.',
    ),
    aliases: ['Nāli', 'Mela Khidrî Ehmedî Šaweysî Mikâʾîlî', 'مەلا خدری ئەحمەدی شاوێسی میکایەلی'],
    chapters: [3, 17, 25],
    claims: [
      {
        id: 'three-poets', kind: 'observation',
        text: tr(
          'In the later years of the Baban principality, Nalî, Salim and Kurdî made the speech of Silêmanî a medium for cultivated verse. Their poems still drew on many Gorani and Persian expressions. A new literary centre did not mean a clean break with older poetic languages.',
          'Di salên dawî yên mîrektiya Babanê de Nalî, Salim û Kurdî axaftina Silêmaniyê kirin zimanê helbesta klasîk. Di helbestên wan de hîn gelek biwêjên goranî û farisî hebûn. Derketina navendeke nû ya edebiyatê ne bi wateya qutbûna ji zimanên kevntir ên helbestê bû.',
          'لە ساڵانی کۆتایی میرنشینی باباندا، نالی و سالم و کوردی ئاخاوتنی سلێمانییان کردە زمانی شیعری کلاسیک. هێشتا ژمارەیەکی بەرچاو لە دەربڕینە گۆرانی و فارسییەکان لە شیعرەکانیاندا هەبوو. سەرهەڵدانی ناوەندێکی ئەدەبیی نوێ بە واتای دابڕان لە زمانە کۆنترەکانی شیعر نەبوو.',
        ),
        evidence: [{ chapter: 17, pages: [483, 484] }, cite(nali, '¶ 2')],
      },
      {
        id: 'counting-the-forms', kind: 'observation',
        text: tr(
          'Marif Kheznedar’s edition of the Dîwan contains 111 ghazals, eleven qasidas and one quatrain. The sheer weight of the ghazals shows how much room Nalî found in that form for experiments in Sorani. The tally describes this edition, not every poem he ever wrote.',
          'Di çapa Marif Xeznedar a Dîwanê de 111 xezel, yanzdeh qesîde û çarîneyek hene. Pirbûna xezelan nîşan dide ku Nalî di vî qalibî de çiqas derfet ji bo ceribandinên bi soranî dît. Ev hejmar ji vê çapê ne, ne ji hemû helbestên ku wî nivîsîne.',
          'لە چاپەکەی مارف خەزنەداردا، دیوانەکە ۱۱۱ غەزەل، یازدە قەسیدە و یەک چوارینە لەخۆ دەگرێت. زۆریی غەزەلەکان نیشان دەدات نالی چەند دەرفەتی تاقیکردنەوەی هونەریی بە سۆرانی لەم قاڵبەدا دۆزیوەتەوە. ئەم ژمارانە هی ئەم چاپەن، نەک هی هەموو ئەو شیعرانەی نووسیونی.',
        ),
        evidence: [cite(nali, '¶ 2')],
      },
      {
        id: 'the-princes', kind: 'interpretation',
        text: tr(
          'In the qasida “Ta felek dewrei neda,” Nalî praises the achievements and power of the Baban princes. Elsewhere he mourns a homeland where Ottoman governors have replaced local rulers. The praise poem gives one side of his response to political change; it is not a summary of the Dîwan.',
          'Nalî di qesîdeya «Ta felek dewrei neda» de destkeftî û hêza mîrên Babanê pesn dide. Di helbestên din de jî şîna welatê xwe digire, ku walîyên osmanî li şûna mîrên herêmî derbas bûne. Qesîde tenê aliyekî berteka wî ya li hember guherîna siyasî dide naskirin; ne kurteya Dîwanê ye.',
          'نالی لە قەسیدەی «\u2066Ta felek dewrei neda\u2069»دا دەسکەوت و دەسەڵاتی میرانی بابان هەڵدەستێنێت. لە شیعری دیکەدا شیوەن بۆ نیشتمانێک دەگێڕێت کە والییە عوسمانییەکان شوێنی میرانە خۆجێییەکانیان گرتووەتەوە. ستایشەکە یەک لای هەڵوێستی نالی بەرامبەر گۆڕانی سیاسی پیشان دەدات، نەک پوختەی هەموو دیوانەکە.',
        ),
        evidence: [cite(nali, '¶ 3')],
      },
      {
        id: 'archival-dates', kind: 'limit',
        text: tr(
          'Hitchins gives 1855 or 1856 for Nalî’s death. Hemin Omar Ahmad reads Ottoman correspondence about Nalî’s widow’s request to receive his stipend as dating the death to 1877. An administrative record drawn up over money can change a literary biography, even if it cannot tell us why the poet moved or when he wrote a particular poem.',
          'Hitchins 1855 an 1856an wek sala wefata Nalî dide. Hemin Omar Ahmad ji nameyên fermî yên osmanî derbarê daxwaza jina wî ya bêwe ji bo wergirtina meaşê encam digire ku Nalî di 1877an de wefat kiriye. Belgeyeke îdarî ya li ser pere dikare jînenîgariya helbestvan biguherîne, lê nikare rave bike çima koç kiriye an kengî helbesteke taybet nivîsiye.',
          'هیچینز ۱۸۵۵ یان ۱۸۵۶ بە ساڵی کۆچی دوایی نالی دەزانێت. هێمن عومەر ئەحمەد لە نامە عوسمانییەکانی سەبارەت بە داواکاریی بێوەژنەکەی نالی بۆ وەرگرتنی مووچەکەی، ساڵی ۱۸۷۷ بۆ کۆچی دوایی دەخوێنێتەوە. بەڵگەیەکی کارگێڕی کە لەسەر پارە نووسرابێت دەتوانێت ژیاننامەی شاعیر بگۆڕێت، هەرچەند ڕوون ناکاتەوە بۆچی کۆچی کرد یان کەی شیعرێکی دیاریکراوی نووسی.',
        ),
        evidence: [cite(nali, '¶ 1'), cite(ottoman, '59–61')],
      },
    ],
    related: ['melaye-ciziri', 'manuscripts'],
  },
  {
    id: 'manuscripts', kind: 'concept', world: 'writing',
    title: tr('Kurdish manuscripts', 'Destnivîsên kurdî', 'دەستخەتە کوردییەکان'),
    intro: tr(
      'A shelfmark leads to a particular object, not just a title. Its paper can hold writing from different hands, years and languages.',
      'Hejmara qeydê me digihîne destnivîseke diyarkirî, ne tenê sernavekê. Li ser kaxiza wê dibe ku nivîsên dest, sal û zimanên cuda hebin.',
      'ژمارەی تۆمار دەمانگەیەنێتە دەستخەتێکی دیاریکراو، نەک تەنها ناونیشانێک. لەسەر کاغەزەکەی ڕەنگە نووسینی چەند دەست و ساڵ و زمانی جیاواز هەبێت.',
    ),
    aliases: ['Destxet', 'Or. 11996', 'Or 5932', 'Kurd 22', 'Or. 6444'],
    chapters: [16, 17, 25, 26],
    claims: [
      {
        id: 'a-copy-not-a-composition', kind: 'limit',
        text: tr(
          'The British Library dates its copy of Mem û Zîn, Or. 11996, to 1221 AH, or 1806–07 CE. That is the date of this manuscript, more than a century after Xanî composed the poem. The opening leaves belong to a later stage in the work’s life, not to the poet’s own hand.',
          'Li gorî Pirtûkxaneya Brîtanyayê, nusxeya wê ya Mem û Zînê, Or. 11996, ji sala 1221ê hicrî, ango 1806–07ê mîladî ye. Ev tarîxa vê destnivîsê ye, zêdetirî sedsalek piştî ku Xanî helbest nivîsî. Pelên destpêkê ji qonaxeke paştir a jiyana berhemê ne, ne ji destê helbestvan bixwe.',
          'بە پێی کتێبخانەی بەریتانیا، دەستخەتەکەی «مەم و زین» بە ژمارەی \u2066Or. 11996\u2069، هی ساڵی ۱۲۲۱ی کۆچییە، واتە ۱۸۰۶–۰۷ی زایینی. ئەمە بەرواری لەبەرگرتنەوەی ئەم دەستخەتەیە، زیاتر لە سەدەیەک دوای دانانی شیعرەکە لەلایەن خانییەوە. پەڕەکانی سەرەتا هی قۆناغێکی دواتری ژیانی بەرهەمەکەن، نەک بە دەستخەتی خودی شاعیر.',
        ),
        evidence: [cite(erdman, 'Or. 11996 · 1v–2r'), cite(khani, '¶ 2')],
      },
      {
        id: 'four-languages', kind: 'observation',
        text: tr(
          'In the volume Or 5932, Persian ghazals with Ottoman Turkish notes sit just before two of Xanî’s Kurmanji poems. Further in, an Arabic note records the copying of a Persian text. The volume brings four languages together, but a date attached to one text does not date all its neighbours.',
          'Di cilda Or 5932 de, xezelên farisî yên bi notên tirkiya osmanî rasterast berî du helbestên kurmancî yên Xanî tên. Hinek paştir, noteke erebî îstînsaxkirina metneke farisî tomar dike. Di vê cildê de çar ziman li hev tên, lê tarîxa metnekê tarîxa metnên li kêleka wê nîne.',
          'لە بەرگی \u2066Or 5932\u2069دا، غەزەلی فارسی بە تێبینیی تورکیی عوسمانییەوە ڕاست پێش دوو شیعری کورمانجیی خانی دێن. کەمێک دواتر، تێبینییەکی عەرەبی لەبەرگرتنەوەی دەقێکی فارسی تۆمار دەکات. چوار زمان لە یەک بەرگدا کۆ بوونەتەوە، بەڵام بەرواری دەقێک بەرواری دەقەکانی تەنیشتی دیاری ناکات.',
        ),
        evidence: [cite(codex, 'Or 5932 · 1v–16r, 17r–54r')],
      },
      {
        id: 'the-scribes-numbers', kind: 'observation',
        text: tr(
          'On one leaf of Kurd 22, small red numbers under matching Arabic and Kurmanji expressions guide the eye from one language to the other. The closing note names the copyist, Mehmûdê Bayezîdî, and says he made the copy for Alexandre Jaba. The red numbers show how this copy was set up to be read.',
          'Li ser pelekî ji Kurd 22, reqemên biçûk ên sor di bin gotinên erebî û hemberên wan ên kurmancî de çavê xwendevan ji zimanekî dibin ser yê din. Qeyda dawî navê kopîkerê wê, Mehmûdê Bayezîdî, dide û dibêje ku wî ji bo Alexandre Jaba ev nusxe nivîsiye. Reqemên sor nîşan didin ku ev nusxe ji bo xwendinê çawa hatiye rêzkirin.',
          'لە پەڕەیەکی \u2066Kurd 22\u2069دا، ژمارە بچووکە سوورەکان لە ژێر دەربڕینە عەرەبییەکان و هاوتا کورمانجییەکانیان چاو لە زمانێکەوە بۆ ئەوی دیکە دەبەن. تۆماری کۆتایی ناوی لەبەرگرەوەکە، مەحموودی بایەزیدی، دەهێنێت و دەڵێت بۆ ئەلێکساندر ژابای لەبەری گرتووەتەوە. ژمارە سوورەکان نیشان دەدەن ئەم دەستخەتە چۆن بۆ خوێندن ڕێک خراوە.',
        ),
        evidence: [cite(jaba, '32, 35–36 · Kurd 22'), { chapter: 25, pages: [637, 637] }],
      },
      {
        id: 'gorani-anthology', kind: 'observation',
        text: tr(
          'The Gorani anthology Or. 6444 preserves several poets’ work in one hand-copied volume. Anwar Soltani later made a transliteration and translation for a bilingual edition. The manuscript, the same words recast in another script, and their translation are different things, even when they are read side by side.',
          'Antolojiya goranî ya Or. 6444 berhemên çend helbestvanan di cildeke bi dest nivîsandî de diparêze. Paşê Anwar Soltani nivîs veguhast alfabeyeke din û wergera wê jî ji bo çapeke duzimanî amade kir. Destnivîs, heman peyv bi alfabeyeke din û wergera wan tiştên cuda ne, herçend li kêleka hev bên xwendin.',
          'هەڵبژاردەی گۆرانیی \u2066Or. 6444\u2069 بەرهەمی چەند شاعیرێک لە یەک بەرگی دەستخەتدا دەپارێزێت. دواتر ئەنوەر سوڵتانی نووسینەکەی گواستەوە بۆ ئەلفوبێیەکی دیکە و وەرگێڕانەکەشی بۆ چاپێکی دوزمانە ئامادە کرد. دەستخەت، هەمان وشە بە ئەلفوبێیەکی تر و وەرگێڕان، سێ شتی جیاوازن، تەنانەت کاتێک شان بە شانی یەک دەخوێندرێنەوە.',
        ),
        evidence: [cite(erdman, 'Or. 6444 · 11r, 55r · YC.1999.b.8850')],
      },
    ],
    related: ['mem-u-zin', 'ehmede-xani', 'melaye-ciziri', 'oral-poetry'],
  },
  {
    id: 'oral-poetry', kind: 'concept', world: 'culture',
    title: tr('Oral poetry', 'Helbesta devkî', 'شیعری زارەکی'),
    intro: tr(
      'A singer can stretch one syllable until it carries more grief than a whole line on paper. Oral poetry lives in the timing as much as in the words.',
      'Dengbêj dikare birgeyeke tenê wisa dirêj bike ku ji rêzeke tam a li ser kaxezê zêdetir xemê hilgire. Helbesta devkî hem di peyvan de dijî, hem di dema gotina wan de.',
      'دەنگبێژ دەتوانێت یەک بڕگە هێندە درێژ بکاتەوە کە لە دێڕێکی تەواو لەسەر کاغەز خەمێکی زیاتر هەڵبگرێت. شیعری زارەکی هێندەی لە وشەکاندا دەژی، هێندەش لە ڕەوتی گوتنیاندا دەژی.',
    ),
    aliases: ['dengbêjî', 'kilam', 'bayt', 'destan'],
    chapters: [26, 27],
    claims: [
      {
        id: 'a-syllable-stretched', kind: 'usage',
        text: tr(
          'In Kurmanji kilam, a single syllable can travel across several notes, and calls such as lê and ay carry feeling beyond what a word-by-word gloss can give. A transcript can preserve the syllables but not how long a performer holds them or where listeners respond.',
          'Di kilama kurmancî de yek birge dikare li ser çend noteyan bê kişandin. Bangên wek lê û ay hestên ku wergera peyv bi peyv nikare bide, vediguhêzin. Nivîsandin birgeyan diparêze, lê nîşan nade ku dengbêj wan çiqas dirêj dike an guhdar li ku derê bertekê didin.',
          'لە کلامی کورمانجیدا، یەک بڕگە دەتوانێت بەسەر چەند نۆتەیەکدا بڕوات. هاوارەکانی وەک «\u2066lê\u2069» و «\u2066ay\u2069» هەستێک دەگوازنەوە کە وەرگێڕانی وشە بە وشە ناتوانێت بیگەیەنێت. نووسینەوەی گێڕانەوەکە بڕگەکان دەپارێزێت، بەڵام نایڵێت دەنگبێژ چەند دەیانکێشێت یان گوێگران لە کوێ کاردانەوەیان هەیە.',
        ),
        evidence: [{ chapter: 26, pages: [650, 650] }, { chapter: 27, pages: [664, 664] }],
      },
      {
        id: 'a-bayt-can-tell', kind: 'usage',
        text: tr(
          'The Central Kurdish bayt can tell a long story to a range of melodies and within a fairly strict metre. Here bayt names a performed storytelling form, not a literary couplet. Even a familiar romance such as Memê Alan changes with region and teller.',
          'Beyta kurdiya navîn dikare çîrokeke dirêj bi awazên cuda û bi kêşeke heta radeyekê neguherbar vebêje. Li vir beyt cureyeke vegotina çîrokan a ku tê pêşkêşkirin e, ne beyteke edebî ya ji du nîvan. Heta çîrokeke naskirî wek Memê Alan jî li gorî herêm û vegêjer diguhere.',
          'بەیت لە کوردیی ناوەڕاستدا دەتوانێت چیرۆکێکی درێژ بە ئاوازی جیاواز و بە کێشێکی تا ڕادەیەک نەگۆڕ بگێڕێتەوە. لێرەدا بەیت جۆرێکی گێڕانەوەی چیرۆکە کە جێبەجێ دەکرێت، نەک بەیتێکی ئەدەبیی دوو نیوەیی. تەنانەت چیرۆکێکی ناسراو وەک مەمی ئالانیش بە پێی ناوچە و گێڕەرەوە دەگۆڕێت.',
        ),
        evidence: [{ chapter: 26, pages: [650, 650] }, cite(alan, '¶ 1–2')],
      },
      {
        id: 'memory-and-page', kind: 'observation',
        text: tr(
          'In the literary Gorani Shanama tradition, verses are copied into manuscripts and also memorized for oral performance. The repertoire has a syllable-counting metre of its own and preserves material absent from Firdawsi’s Persian epic. Neither the label Shanama nor the presence of a manuscript makes it simply a reading of that Persian book.',
          'Di kevneşopiya Şahnameyê ya bi goraniya edebî de, helbest hem di destnivîsan de tên kopîkirin hem jî ji bo vegotina devkî ji ber tên kirin. Kêşa wê ya li ser hejmara birgeyan taybet e û hin beşên ku di destana farisî ya Firdewsî de nînin diparêze. Ne navê Şahnameyê ne jî hebûna destnivîsekê nîşan dide ku ev tenê xwendina wê pirtûka farisî ye.',
          'لە نەریتی شانامەی گۆرانیی ئەدەبیدا، هۆنراوەکان هەم لە دەستخەتدا لەبەر دەگیرێنەوە، هەم بۆ گێڕانەوەی زارەکی لەبەر دەکرێن. کێشێکی بڕگەژمێری تایبەت بە خۆی هەیە و بەشگەلێک دەپارێزێت کە لە حەماسە فارسییەکەی فیردەوسیدا نین. نە ناوی شانامە و نە بوونی دەستخەت بەو واتایەیە کە ئەمە تەنها خوێندنەوەی ئەو کتێبە فارسییەیە.',
        ),
        evidence: [{ chapter: 26, pages: [650, 650] }],
      },
      {
        id: 'pace-of-transcription', kind: 'limit',
        text: tr(
          'During Oskar Mann’s collecting work in Urfa in 1906, the pace of writing things down could slow a telling enough for the performer to lose the thread. Christine Robins uses that example to show how a collector can alter what is performed, even while trying to preserve it.',
          'Dema Oskar Mann di 1906an de li Rihayê berhemên devkî berhev dikirin, leza nivîsandinê dikaribû vegotinê ewqas hêdî bike ku vegêjer şopa çîrokê winda bike. Christine Robins bi vê mînakê nîşan dide ku berhevkar dikare tiştê ku tê vegotin biguherîne, heta dema ku hewl dide wê biparêze.',
          'کاتێک ئۆسکار مان لە ۱۹۰۶ لە ڕوها بەرهەمی زارەکی کۆ دەکردەوە، هێواشیی نووسینەوە گێڕانەوەی هێندە خاو دەکردەوە کە گێڕەرەوە هەندێک جار سەرەداوی چیرۆکەکەی لە دەست دەدا. کریستین ڕۆبینز بەو نموونەیە نیشان دەدات کە کۆکەرەوە دەتوانێت ئەوە بگۆڕێت کە دەگێڕدرێتەوە، تەنانەت کاتێک هەوڵی پاراستنی دەدات.',
        ),
        evidence: [{ chapter: 26, pages: [652, 652] }],
      },
    ],
    related: ['mem-u-zin', 'manuscripts'],
  },
] satisfies Dossier[];
