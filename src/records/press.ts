import { tr, type Dossier } from '../data/schema';

const hawarFacsimile = {
  author: 'Celadet Alî Bedirxan · Firat Cewerî',
  title: 'Hawar',
  url: 'https://archive.org/stream/KovaraHawar/HAWAR%20CILT%202_djvu.txt',
};
const kurdistanStudy = {
  author: 'Murat Issı',
  title: 'KÜRT BASINI VE KÜRDİSTAN GAZETESİ (1898-1902)',
  url: 'https://dergipark.org.tr/tr/download/article-file/116013',
};
const tejel = {
  author: 'Jordi Tejel Gorgas',
  title: 'Les constructions de l’identité kurde sous l’influence de la « connexion kurdo-française » au Levant (1930-1946)',
  url: 'https://journals.openedition.org/ejts/751',
};
const piremerd = {
  author: 'Ahmet Özel',
  title: 'PÎREMERD',
  url: 'https://islamansiklopedisi.org.tr/piremerd#1',
};

export default [
  {
    id: 'hawar', kind: 'work', world: 'writing',
    title: tr('Hawar', 'Hawar', 'هاوار'),
    intro: tr(
      'In Damascus, a magazine turned its own pages into a place to learn a new alphabet. Its issue numbers tell a different story from a simple march from one script to another.',
      'Li Şamê, kovarekê rûpelên xwe kirin cihê hînbûna alfabeyeke nû. Hejmarên wê nîşan didin ku derbasbûna ji xetekî bo xetekî din ne bi gaveke tenê bû.',
      'لە دیمەشق، گۆڤارێک لاپەڕەکانی خۆی کردە شوێنی فێربوونی ئەلفوبێیەکی نوێ. ژمارەکانی دەریدەخەن کە گواستنەوە لە خەتێکەوە بۆ خەتێکی تر بە یەک هەنگاو نەبوو.',
    ),
    aliases: ['Kovara Kurdî', 'Revue Kurde', 'هاوار'],
    chapters: [16, 1, 25],
    claims: [
      {
        id: 'two-scripts', kind: 'observation',
        text: tr(
          'From its debut on 15 May 1932 through issue 23, Hawar printed Kurdish in both Arabic and Latin characters. From issue 24 it set Kurdish only in Latin letters. French still had a place in the magazine: a change of script was not a switch to a single language.',
          'Ji 15ê Gulana 1932an, roja derketina hejmara yekem, heta hejmara 23yan, Hawarê kurdî bi tîpên erebî û latînî çap kir. Ji hejmara 24an û pê ve kurdî tenê bi tîpên latînî hat çapkirin. Fransizî dîsa di kovarê de hebû: bi guhertina xetê kovar nebû yekzimanî.',
          'لە ١٥ی ئایاری ١٩٣٢، ڕۆژی دەرچوونی ژمارەی یەکەم، تا ژمارەی ٢٣، هاوار کوردیی بە پیتی عەرەبی و لاتینی چاپ دەکرد. لە ژمارەی ٢٤ەوە کوردی تەنها بە پیتی لاتینی چاپ کرا. فەڕەنسی هەر لە گۆڤارەکەدا مایەوە: گۆڕینی خەت بە مانای تاک‌زمانەبوون نەبوو.',
        ),
        evidence: [{chapter:16,pages:[469,470]}, {...hawarFacsimile,locator:'24 · 627'}],
      },
      {
        id: 'type-correction', kind: 'observation',
        text: tr(
          'On the front of issue 24, dated 1 April 1934, a short notice tells readers that k now represents the sound formerly written q and q now represents the sound formerly written k. The notice catches a reform still being adjusted in public: adopting Latin type did not settle every detail of its use.',
          'Di serê hejmara 24an de, ya 1ê Nîsana 1934an, agahiyeke kurt ji xwendevanan re dibêje ku ji vê hejmarê pê ve dengê ku berê bi q dihat nivîsîn bi k tê nivîsîn, û dengê ku berê bi k dihat nivîsîn bi q tê nivîsîn. Ji vê agahiyê xuya dibe ku reform li ber çavê xwendevanan hîn dihat sererastkirin: hilbijartina tîpên latînî hemû pirsên bikaranîna wan çareser nekiribû.',
          'لە سەرەوەی ژمارەی ٢٤، بە ڕێکەوتی ١ی نیسانی ١٩٣٤، ئاگادارییەکی کورت بە خوێنەران دەڵێت کە لەو ژمارەیەوە ئەو دەنگەی پێشتر بە ⁦q⁩ دەنووسرا بە ⁦k⁩ دەنووسرێت و ئەو دەنگەی پێشتر بە ⁦k⁩ دەنووسرا بە ⁦q⁩ دەنووسرێت. ئەو ئاگادارییە نیشان دەدات چاکسازییەکە هێشتا لەبەر چاوی خوێنەران دەستکاری دەکرا: هەڵبژاردنی پیتی لاتینی هەموو وردەکارییەکانی بەکارهێنانی یەکلا نەکردبووەوە.',
        ),
        evidence: [
          {...hawarFacsimile,locator:'24 · 627'},
          {author:'Firat Cewerî',title:'HAWAR hat hawara me!',locator:'I · 17–18',url:'https://archive.org/stream/KovaraHawar/HAWAR%20CILT%201_djvu.txt'},
        ],
      },
      {
        id: 'publication-gap', kind: 'limit',
        text: tr(
          'Issue 27, dated 15 April 1941, looks back to 18 August 1935 as the day the magazine went to sleep. The gap belongs between issues 26 and 27, not at the change of script. The run of 57 issues ended on 15 August 1943; those endpoints do not describe an unbroken schedule.',
          'Hejmara 27an, ya 15ê Nîsana 1941ê, 18ê Tebaxa 1935an wek roja ku kovar ket xewê bi bîr tîne. Navbera bêweşan di navbera hejmarên 26 û 27an de ye, ne di dema guhertina xetê de. Hejmara 57an û ya dawî 15ê Tebaxa 1943an derket; di navbera destpêk û dawiyê de kovar bê navber derneket.',
          'ژمارەی ٢٧ بە ڕێکەوتی ١٥ی نیسانی ١٩٤١، ١٨ی ئابی ١٩٣٥ بە ڕۆژی چوونە خەوی گۆڤارەکە دەناسێنێت. ئەو پچڕانە لە نێوان ژمارەی ٢٦ و ٢٧ بوو، نەک لە کاتی گۆڕینی خەتدا. ژمارەی ٥٧ و دوا ژمارە لە ١٥ی ئابی ١٩٤٣ دەرچوو؛ لە نێوان سەرەتا و کۆتاییدا گۆڤارەکە بەردەوام دەرنەچوو.',
        ),
        evidence: [
          {...hawarFacsimile,locator:'27 · 687–688'},
          {author:'Marine Defosse',title:'Domaine kurde',locator:'« Historique de la collection »',url:'https://www.bulac.fr/domaine-kurde/index.html'},
        ],
      },
      {
        id: 'folklore', kind: 'interpretation',
        text: tr(
          'Tales and proverbs collected by Roger Lescot fed into Hawar and later Roja Nû. Print could carry a tale to people who had never heard it told, including readers of the French translations. What reached them was a selection shaped by collectors and editors, not a census of Kurdish oral tradition.',
          'Çîrok û gotinên pêşiyan ên ku Roger Lescot berhev kirin, di Hawarê de û paşê di Roja Nû de cih girtin. Çapê çîrok digihandin kesên ku qet ji devê çîrokbêjekî nebihîstibûn, di nav de xwendevanên wergerên fransizî. Tiştê ku digihîşt wan hilbijarteya berhevkar û edîtoran bû, ne tomara hemû kevneşopiya devkî ya kurdî.',
          'چیرۆک و پەندی پێشینانی کۆکراوەی ڕۆژە لێسکۆ لە هاوار و دواتر لە «ڕۆژا نوو»دا جێگایان گرت. چاپ چیرۆکی دەگەیاندە ئەوانەی هەرگیز لە دەمی چیرۆکبێژێکەوە نەیانببیستبوو، لەوانە خوێنەرانی وەرگێڕانە فەڕەنسییەکان. ئەوەی دەیانخوێندەوە هەڵبژاردەی کۆکەرەوە و سەرنووسەران بوو، نەک تۆمارێکی تەواوی نەریتی زارەکیی کوردی.',
        ),
        evidence: [{...tejel,locator:'§§ 23, 35–38'}],
      },
    ],
    related: ['writing-reform', 'bedir-khan', 'printed-prose'],
  },
  {
    id: 'kurdistan-newspaper', kind: 'work', world: 'history',
    title: tr('Kurdistan, the newspaper', 'Rojnameya Kurdistan', 'ڕۆژنامەی کوردستان'),
    intro: tr(
      'The first issue came off a Cairo press, far from much of the public it hoped to reach. The trail of printing addresses that followed is part of the newspaper’s story.',
      'Hejmara yekem li çapxaneyeke Qahîreyê derket, ji gelek xwendevanên ku rojname dixwest xwe bigihîne wan dûr bû. Navnîşanên çapê yên ku dû re guherîn, beşek ji çîroka rojnameyê ne.',
      'ژمارەی یەکەم لە چاپخانەیەکی قاهیرە دەرچوو، دوور لە زۆرێک لەو خوێنەرانەی ڕۆژنامەکە دەیویست بگاتە دەستیان. ئەو ناونیشانە جیاوازانەی چاپ کە دواتر بەدوای یەکدا هاتن، بەشێکن لە چیرۆکی ڕۆژنامەکە.',
    ),
    aliases: ['Kurdistan', 'Kürdistan', 'کوردستان'],
    chapters: [25, 16],
    claims: [
      {
        id: 'cairo', kind: 'origin',
        text: tr(
          'Mikdad Midhat Bedirhan launched Kurdistan in Cairo on 22 April 1898. The first three issues were printed at El Hilal; the fourth and fifth named the paper’s own press. Even the five Cairo issues of the opening run did not all come from the same workshop.',
          'Mikdad Midhat Bedirhan Kurdistan di 22ê Nîsana 1898an de li Qahîreyê derxist. Sê hejmarên pêşîn li El Hilalê hatin çapkirin; li ser hejmarên çarem û pêncem navê çapxaneya rojnameyê bi xwe heye. Her pênc hejmarên destpêkê yên Qahîreyê jî ji heman çapxaneyê derneketin.',
          'میقداد میدحەت بەدرخان لە ٢٢ی نیسانی ١٨٩٨ لە قاهیرە کوردستانی دەرکرد. سێ ژمارەی یەکەم لە چاپخانەی ئەلهیلال چاپ کران؛ لەسەر ژمارەی چوارەم و پێنجەم ناوی چاپخانەی خودی ڕۆژنامەکە هاتووە. هەر پێنج ژمارەی سەرەتای قاهیرەش لە یەک چاپخانە دەرنەچوون.',
        ),
        evidence: [{...kurdistanStudy,locator:'128, 131–132, 144'}],
      },
      {
        id: 'moving-address', kind: 'observation',
        text: tr(
          'Abdurrahman Sami Bedirhan took over at issue 6, printed in Geneva. Later numbers carry addresses in Cairo again, then London and Folkestone, before the last known number, 31, appeared in Geneva on 14 April 1902. Issue 19 has no verified address in Murat Issı’s table.',
          'Abdurrahman Sami Bedirhan di hejmara 6an de, ku li Cenevreyê hat çapkirin, karê weşandinê girt destê xwe. Di hejmarên paşîn de dîsa navnîşana Qahîreyê, paşê ya London û Folkestoneê heye. Hejmara 31ê, ya dawî ya ku tê zanîn, 14ê Nîsana 1902an li Cenevreyê derket. Di tabloya Murat Issı de navnîşana hejmara 19an nehat piştrastkirin.',
          'عەبدولڕەحمان سامی بەدرخان لە ژمارەی ٦ەوە، کە لە جنێڤ چاپ کرا، کاری بڵاوکردنەوەی گرتە دەست. لە ژمارەکانی دواتردا دیسان ناونیشانی قاهیرە، پاشان لەندەن و فۆڵکستۆن دەردەکەون. ژمارەی ٣١، دوا ژمارەی ناسراو، لە ١٤ی نیسانی ١٩٠٢ لە جنێڤ دەرچوو. لە خشتەی موراد ئیسیدا ناونیشانی ژمارەی ١٩ پشتڕاست نەکراوەتەوە.',
        ),
        evidence: [{...kurdistanStudy,locator:'132, 144'}],
      },
      {
        id: 'reader-letters', kind: 'usage',
        text: tr(
          'Kurmanji predominated, but the paper also carried Sorani verse and, in many issues, Ottoman Turkish. The editor reported letters asking for Turkish because their writers could not read Kurdish. A Kurdish-speaking public and a public already literate in Kurdish were not the same thing.',
          'Zimanê piraniya nivîsan kurmancî bû, lê rojnameyê helbestên soranî jî û di gelek hejmaran de nivîsên bi tirkiya osmanî weşandin. Edîtor behsa nameyên kesên ku nikaribûn bi kurdî bixwînin û nivîsên bi tirkî dixwestin kir. Kesên ku bi kurdî diaxivîn û kesên ku bi kurdî dixwendin komeke yek û heman nebûn.',
          'کورمانجی زمانی زۆربەی نووسینەکان بوو، بەڵام ڕۆژنامەکە شیعری سۆرانی و لە زۆر ژمارەشدا نووسینی تورکیی عوسمانیی بڵاو دەکردەوە. سەرنووسەر باسی نامەی ئەوانەی دەکرد کە بە کوردی نەیاندەتوانی بخوێننەوە و داوای نووسینی تورکییان دەکرد. ئەوانەی بە کوردی دەدوان و ئەوانەی بە کوردی دەیانخوێندەوە، یەک گرووپ نەبوون.',
        ),
        evidence: [{...kurdistanStudy,locator:'132–133 · 440–441'}, {chapter:25,pages:[639,639]}],
      },
      {
        id: 'circulation', kind: 'limit',
        text: tr(
          'Ottoman records cited by Issı document a ban on bringing the paper into the empire and copies sent secretly to Istanbul in letters. They show that copies could cross a border the authorities tried to close. They do not tell us how many people read one copy once it arrived.',
          'Di belgeyên osmanî yên ku Issı jê re referans dide de, hem qedexeya anîna rojnameyê bo nav împaratoriyê heye hem jî şandina nusxeyan bi dizî di nav nameyan de bo Stenbolê. Belge nîşan didin ku nusxe ji sînorê ku rayedaran dixwest bigirin derbas dibûn. Lê nayê zanîn ku piştî gihîştinê çend kesî her nusxeyek dixwend.',
          'لە بەڵگەنامە عوسمانییەکانی توێژینەوەکەی ئیسیدا، هەم قەدەغەی هێنانە ناو ئیمپراتۆرییەت تۆمار کراوە و هەم ناردنی نهێنیی ژمارەکان لە ناو نامەدا بۆ ئیستانبوڵ. بەڵگەکان نیشان دەدەن ژمارەکان بەو سنوورەدا تێدەپەڕین کە دەسەڵاتداران دەیانویست دایبخەن. بەڵام ناڵێن دوای گەیشتنی هەر دانەیەک چەند کەس خوێندوویانەتەوە.',
        ),
        evidence: [{...kurdistanStudy,locator:'133 · 443'}],
      },
    ],
    related: ['bedir-khan', 'printed-prose', 'jiyan'],
  },
  {
    id: 'bedir-khan', kind: 'person', world: 'history',
    title: tr('Celadet Alî and Kamuran Bedirxan', 'Celadet Alî û Kamuran Bedirxan', 'جەلادەت عەلی و کامەران بەدرخان'),
    intro: tr(
      'The Bedirxan brothers’ work can be traced through a magazine in Damascus, a weekly in Beirut and a classroom in Paris. The family name on those pages does not always point to the same editor.',
      'Şopa karê birayên Bedirxan di kovareke Şamê, rojnameyeke heftane ya Beyrûtê û polê xwendinê li Parîsê de tê dîtin. Navê malbatê yê li ser rûpelan her carê heman edîtorî nîşan nade.',
      'شوێنپێی کاری براکانی بەدرخان لە گۆڤارێکی دیمەشق، هەفتەنامەیەکی بەیرووت و پۆلێکی خوێندن لە پاریسدا دەبینرێت. ناوی بنەماڵەکە لەسەر ئەو لاپەڕانە هەمیشە ئاماژە بە هەمان سەرنووسەر ناکات.',
    ),
    aliases: ['Celadet Alî Bedirxan', 'Djeladet Bedir Khan', 'Kamuran Bedir Khan', 'جەلادەت عەلی بەدرخان', 'کامەران بەدرخان'],
    chapters: [16, 25, 23],
    claims: [
      {
        id: 'names-on-pages', kind: 'observation',
        text: tr(
          'Celadet edited Hawar in Damascus, and Kamuran helped before taking charge of Roja Nû in Beirut from 1943 to 1946. They were not the Bedirhan brothers who edited the 1898 Kurdistan: that earlier newspaper passed from Mikdad Midhat to Abdurrahman Sami.',
          'Celadet li Şamê edîtorê Hawarê bû. Kamuran alîkariya wî kir, paşê ji 1943yan heta 1946an li Beyrûtê berpirsiyariya Roja Nû girt ser xwe. Ew ne ew du birayên Bedirhan bûn ku di 1898an de Kurdistan derxistin: wê rojnameya berê ji Mikdad Midhat derbasî Abdurrahman Sami bû.',
          'جەلادەت لە دیمەشق سەرنووسەری هاوار بوو. کامەران یارمەتیی دا و پاشان لە ١٩٤٣ تا ١٩٤٦ لە بەیرووت بەرپرسی «ڕۆژا نوو» بوو. ئەمانە ئەو دوو برایە نەبوون کە لە ١٨٩٨دا کوردستانیان دەرکرد: ئەو ڕۆژنامەیەی پێشوو لە میقداد میدحەتەوە گەیشتە دەست عەبدولڕەحمان سامی.',
        ),
        evidence: [{...tejel,locator:'§§ 15–17'}, {...kurdistanStudy,locator:'128, 131–132'}],
      },
      {
        id: 'grammar-in-installments', kind: 'observation',
        text: tr(
          'Celadet wrote about grammar in French in early issues of Hawar: issue 17 discussed parts of speech. In the 1941 run he published grammar in Kurmanji itself. That gave readers the tools to talk about Kurdish sentence patterns in Kurdish, not just to read texts written in the new alphabet.',
          'Celadet di hejmarên destpêkê yên Hawarê de bi fransizî li ser rêzimanê dinivîsî; di hejmara 17an de behsa cureyên peyvan kir. Di hejmarên 1941ê de wî rêziman bi kurmancî bixwe weşand. Ji wê pê ve xwendevanan ne tenê nivîsên bi alfabeya nû dixwendin: wan dikarîbû li ser avahiya hevokên kurdî bi kurdî biaxivin.',
          'جەلادەت لە ژمارە سەرەتاییەکانی هاواردا بە فەڕەنسی لەسەر ڕێزمان دەینووسی؛ لە ژمارەی ١٧دا باسی جۆرەکانی وشەی کرد. لە ژمارەکانی ١٩٤١دا ڕێزمانی بە خودی کورمانجی بڵاو کردەوە. بەمە خوێنەران تەنها دەقی نووسراو بە ئەلفوبێی نوێیان نەدەخوێندەوە؛ دەیانتوانی بە کوردی باسی پێکهاتەی ڕستەی کوردیش بکەن.',
        ),
        evidence: [{chapter:16,pages:[472,472]}],
      },
      {
        id: 'botan-in-the-book', kind: 'limit',
        text: tr(
          'The grammar that Celadet and Roger Lescot developed appeared in Paris in 1970, after Celadet’s death. It aimed at a shared written Kurmanji, yet Salih Akin points out a trace of Botan in its examples: the ending in hesp-in marks an indefinite plural, “some horses.” That pattern is not shared by every variety.',
          'Rêzimana ku Celadet û Roger Lescot bi hev re amadekirin, piştî mirina Celadet di 1970î de li Parîsê derket. Armanca wan kurmanciyeke nivîskî ya hevpar bû, lê Salih Akin di mînakên wan de şopa Botanê dibîne: paşgira di «hesp-in» de pirjimara nediyar nîşan dide, ango «hin hesp». Ev qalib di hemû devokan de tune ye.',
          'ئەو ڕێزمانەی جەلادەت و ڕۆژە لێسکۆ پێکەوە ئامادەیان کرد، دوای مردنی جەلادەت لە ١٩٧٠ لە پاریس دەرچوو. ئامانجیان کورمانجییەکی نووسراوی هاوبەش بوو، بەڵام ساڵح ئاکن لە نموونەکاندا شوێنپێی بۆتان دەبینێت: پاشگری «⁦hesp-in⁩» کۆی نەناسراو نیشان دەدات، واتە «هەندێک ئەسپ». ئەو شێوازە لە هەموو جۆرەکانی کورمانجیدا نییە.',
        ),
        evidence: [
          {chapter:16,pages:[472,472]},
          {author:'Emir Djeladet Bedir Khan · Roger Lescot',title:'Grammaire kurde (dialecte kurmandji)',locator:'Paris · 1970 · 056109245',url:'https://catalogue.bulac.fr/cgi-bin/koha/opac-detail.pl?biblionumber=217889'},
        ],
      },
      {
        id: 'paris-classroom', kind: 'usage',
        text: tr(
          'In 1947 Kamuran succeeded Lescot in the Kurdish teaching post at the École des langues orientales in Paris. That appointment brought a Beirut newspaper editor into a new institution. The chair taught Kurmanji; its existence did not yet mean that Sorani was taught there too.',
          'Di 1947an de Kamuran li Parîsê, li ⁦École des langues orientales⁩, di posta mamostetiya kurdî de bû şûngirê Lescot. Bi vê tayînê edîtorekî rojnameyê ji Beyrûtê ket saziyeke nû. Li wir kurmancî dihat hînkirin; hebûna vê postê nayê wê wateyê ku soranî jî wê demê li wir dihat hînkirin.',
          'لە ١٩٤٧دا کامەران لە قوتابخانەی «⁦École des langues orientales⁩» لە پاریس لە پۆستی وانەوتنەوەی کوردیدا جێگای لێسکۆی گرتەوە. ئەو دامەزراندنە سەرنووسەرێکی ڕۆژنامەی بەیرووتی بردە ناو دامەزراوەیەکی نوێ. لەوێ وانەی کورمانجی دەگوترا؛ بوونی ئەو پۆستە بەو مانایە نەبوو کە ئەو کاتە سۆرانیش لەوێ دەگوتراوە.',
        ),
        evidence: [{...tejel,locator:'§§ 17, 24'}, {author:'Marine Defosse',title:'Domaine kurde',locator:'« Historique de la collection »',url:'https://www.bulac.fr/domaine-kurde/index.html'}],
      },
    ],
    related: ['hawar', 'kurdistan-newspaper', 'writing-reform'],
  },
  {
    id: 'jiyan', kind: 'work', world: 'history',
    title: tr('Jiyan in Sulaimani', 'Jiyan li Silêmaniyê', 'ژیان لە سلێمانی'),
    intro: tr(
      'A newspaper can change its name without resetting its issue numbers. In Sulaimani, those numbers help untangle a municipal weekly and the privately printed paper that followed it.',
      'Rojname dikare navê xwe biguherîne bêyî ku hejmaran ji nû ve dest pê bike. Li Silêmaniyê, ev hejmar alîkar in ku em rojnameya heftane ya şaredariyê ji ya ku piştî wê bi çapxaneyeke taybet derket cuda bikin.',
      'ڕۆژنامە دەتوانێت ناوی بگۆڕێت بەبێ ئەوەی ژمارەکان لە یەکەوە دەست پێ بکاتەوە. لە سلێمانی ئەو ژمارانە یارمەتیمان دەدەن هەفتەنامەی شارەوانی لەو ڕۆژنامەیە جیا بکەینەوە کە دواتر لە چاپخانەیەکی تایبەت چاپ کرا.',
    ),
    aliases: ['Jîyan', 'Jiyân', 'Zhiyan', 'ژیان'],
    chapters: [17, 25, 3],
    claims: [
      {
        id: 'municipal-run', kind: 'limit',
        text: tr(
          'Jiyan followed the municipal weekly Jiyanewe in Sulaimani, restarting the numbering at 1. A Sorani account dates this issue to 21 January 1926; Ahmet Özel gives 1925 for the change of name and 1926 for Pîremêrd becoming lead writer. The accounts do not date the transition alike.',
          'Jiyan li Silêmaniyê li pey Jiyanewe, rojnameya heftane ya şaredariyê, derket û jimartin ji nû ve ji 1ê dest pê kir. Di nivîseke soranî de tarîxa hejmara yekem a Jiyanê 21ê Çileya paşîna 1926an e; Ahmet Özel sala 1925an ji bo guhertina navî û 1926an ji bo ku Pîremêrd bû serekê nivîskaran dide. Her du çavkanî heman tarîxê nadin vê derbasbûnê.',
          'ژیان لە سلێمانی دوای هەفتەنامەی شارەوانی، ژیانەوە، دەرچوو و ژمارەکان لە ١ەوە دەستیان پێ کردەوە. نووسینێکی سۆرانی ڕێکەوتی ژمارەی یەکەمی ژیان بە ٢١ی کانوونی دووەمی ١٩٢٦ دەگوازێتەوە؛ ئەحمەد ئۆزەل ١٩٢٥ بۆ گۆڕینی ناو و ١٩٢٦ بۆ بوونی پیرەمێرد بە نووسەری سەرەکی دیاری دەکات. سەرچاوەکان هەمان ڕێکەوت بۆ ئەو گواستنەوەیە نادەن.',
        ),
        evidence: [
          {...piremerd,locator:'1924–1926'},
          {author:'KURDŞOP',title:'ڕۆژنامەی ژیان، سەرمایەیەکی مێژوییی ڕۆژنامەگەریی کوردی',locator:'« قۆناغەکانی دەرچوونی ڕۆژنامەکە » · ١',url:'https://kurdshop.net/ku/history/1734'},
        ],
      },
      {
        id: 'press-and-paper', kind: 'limit',
        text: tr(
          'The handbook dates the founding of Pîremêrd’s independent Jiyan Press to 1937. Özel puts the end of Jiyan at issue 553 in 1938 and the start of Jîn at issue 554 in January 1939; Keith Hitchins dates the renamed paper to 1937. The date of the press cannot by itself resolve the date of the new title.',
          'Li gorî vê pirtûkê, Pîremêrd çapxaneya xwe ya serbixwe, Çapxaneya Jiyanê, di 1937an de ava kir. Li gor Özel, Jiyan bi hejmara 553an di 1938an de rawestiya û Jîn di Çileya paşîna 1939an de bi hejmara 554an dest pê kir; Keith Hitchins tarîxa rojnameya bin navê nû 1937an dide. Tarîxa çapxaneyê bi tenê tarîxa navê nû zelal nake.',
          'هەندبووک دامەزراندنی چاپخانە سەربەخۆکەی ژیانی پیرەمێرد دەخاتە ساڵی ١٩٣٧. بە نووسینی ئۆزەل، ژیان لە ١٩٣٨ بە ژمارەی ٥٥٣ وەستا و ژین لە کانوونی دووەمی ١٩٣٩ بە ژمارەی ٥٥٤ دەستی پێ کرد؛ کیت هیچینز ڕۆژنامەکە بە ناوی نوێوە دەخاتە ١٩٣٧. ڕێکەوتی دامەزراندنی چاپخانە بە تەنها ڕێکەوتی گۆڕینی ناو یەکلا ناکاتەوە.',
        ),
        evidence: [
          {chapter:17,pages:[486,486]}, {...piremerd,locator:'1933–1939 · 553–554'},
          {author:'Keith Hitchins',title:'PÎREMÊRD',locator:'1926–1937',url:'https://www.iranicaonline.org/articles/piramerd/'},
        ],
      },
      {
        id: 'paper-shortage', kind: 'observation',
        text: tr(
          'During the Second World War, paper shortages meant fewer and smaller pages for Jîn, even though it kept appearing. A continuous issue count can hide a drastic change in what a press could afford to print and what a reader could hold.',
          'Di Şerê Cîhanê yê Duyem de, ji ber kêmbûna kaxezê rûpelên Jînê hem kêm bûn hem biçûktir, herçiqas rojname berdewam derdiket. Hejmarên li pey hev dikarin guhertineke mezin veşêrin: çapxane dikare çi çap bike û çi digihîje destê xwendevan.',
          'لە جەنگی دووەمی جیهانیدا، بەهۆی کەمیی کاغەزەوە ژین بە لاپەڕەی کەمتر و بچووکتر دەرچوو، هەرچەندە بڵاوکردنەوەی بەردەوام بوو. زنجیرەی ژمارەکان دەتوانێت گۆڕانێکی گەورە بشارێتەوە: چاپخانە توانای چاپکردنی چی هەبوو و چی دەگەیشتە دەست خوێنەر.',
        ),
        evidence: [{author:'Amir Hassanpour',title:'Printing in Iraq: The 1920-58 Period',locator:'« C. Zhiyan Press »',url:'https://kurdishacademy.org/?page_id=764'}],
      },
      {
        id: 'archive-runs', kind: 'observation',
        text: tr(
          'Sulaimani’s Zheen Archive Center lists a reprint of Jiyan numbers 259–320 and another covering 321–400. The volumes give researchers a way to follow consecutive issues across a change of editor. They are later editions, not evidence of how many copies circulated when the paper was new.',
          'Binkeha Arşîva Jînê li Silêmaniyê di lîsteya xwe de ji nû ve çapkirina hejmarên 259 heta 320 û yên 321 heta 400 yên Jiyanê nîşan dide. Bi van cildan lêkolîner dikarin hejmarên li pey hev bixwînin û bibînin di dema guhertina edîtor de çi guherî. Ev çapên paşîn in; nabêjin dema rojname nû derdiket çend nusxe dihatin belavkirin.',
          'بنکەی ژین لە سلێمانی لە پێڕستی خۆیدا چاپەوەی ژمارەکانی ٢٥٩ تا ٣٢٠ و ٣٢١ تا ٤٠٠ی ژیان تۆمار دەکات. ئەو بەرگانە ڕێگە بە توێژەر دەدەن بەدواداچوون بۆ ژمارە یەک‌لەدوای‌یەکەکان لە کاتی گۆڕینی سەرنووسەردا بکات. ئەمانە چاپی دواترن، بەڵگەی ئەوە نین چەند دانە لە سەردەمی دەرچوونی ڕۆژنامەکەدا بڵاو دەکرانەوە.',
        ),
        evidence: [
          {author:'بنکەی ژین',title:'بڵاوکراوەکانی ژین',locator:'١، ٧',url:'https://zheen.org/blawkrawe'},
          {author:'KURDŞOP',title:'ڕۆژنامەی ژیان، سەرمایەیەکی مێژوییی ڕۆژنامەگەریی کوردی',locator:'« سەردەمی پیرەمێرد » · ٣٢١',url:'https://kurdshop.net/ku/history/1734'},
        ],
      },
    ],
    related: ['kurdistan-newspaper', 'printed-prose', 'writing-reform'],
  },
  {
    id: 'writing-reform', kind: 'concept', world: 'writing',
    title: tr('Reforming Kurdish scripts', 'Sererastkirina xetên kurdî', 'چاکسازیی خەتەکانی کوردی'),
    intro: tr(
      'A changed letter on a type tray is only part of a reform. A newspaper has to print it, a teacher has to teach it, and readers have to learn it or turn to another page.',
      'Guhertina tîpekê li çapxaneyê tenê beşek ji reformê ye. Divê rojname wê çap bike, mamoste wê hîn bike û xwendevan jî wê hîn bibin an jî rûpeleke din vekin.',
      'گۆڕینی پیتێک لە چاپخانە تەنها بەشێکە لە چاکسازی. ڕۆژنامە دەبێت چاپی بکات، مامۆستا فێری بکات و خوێنەرانیش فێری ببن یان لاپەڕەیەکی تر بکەنەوە.',
    ),
    aliases: ['Hawar Latin', 'modified Perso-Arabic', 'Kurdish Cyrillic', 'ڕێنووسی کوردی'],
    chapters: [1, 16, 17],
    claims: [
      {
        id: 'a-textbook-for-two', kind: 'observation',
        text: tr(
          'The Hêvî student society’s 1921 textbook, Hînkerê Zimanê Kurdî, taught Northern and Central Kurdish in one volume. Reformers in the same circles were debating how well the existing script represented Kurdish sounds. A textbook for two varieties shows what they wanted to teach, not that they had agreed on one written norm.',
          'Pirtûka dersê ya 1921ê ya civata xwendekaran Hêvî, «Hînkerê Zimanê Kurdî», kurdiya bakur û ya navendî di cildekê de hîn dikir. Reformkarên heman derdorê nîqaş dikirin ka xetê wê demê dengên kurdî çiqas baş nîşan dide. Pirtûka ji bo du cureyan nîşan dide ku wan dixwest çi hîn bikin, ne ku ew li ser yek pîvana nivîsê li hev hatibûn.',
          'کتێبی وانەی کۆمەڵەی خوێندکارانی هێڤی، «⁦Hînkerê Zimanê Kurdî⁩»، لە ١٩٢١دا کوردیی باکوور و ناوەندی لە یەک بەرگدا فێر دەکرد. چاکسازانی هەمان بازنە گفتوگۆیان لەسەر ئەوە دەکرد کە خەتی ئەوکات تا چەند دەنگەکانی کوردی نیشان دەدات. کتێبێک بۆ دوو جۆر دەریدەخات دەیانویست چی فێر بکەن، نەک ئەوەی لەسەر یەک پێوەری نووسین ڕێک کەوتبوون.',
        ),
        evidence: [{chapter:16,pages:[467,468]}],
      },
      {
        id: 'yerevan-runs', kind: 'observation',
        text: tr(
          'In Yerevan, Rya T’eze began in 1930 in a Latin alphabet devised by Erebê Şemo and Isaac Marogulov, not the alphabet of Hawar. When publication resumed in 1955, the paper was still in Kurmanji, but it used Heciyê Cindî’s Cyrillic alphabet. A new script need not mean a new language.',
          'Li Rewanê, Rya T’eze di 1930î de bi alfabeya latînî ya Erebê Şemo û Isaac Marogulov dest bi weşanê kir, ne bi ya Hawarê. Dema ku di 1955an de dîsa derket, rojname hîn bi kurmancî bû, lê bi alfabeya kîrîlî ya Heciyê Cindî hat çapkirin. Xeta nû ne bi mecbûrî tê wateya zimanekî nû.',
          'لە ئێرەڤان، ڕۆژنامەی «⁦Rya T’eze⁩» لە ١٩٣٠دا بەو ئەلفوبێ لاتینییە دەستی پێ کرد کە عەرەبێ شەمۆ و ئیساک مارۆگولۆڤ دایانڕشتبوو، نەک بە ئەلفوبێی هاوار. کە لە ١٩٥٥ دووبارە دەرچووەوە، هەر بە کورمانجی بوو، بەڵام بە ئەلفوبێی سیریلیی حەجیێ جندی چاپ کرا. گۆڕینی خەت بە مانای گۆڕینی زمان نییە.',
        ),
        evidence: [
          {chapter:16,pages:[469,469]},
          {author:'University of Exeter Special Collections',title:'Rya T’eze and the Kurds in Armenia',locator:'25.03.1930 · 01.02.1955',url:'https://specialcollections.exeter.ac.uk/2021/09/07/rya-teze-and-the-kurds-in-armenia/'},
        ],
      },
      {
        id: 'sorani-letters', kind: 'observation',
        text: tr(
          'Tawfiq Wahby proposed changes to the Arabic-derived script to represent sounds of Sulaimani Kurdish more clearly, including the vowel written today as ۆ. Iraq’s education authorities instead backed Sa‘id Sidqi’s textbook, whose spelling was closer to Arabic and Persian conventions. Wahby’s spelling nevertheless gained ground among writers: a ministry’s choice did not settle what people printed.',
          'Tewfîq Wehbî pêşniyar kir ku xetê ji erebî hatî bê guhertin da ku dengên kurdiya Silêmaniyê, di nav de dengdêra ku îro bi ⁧ۆ⁩ tê nivîsîn, zelaltir bên nîşandan. Li şûna wê, rayedarên perwerdeyê yên Iraqê piştgirî dan pirtûka dersê ya Seîd Sidqî, ku rênivîsa wê zêdetir dişibiya rênivîsa erebî û farisî. Lê rênivîsa Wehbî di nav nivîskaran de bi demê re belav bû: biryara wezaretê diyar nekir ku çi dê bê çapkirin.',
          'تۆفیق وەهبی پێشنیاری گۆڕانکاری لە خەتی وەرگیراو لە عەرەبی کرد، بۆ ئەوەی دەنگەکانی کوردیی سلێمانی ڕوونتر بنووسرێن، لەوانە ئەو بزوێنەی ئەمڕۆ بە «ۆ» دەنووسرێت. لەبری ئەوە، بەرپرسانی پەروەردەی عێراق پشتیوانییان لە کتێبەکەی سەعید سدیقی کرد، کە ڕێنووسەکەی لە ڕێنووسی عەرەبی و فارسی نزیکتر بوو. سەرەڕای ئەوە، ڕێنووسی وەهبی لە نێو نووسەراندا بەرەبەرە جێی خۆی کردەوە: بڕیاری وەزارەت یەکلایی نەکردەوە خەڵک چی چاپ بکەن.',
        ),
        evidence: [
          {chapter:17,pages:[484,485]}, {chapter:1,pages:[7,7]},
          {author:'Michiel Leezenberg',title:'Vernacularization as Governmentalization: the Development of Kurdish in Mandate Iraq',locator:'§ 5',url:'https://brill.com/display/book/edcoll/9789004423220/BP000010.xml?language=en'},
        ],
      },
      {
        id: 'duhok-print', kind: 'limit',
        text: tr(
          'At Spîrêz in Duhok, children’s books and literary classics appeared in Badini. The region’s Kurmanji publishing in an Arabic-based script is a reminder that “Kurmanji” names a language variety, not an instruction to print in Latin letters. Script alone cannot tell a reader which variety a text uses.',
          'Weşanxaneya Spîrêz li Dihokê pirtûkên zarokan û berhemên klasîk bi behdînî derxistin. Weşanên kurmancî yên herêmê bi xeta li ser bingeha erebî nîşan didin ku «kurmancî» navê cureyekî zimanî ye, ne rêwerzek ku divê bi tîpên latînî bê çapkirin. Ji xetê bi tenê nayê zanîn ku nivîs bi kîjan cureyê ye.',
          'دەزگای چاپ و بڵاوکردنەوەی سپیرێز لە دهۆک، کتێبی منداڵان و بەرهەمی کلاسیکی بە بادینی بڵاو کردەوە. چاپەمەنیی کورمانجی بە خەتی لەسەر بنەمای عەرەبی لەو ناوچەیە بیرمان دەخاتەوە کە «کورمانجی» ناوی جۆرێکی زمانە، نەک ڕێنمایی بۆ چاپکردن بە پیتی لاتینی. خوێنەر تەنها لە خەتەوە نازانێت دەقێک بە کام جۆری کوردی نووسراوە.',
        ),
        evidence: [{chapter:17,pages:[488,489]}, {author:'Marine Defosse',title:'Domaine kurde',locator:'« Particularismes éditoriaux »',url:'https://www.bulac.fr/domaine-kurde/index.html'}],
      },
    ],
    related: ['hawar', 'jiyan', 'bedir-khan', 'duhok'],
  },
  {
    id: 'printed-prose', kind: 'concept', world: 'writing',
    title: tr('How Kurdish prose found readers', 'Pexşana kurdî çawa gihîşt xwendevanan?', 'پەخشانی کوردی چۆن گەیشتە خوێنەران؟'),
    intro: tr(
      'Before prose had a newspaper column, it could already explain how a verb worked. A grammar copied by hand, a newspaper article and a novel’s dialogue each brought a different kind of Kurdish to the page.',
      'Berî ku pexşan di rojnameyê de cih bigire, bi pexşanê mirov dikarîbû şirove bike ku lêkerek çawa dixebite. Rêzimaneke bi dest hatî kopîkirin, gotareke rojnameyê û axaftina di romanekê de, her yek cureyekî din ê kurdî anî ser rûpelê.',
      'پێش ئەوەی پەخشان لە ڕۆژنامەدا ستوونی هەبێت، دەکرا پێی ڕوون بکرێتەوە کردار چۆن کار دەکات. ڕێزمانێکی بە دەست لەبەرگیراوە، وتارێکی ڕۆژنامە و گفتوگۆیەکی ڕۆمان، هەریەکەیان جۆرێکی جیاوازی کوردییان هێنایە سەر لاپەڕە.',
    ),
    aliases: ['Kurdish prose', 'pexşana kurdî', 'پەخشانی کوردی'],
    chapters: [25, 17, 16],
    claims: [
      {
        id: 'school-prose', kind: 'observation',
        text: tr(
          'In Tesrîf, Elî Teremaxî used Kurmanji to explain how words change form in Arabic, Persian and Kurdish. Michiel Leezenberg tentatively places the work in the late seventeenth or early eighteenth century. It shows what Kurdish prose could do in a madrasa, without establishing an exact date for the beginning of Kurdish prose.',
          'Elî Teremaxî di «Tesrîf»ê de bi kurmancî şirove kir ku peyv di erebî, farisî û kurdî de çawa şeklê xwe diguherînin. Li gor texmîna Michiel Leezenberg, berhem ji dawiya sedsala hivdehan an destpêka sedsala hejdehan e. Berhem nîşan dide pexşana kurdî di medreseyê de çi dikarîbû bike, lê tarîxeke teqez ji bo destpêka pexşana kurdî nade.',
          'عەلی تەرەماخی لە «⁦Tesrîf⁩»دا بە کورمانجی ڕوونی کردەوە کە وشەکان چۆن لە عەرەبی و فارسی و کوردیدا شێوەیان دەگۆڕێت. بە خەمڵاندنی میخیل لێزێنبێرگ، بەرهەمەکە لە کۆتایی سەدەی حەڤدەیەم یان سەرەتای سەدەی هەژدەیەمە. دەریدەخات پەخشانی کوردی لە حوجرەدا چ کاری لێ دەهات، بەڵام ڕێکەوتێکی ورد بۆ دەستپێکی پەخشانی کوردی دیاری ناکات.',
        ),
        evidence: [
          {chapter:25,pages:[635,636]},
          {author:'Michiel Leezenberg',title:'Elî Teremaxî and the Vernacularization of Medrese Learning in Kurdistan',locator:'715–717',url:'https://pure.uva.nl/ws/files/2362737/156881_437959.pdf'},
        ],
      },
      {
        id: 'copy-and-circulation', kind: 'limit',
        text: tr(
          'Mela Mahmudê Bayezîdî made a copy of Tesrîf for the Russian consul Auguste Jaba in 1857 or 1858. It reached St Petersburg, where an academy committee decided against publishing it in 1859. A manuscript’s survival can tell us about the people who copied and collected it without telling us how widely it was read.',
          'Mela Mahmudê Bayezîdî di 1857 an 1858an de ji bo konsolosê Rûsyayê Auguste Jaba kopiyeke «Tesrîf»ê nivîsand. Kopî gihîşt Sankt Petersburgê; li wir komîteyeke akademiyê di 1859an de biryar da ku wê çap neke. Mayîna destnivîsekê dikare me agahdar bike ka kê ew kopî kiriye û berhev kiriye, lê ji vê yekê nayê zanîn ku ew çiqas berbelav hatiye xwendin.',
          'مەلا مەحموودی بایەزیدی لە ١٨٥٧ یان ١٨٥٨دا دەستنووسێکی «⁦Tesrîf⁩»ی بۆ ئۆگوست ژابا، کونسوڵی ڕووسیا، لەبەر گرتەوە. دەستنووسەکە گەیشتە سانت پیتەرسبورگ و لەوێ لە ١٨٥٩دا لیژنەیەکی ئەکادیمیا بڕیاری دا چاپی نەکات. مانەوەی دەستنووسەکە دەمانناسێنێت بەو کەسانەی لەبەریان گرتەوە و کۆیان کردەوە، بەڵام لەوەوە نازانین دەستنووسەکە تا چەند بە فراوانی خوێندراوەتەوە.',
        ),
        evidence: [{author:'Michiel Leezenberg',title:'Elî Teremaxî and the Vernacularization of Medrese Learning in Kurdistan',locator:'714–715',url:'https://pure.uva.nl/ws/files/2362737/156881_437959.pdf'}],
      },
      {
        id: 'preposition-on-the-page', kind: 'usage',
        text: tr(
          'In early periodical prose, Hayali deliberately used Sorani le where Kurmanji readers might expect li. This is a documented editorial choice, not a reconstructed ancestor or an accidental spelling. A preposition in an otherwise Kurmanji article could make another Kurdish variety present on the same page.',
          'Di pexşana kovarên destpêkê de, Hayali bi zanebûn «le» ya soranî li cihê «li» ya ku xwendevanên kurmancî li bendê bûn bi kar anî. Ev hilbijartineke belgekirî ya nivîskar e, ne formeke kevn a ji nû ve avakirî û ne jî şaşiyeke nivîsê ye. Bi daçekeke tenê, cureyekî din ê kurdî di nav gotareke kurmancî de xuya dibû.',
          'لە پەخشانی گۆڤارە سەرەتاییەکاندا، خەیالی بە ئەنقەست «⁦le⁩»ی سۆرانی لەو شوێنە بەکار هێنا کە خوێنەری کورمانجی چاوەڕێی «⁦li⁩»ی دەکرد. ئەمە هەڵبژاردەیەکی بەڵگەدارە، نەک شێوەیەکی گریمانەیی لە قۆناغێکی کۆنی زمان کە بازسازی کرابێتەوە یان هەڵەیەکی ڕێنووس. تەنها ئامرازێکی پەیوەندی، جۆرێکی تری کوردی لە ناو وتارێکی کورمانجیدا دەردەخست.',
        ),
        evidence: [{chapter:25,pages:[639,639]}],
      },
      {
        id: 'dialogue', kind: 'interpretation',
        text: tr(
          'In Ehlam Mansur’s Alwan, the narration is broadly Central Kurdish, but much of the dialogue uses the variety of Khanaqin. Some characters also speak Turkmen or Arabic. A novel can make these differences audible to a reader without being a transcript of how everyone in the town speaks.',
          'Di «Alwan» a Ehlam Mansur de vegotin bi piranî bi kurdiya navendî ye, lê gelek ji axaftinên nav romanê bi devoka Xaneqînê ne. Hin kesayet jî bi tirkmenî an erebî diaxivin. Roman dikare van cudahiyan bide bihîstin bêyî ku tomarê axaftina hemû şêniyên bajêr be.',
          'لە «⁦Alwan⁩»ی ئەحلام مەنسووردا شێوەی گێڕانەوە بە گشتی کوردیی ناوەندییە، بەڵام زۆرێک لە گفتوگۆکان بە شێوەزاری خانەقینن. هەندێک لە کارەکتەرەکانیش بە تورکمانی یان عەرەبی دەدوێن. ڕۆمان دەتوانێت ئەم جیاوازییانە بگەیەنێتە گوێی خوێنەر، بەبێ ئەوەی تۆماری قسەکردنی هەموو دانیشتووانی شارەکە بێت.',
        ),
        evidence: [{chapter:25,pages:[642,643]}],
      },
    ],
    related: ['jiyan', 'hawar', 'kurdistan-newspaper', 'mem-u-zin'],
  },
] satisfies Dossier[];
