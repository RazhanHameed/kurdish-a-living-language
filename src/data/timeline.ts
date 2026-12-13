import { tr, type Citation } from './schema';
import type { Text } from './site';

export const timelineTracks = {
  maps: tr('Maps', 'Nexşe', 'نەخشە'),
  literature: tr('Literature & manuscripts', 'Wêje û destnivîs', 'ئەدەب و دەستنووس'),
  print: tr('Press & writing', 'Çapemenî û nivîs', 'چاپەمەنی و نووسین'),
  policy: tr('Policy', 'Siyaseta zimanî', 'سیاسەتی زمان'),
  learning: tr('Learning', 'Hînkirin', 'فێرکردن'),
  diaspora: tr('Diaspora', 'Diaspora', 'دیاسپۆرا'),
};

type Track = keyof typeof timelineTracks;
export type TimelineSource = Extract<Citation, { chapter: number }> | {
  author: string;
  title: string;
  titleLang: 'en' | 'ru';
  locator: Text;
  href: string;
};

interface TimelineStop {
  id: string;
  year: string | Text;
  datetime?: string;
  type: Text;
  place: Text;
  track: Track;
  also?: Track;
  title: Text;
  observation: Text;
  limit: Text;
  sources: readonly [TimelineSource, ...TimelineSource[]];
}

interface TimelineEra {
  id: string;
  years: Text;
  title: Text;
  stops: readonly TimelineStop[];
}

const ch = (chapter: number, first: number, last = first): TimelineSource => ({ chapter, pages: [first, last] });
const bedirKhanSource: TimelineSource = {
  author: 'Mehmed Uzun', title: 'BEDIR KHAN', titleLang: 'en',
  locator: tr('Encyclopædia Iranica, vol. IV, p. 74', 'Encyclopædia Iranica, cilda IVan, r. 74', 'Encyclopædia Iranica، بەرگی IV، ل. ٧٤'),
  href: 'https://www.iranicaonline.org/articles/bedir-khan-badr-khan-d/',
};
// Isolate intact left-to-right titles and numeric ranges inside translated prose.
const ltr = (text: string) => `\u2066${text}\u2069`;

const kind = {
  poem: tr('Poetry', 'Helbest', 'شیعر'),
  press: tr('Printing press', 'Çapxane', 'چاپخانە'),
  paper: tr('Newspaper', 'Rojname', 'ڕۆژنامە'),
  magazine: tr('Periodical', 'Kovar', 'گۆڤار'),
  school: tr('Schooling', 'Xwendina li dibistanê', 'خوێندنی قوتابخانە'),
  textbook: tr('Textbook', 'Pirtûka dersê', 'کتێبی وانە'),
  constitution: tr('Constitution', 'Destûr', 'دەستوور'),
  alphabet: tr('Alphabet', 'Alfabe', 'ئەلفوبێ'),
  workshop: tr('Language workshop', 'Komxebata zimanî', 'گرووپی کاری زمان'),
};
const istanbul = tr('Istanbul', 'Stenbol', 'ئیستانبوڵ');
const damascus = tr('Damascus', 'Şam', 'دیمەشق');
const sulaimani = tr('Sulaimani, Iraq', 'Silêmanî, Iraq', 'سلێمانی، عێراق');
const yerevan = tr('Yerevan, Soviet Armenia', 'Rewan, Ermenistana Sovyetî', 'یەرەڤان، ئەرمەنستانی سۆڤیەتی');
const iraq = tr('Iraq', 'Iraq', 'عێراق');
const iran = tr('Iran', 'Îran', 'ئێران');

export const timelineModel = {
  stages: [
    {
      period: tr('6th–4th centuries BCE', 'Sedsalên 6–4 berî zayînê', 'سەدەکانی ٦–٤ پێش زایین'),
      title: tr('Proposed “Old Kurdish”', '«Kurdiya kevn» a pêşniyarkirî', '«کوردیی کۆن»ی پێشنیارکراو'),
      text: tr('Comparisons with Old Persian and Avestan help identify which older sound patterns Kurdish might have retained. Paul places some of the proposed changes before this period.', 'Berawirdkirina bi farisiya kevn û avestayî re dide nîşan ku dibe kurdî kîjan taybetiyên dengî yên kevn parastibin. Paul hin ji guhertinên pêşniyarkirî berî vê serdemê bi cih dike.', 'بەراورد لەگەڵ فارسیی کۆن و ئەڤێستایی یارمەتیدەرە بۆ زانینی ئەو تایبەتمەندییە دەنگییە کۆنانەی کە ڕەنگە کوردی پاراستبنی. Paul کاتی هەندێک لە گۆڕانە پێشنیارکراوەکان دەخاتە پێش ئەم سەردەمە.'),
    },
    {
      period: tr('3rd–7th centuries CE', 'Sedsalên 3–7 piştî zayînê', 'سەدەکانی ٣–٧ی زایینی'),
      title: tr('Proposed “Middle Kurdish”', '«Kurdiya navîn» a pêşniyarkirî', '«کوردیی ناوەڕاست»ی پێشنیارکراو'),
      text: tr('Middle Persian and Parthian supply written evidence for comparison. The Kurdish stage is inferred, not read from their texts. “Middle” here refers to a period, not to the modern variety Central Kurdish (Sorani).', 'Nivîsên farisiya navîn û partî ji bo berawirdê tên bikaranîn. Qonaxa kurdî ji berawirdê tê derxistin, ne ji xwendina wan nivîsan. «Navîn» li vir serdemekê dide naskirin, ne cureyê îroyîn, soranî.', 'دەقەکانی فارسیی ناوەڕاست و پارتی بۆ بەراورد بەکار دێن. قۆناغی کوردی لە بەراوردەکەوە دەردەهێنرێت، نەک لە خوێندنەوەی ئەو دەقانە. «ناوەڕاست» لێرەدا ئاماژە بە سەردەمێکە، نەک بە کوردیی ناوەندیی ئەمڕۆ، واتە سۆرانی.'),
    },
  ],
  source: ch(12, 326, 329),
};

export const timelineEras: readonly TimelineEra[] = [
  {
    id: 'early', years: tr('Before 1900', 'Berî 1900', 'پێش ١٩٠٠'),
    title: tr('Maps, verse and manuscripts', 'Nexşe, helbest û destnivîs', 'نەخشە، شیعر و دەستنووس'),
    stops: [
      {
        id: 'kashgari', year: '1073', type: tr('World map', 'Nexşeya cîhanê', 'نەخشەی جیهان'),
        place: tr('West and Central Asia', 'Asyaya Rojava û Navîn', 'ڕۆژئاوا و ناوەڕاستی ئاسیا'), track: 'maps',
        title: tr('The land of the Kurds on a world map', 'Welatê Kurdan li ser nexşeya cîhanê', 'خاکی کوردان لەسەر نەخشەی جیهان'),
        observation: tr('Mahmud al-Kashgari named the land of the Kurds on the Arabic world map accompanying his compendium of Turkic languages.', 'Mehmûdê Kaşxerî navê welatê Kurdan li ser nexşeya cîhanê ya bi erebî nivîsî; nexşe beşek ji berhema wî ya li ser zimanên tirkî bû.', 'مەحموودی کاشغەری ناوی خاکی کوردانی لەسەر نەخشەیەکی جیهان بە عەرەبی نووسی؛ نەخشەکە هاوپێچی بەرهەمەکەی بوو لەبارەی زمانە تورکییەکانەوە.'),
        limit: tr('1073 is the date given by Anonby and Sheyholislami. A place label is not a survey of where or how widely Kurdish was spoken.', 'Anonby û Sheyholislami nexşeyê bi sala 1073an dîrok dikin. Navê cihê li ser nexşeyê nayê wê wateyê ku me dizanibû kurdî li ku û heta çi radeyê dihat axaftin.', 'Anonby و Sheyholislami نەخشەکە بۆ ساڵی ١٠٧٣ دەگەڕێننەوە. ناوی شوێن لەسەر نەخشە نایسەلمێنێت کوردی لە کوێ و تا چەند بەرفراوانی دەگوترا.'),
        sources: [ch(15, 404, 405)],
      },
      {
        id: 'gorani', year: tr('14th–15th centuries', `Sedsalên ${ltr('14–15')}`, 'سەدەکانی ١٤–١٥'), type: kind.poem,
        place: tr('Erdelan literary sphere, present-day western Iran', 'Devera wêjeyî ya Erdelanê, rojavayê Îrana îro', 'ناوەندی ئەدەبیی ئەردەڵان، ڕۆژئاوای ئێرانی ئەمڕۆ'), track: 'literature',
        title: tr('A tradition of literary Gorani takes shape', 'Goranî di helbestê de cih digire', 'نەریتی ئەدەبیی گۆرانی شێوە دەگرێت'),
        observation: tr('Leezenberg traces an early phase of Gorani verse to these centuries. For the later courtly tradition, he points to poets associated with the Erdelan court at Sine (Sanandaj).', 'Leezenberg destpêka helbesta goranî vedigerîne van sedsalan. Ji bo kevneşopiya derbarê ya paşê, ew behsa helbestvanên girêdayî derbarê Erdelanê li Sinê dike.', 'Leezenberg قۆناغێکی سەرەتایی شیعری گۆرانی بۆ ئەم سەدانە دەگەڕێنێتەوە. بۆ نەریتی دواتری دەرباری، ئاماژە بە شاعیرانی پەیوەندیدار بە دەرباری ئەردەڵان لە سنە دەکات.'),
        limit: tr('This range dates a literary development, not one surviving copy. The written variety need not match any single local way of speaking.', 'Ev sedsal ji bo pêşketineke wêjeyî ne, ne ji bo destnivîseke mayî. Cureyê nivîskî ne mecbûr e bi axaftina devereke tenê re yek be.', 'ئەم سەدانە قۆناغێکی ئەدەبی دیاری دەکەن، نەک تەمەنی دەستنووسێکی ماوە. شێوەی نووسراو پێویست ناکات هاوتای شێوەزاری یەک ناوچە بێت.'),
        sources: [ch(17, 482, 483), ch(25, 634)],
      },
      {
        id: 'xani', year: tr('Late 17th century', 'Dawiya sedsala 17an', 'کۆتایی سەدەی ١٧'), type: kind.poem,
        place: tr('Northern Kurdish madrasa networks', 'Tora medreseyên kurdiya bakur', 'تۆڕی مەدرەسەکانی کوردیی باکوور'), track: 'literature', also: 'learning',
        title: tr('Ehmedê Xanî writes for learning as well as literature', 'Ehmedê Xanî hem ji bo hînkirinê hem ji bo wêjeyê dinivîse', 'ئەحمەدی خانی هەم بۆ فێرکردن و هەم بۆ ئەدەب دەنووسێت'),
        observation: tr(`Alongside ${ltr('Mem û Zîn')}, Xanî composed teaching texts in verse, including ${ltr('Nûbihara piçûkan')}, a rhymed Arabic–Kurdish vocabulary.`, `Xanî li kêleka ${ltr('Mem û Zîn')}ê berhemên hînkirinê bi helbest nivîsîn; ${ltr('Nûbihara piçûkan')} ferhengokeke erebî–kurdî ya bi serwa ye.`, `خانی لە پاڵ ${ltr('Mem û Zîn')} چەند دەقێکی فێرکاریی بە شیعر نووسی، لەوانە ${ltr('Nûbihara piçûkan')}، وشەنامەیەکی سەرواداری عەرەبی–کوردی.`),
        limit: tr('The period refers to composition, not printing. Teaching in a madrasa is not evidence that the same texts reached all learners.', 'Ev serdem dema nivîsînê ye, ne dema çapê. Bikaranîna wan di medreseyan de nayê wê wateyê ku berhem gihîştine hemû xwendekaran.', 'ئەم سەردەمە کاتی دانانی دەقەکانە، نەک چاپکردنیان. بەکارهێنانیان لە مەدرەسەدا نیشان نادات کە بە هەموو قوتابییەک گەیشتوون.'),
        sources: [ch(17, 483, 484)],
      },
      {
        id: 'tesrif', year: tr('Late 17th or early 18th century', 'Dawiya sedsala 17an an destpêka sedsala 18an', 'کۆتایی سەدەی ١٧ یان سەرەتای سەدەی ١٨'),
        type: tr('Teaching grammar', 'Rêzimana hînkirinê', 'ڕێزمانی فێرکاری'),
        place: tr('Madrasas in the northern Kurdish regions', 'Medreseyên deverên kurdî li bakur', 'مەدرەسەکانی ناوچە کوردییەکانی باکوور'), track: 'literature', also: 'learning',
        title: tr('A grammar explained in Kurdish', 'Rêziman bi kurdî tê ravekirin', 'ڕێزمان بە کوردی ڕوون دەکرێتەوە'),
        observation: tr(`In ${ltr('Tesrîf')}, Elî Teremaxî uses Kurdish prose to explain Kurdish grammar, adapting terms from the Arabic grammatical tradition.`, `Elî Teremaxî di ${ltr('Tesrîf')}ê de rêzimana kurdî bi pexşana kurdî rave dike û ji bo vê yekê têgînên kevneşopiya rêzimana erebî li gorî kurdî disazîne.`, `عەلی تەڕەماخی لە ${ltr('Tesrîf')}دا ڕێزمانی کوردی بە پەخشانی کوردی ڕوون دەکاتەوە و زاراوەکانی نەریتی ڕێزمانی عەرەبی بۆ ئەم مەبەستە دەگونجێنێت.`),
        limit: tr('Khezri gives an approximate date of composition. The work points to a learned use of Kurdish, not to one spelling or grammar enforced across the region.', 'Khezri dema nivîsînê bi texmînî dide. Berhem nîşan dide ku kurdî di xwendinê de dihat bikaranîn, ne ku li hemû deverê rastnivîs an rêzimaneke yekgirtî hebû.', 'Khezri کاتی نووسین بە خەمڵاندن دیاری دەکات. بەرهەمەکە بەکارهێنانی کوردی بۆ خوێندن نیشان دەدات، نەک سەپاندنی ڕێنووس یان ڕێزمانێکی یەکگرتوو بەسەر هەموو ناوچەکەدا.'),
        sources: [ch(25, 635, 636), ch(17, 483)],
      },
      {
        id: 'sulaimani-verse', year: tr('19th century', 'Sedsala 19an', 'سەدەی ١٩'), type: kind.poem,
        place: sulaimani, track: 'literature',
        title: tr('Sulaimani speech becomes a language of verse', 'Axaftina Silêmaniyê dibe zimanê helbestê', 'شێوەزاری سلێمانی دەبێتە زمانی شیعر'),
        observation: tr('In the later Baban period, poets including Nalî, Salim and Kurdî composed in the vernacular of Sulaimani, drawing too on Gorani and Persian vocabulary.', 'Di dema dawî ya Babaniyan de, helbestvanên wek Nalî, Salim û Kurdî bi zimanê gel ê Silêmaniyê nivîsîn û peyvên goranî û farisî jî bi kar anîn.', 'لە کۆتایی سەردەمی باباندا شاعیرانی وەک نالی، سالم و کوردی بە شێوەزاری خەڵکی سلێمانی شیعریان دانا و سوودیشیان لە وشەی گۆرانی و فارسی وەرگرت.'),
        limit: tr('This is a shift in some poets’ choice of written language, not a date for the origin of Sorani or the end of Gorani verse.', 'Ev guherîna zimanê nivîsê ye li cem hin helbestvanan; ne dîroka destpêka soranî ye, ne jî dawiya helbesta goranî.', 'ئەمە گۆڕانێکە لە هەڵبژاردنی زمانی نووسین لەلایەن هەندێک شاعیرەوە، نەک بەرواری سەرهەڵدانی سۆرانی یان کۆتایی شیعری گۆرانی.'),
        sources: [ch(17, 483, 484)],
      },
      {
        id: 'jaba-manuscripts', year: '1868', type: tr('Manuscript collection', 'Berhevoka destnivîsan', 'کۆمەڵەی دەستنووس'),
        place: tr('Smyrna and St Petersburg', 'Îzmîr û Sankt Petersburg', 'ئیزمیر و سانکت پیتەرسبۆرگ'), track: 'literature',
        title: tr('A Kurdish manuscript collection enters the library record', 'Berhevokeke destnivîsên kurdî tê tomarkirin', 'کۆمەڵەیەکی دەستنووسی کوردی لە کتێبخانە تۆمار دەکرێت'),
        observation: tr('August Jaba compiled a French catalogue in Smyrna. The Imperial Public Library in St Petersburg recorded the acquisition in its report for 1868. Manuscripts in the collection include poems and a Kurdish translation of a history.', 'August Jaba li Îzmîrê lîsteyeke bi fransî amade kir. Pirtûkxaneya Giştî ya Împaratoriyê li Sankt Petersburgê wergirtina berhevokê di rapora 1868an de tomar kir. Di berhevokê de helbest û wergera kurdî ya dîroknameyekê hene.', 'August Jaba لە ئیزمیر پێڕستێکی بە فەرەنسی ئامادە کرد. کتێبخانەی گشتیی ئیمپراتۆری لە سانکت پیتەرسبۆرگ وەرگرتنی کۆمەڵەکەی لە ڕاپۆرتی ١٨٦٨دا تۆمار کرد. شیعر و وەرگێڕانی کوردیی مێژوونامەیەک لە دەستنووسەکاندا هەن.'),
        limit: tr('1868 dates the catalogue and acquisition record, not the original composition or copying of every manuscript.', '1868 dîroka lîste û tomara wergirtinê ye, ne dîroka nivîsîn an kopîkirina her destnivîsekê.', '١٨٦٨ بەرواری پێڕست و تۆماری وەرگرتنە، نەک بەرواری دانان یان لەبەرنووسینەوەی هەموو دەستنووسەکان.'),
        sources: [{ author: 'О. В. Васильева', title: 'Собрание курдских рукописей Августа Жабы: история приобретения, описания и изучения', titleLang: 'ru', locator: tr('1868 acquisition file and library report', 'Dosyeya wergirtinê û rapora pirtûkxaneyê ya 1868an', 'دۆسیەی وەرگرتن و ڕاپۆرتی کتێبخانە بۆ ١٨٦٨'), href: 'https://expositions.nlr.ru/ex_manus/kurd/history.php' }, ch(25, 637)],
      },
      {
        id: 'kurdistan-egypt', year: '1898', type: kind.paper, place: tr('Egypt', 'Misir', 'میسر'), track: 'print',
        title: tr(`The newspaper ${ltr('Kurdistan')} starts in Egypt`, `Rojnameya ${ltr('Kurdistan')} li Misirê dest pê dike`, `ڕۆژنامەی ${ltr('Kurdistan')} لە میسر دەست پێ دەکات`),
        observation: tr('A member of the Bedir Khan family launched the newspaper in Egypt. The paper later appeared in Europe as well.', 'Endamek ji malbata Bedirxan rojname li Misirê derxist. Rojname paşê li Ewropayê jî derket.', 'ئەندامێکی بنەماڵەی بەدرخان ڕۆژنامەکەی لە میسر دەرکرد. دواتر لە ئەورووپاش دەرچوو.'),
        limit: tr('The launch dates a particular newspaper. It does not mark the beginning of written Kurdish or of Kurdish prose.', 'Ev sala weşandina rojnameyekê ye. Ne destpêka kurdiya nivîskî ye, ne jî destpêka pexşana kurdî.', 'ئەمە بەرواری دەستپێکی ڕۆژنامەیەکی دیاریکراوە، نەک دەستپێکی کوردیی نووسراو یان پەخشانی کوردی.'),
        sources: [ch(18, 497), bedirKhanSource],
      },
    ],
  },
  {
    id: 'print-era', years: tr('1900–1949', '1900–1949', ltr('١٩٠٠–١٩٤٩')),
    title: tr('New presses, parallel alphabets', 'Çapxaneyên nû, alfabayên cuda', 'چاپخانەی نوێ، ئەلفوبێی جیاواز'),
    stops: [
      {
        id: 'russian-kurmanji-school', year: '1913', type: kind.school, place: tr('Kurmanji-speaking region of present-day Iran', 'Devera kurmancîaxêv a Îrana îro', 'ناوچەی کورمانجی‌ئاخێوی ئێرانی ئەمڕۆ'), track: 'learning',
        title: tr('A school teaches through Kurmanji and Russian', 'Dibistanek bi kurmancî û rûsî ders dide', 'قوتابخانەیەک بە کورمانجی و ڕووسی وانە دەڵێتەوە'),
        observation: tr(`The association ${ltr('Komalley Cihandanî')} opened a school that used both Northern Kurdish and Russian to teach.`, `Komeleya ${ltr('Komalley Cihandanî')} dibistanek vekir ku tê de ders bi kurmancî û rûsî dihatin dayîn.`, `کۆمەڵەی ${ltr('Komalley Cihandanî')} قوتابخانەیەکی کردەوە کە وانەکانی بە کوردیی باکوور و ڕووسی دەگوتەوە.`),
        limit: tr('Both languages were media of instruction in this school. The school closed at the end of 1914; it was not a lasting system of provision.', 'Li vê dibistanê her du ziman ji bo dayîna dersan dihatin bikaranîn. Dibistan di dawiya 1914an de hat girtin; ev perwerde bi dom nebû.', 'لەو قوتابخانەیەدا هەردوو زمانەکە زمانی وانەوتنەوە بوون. قوتابخانەکە لە کۆتایی ١٩١٤ داخرا؛ سیستەمێکی بەردەوامی خوێندن نەبوو.'),
        sources: [ch(20, 535)],
      },
      {
        id: 'rasti', year: '1918', datetime: '1918-01-01', type: kind.paper, place: iraq, track: 'print',
        title: tr(`${ltr('Têgeyştinî Rastî')} puts Sorani into the news`, `${ltr('Têgeyştinî Rastî')} nûçeyan bi soranî diweşîne`, `${ltr('Têgeyştinî Rastî')} هەواڵ بە سۆرانی بڵاو دەکاتەوە`),
        observation: tr('The British military command published this newspaper in Central Kurdish. The Library of Congress lists its issue no. 1 under 1 January 1918.', 'Fermandariya leşkerî ya Brîtanyayê ev rojname bi kurdiya navîn weşand. Pirtûkxaneya Kongreyê jimara 1ê bi 1ê çileya 1918an tomar dike.', 'فەرماندەیی سوپای بەریتانیا ئەم ڕۆژنامەیەی بە کوردیی ناوەندی بڵاو دەکردەوە. کتێبخانەی کۆنگرێس ژمارەی ١ بە بەرواری ١ی کانوونی دووەمی ١٩١٨ تۆمار دەکات.'),
        limit: tr('Leezenberg gives 1918 for the start; Sheyholislami and Akin give 1917. The date shown here follows the surviving numbered issue, not a claim about when preparations began.', 'Leezenberg destpêkê dixe sala 1918an; Sheyholislami û Akin 1917an didin. Dîroka li vir li gor jimara ku maye ye, ne dîroka destpêka amadekariyê.', 'Leezenberg دەستپێک بۆ ١٩١٨ دەگەڕێنێتەوە؛ Sheyholislami و Akin ساڵی ١٩١٧ دەدەن. بەرواری ئێرە بەرواری ژمارەی ماوەیە، نەک بەرواری دەستپێکی ئامادەکارییەکان.'),
        sources: [{ author: 'Library of Congress', title: 'Understanding the Truth.', titleLang: 'en', locator: tr('Issue 1, 1 January 1918', 'Jimara 1ê, 1ê çileya 1918an', 'ژمارەی ١، ١ی کانوونی دووەمی ١٩١٨'), href: 'https://www.loc.gov/resource/gdcwdl.wdl_03270?st=list' }, ch(17, 484), ch(18, 498)],
      },
      {
        id: 'mem-print', year: '1919', type: tr('Printed edition', 'Çapa pirtûkê', 'چاپی کتێب'),
        place: istanbul, track: 'literature', also: 'print',
        title: tr(`${ltr('Mem û Zîn')} reaches print`, `${ltr('Mem û Zîn')} tê çapkirin`, `${ltr('Mem û Zîn')} چاپ دەکرێت`),
        observation: tr('Leezenberg dates the first printed edition of Ehmedê Xanî’s poem to 1919. A text composed centuries earlier now had a printed edition.', 'Leezenberg çapa yekem a helbesta Ehmedê Xanî bi sala 1919an dîrok dike. Bi vî awayî berhemeke ku bi sedsalan berê hatibû nivîsîn, ket çapê.', 'Leezenberg بەرواری یەکەم چاپی شیعرەکەی ئەحمەدی خانی بۆ ١٩١٩ دەگەڕێنێتەوە. دەقێک کە چەند سەدە پێشتر دانرابوو، لەم ساڵەدا چاپ کرا.'),
        limit: tr('The first printing is not the first circulation of the poem. The edition alone does not tell us how widely it was read.', 'Çapa yekem ne destpêka belavbûna helbestê ye. Ji çapê bi tenê nayê zanîn ku helbest çiqas hat xwendin.', 'یەکەم چاپ بە مانای یەکەم بڵاوبوونەوەی شیعرەکە نییە. چاپەکە بە تەنیا نایڵێت چەند بەرفراوان خوێندراوەتەوە.'),
        sources: [ch(17, 483, 484), { author: 'Michiel Leezenberg', title: '“The Kurds Have Not Made Love Their Aim”: Love, Sexuality, Gender, and Drag in Ehmedê Xanî’s Mem û Zîn', titleLang: 'en', locator: tr('Note 8', 'Têbîniya 8', 'تێبینیی ٨'), href: 'https://www.cambridge.org/core/journals/international-journal-of-middle-east-studies/article/kurds-have-not-made-love-their-aim-love-sexuality-gender-and-drag-in-ehmede-xanis-mem-u-zin/BDDB73EEE4B047C51C39C1160425F3F4#fn8' }],
      },
      {
        id: 'hevi-coursebook', year: '1921', type: kind.textbook, place: istanbul, track: 'print', also: 'learning',
        title: tr('Two varieties in one coursebook', 'Du cureyên kurdî di pirtûkeke dersê de', 'دوو شێوەی کوردی لە یەک کتێبی وانەدا'),
        observation: tr(`Student members of the Hêvî committee published ${ltr('Hînkerê Zimanê Kurdî')} for teaching both Northern and Central Kurdish.`, `Xwendekarên komîteya Hêvî ${ltr('Hînkerê Zimanê Kurdî')} ji bo hînkirina kurdiya bakur û ya navîn weşandin.`, `ئەندامە خوێندکارەکانی کۆمیتەی هێڤی ${ltr('Hînkerê Zimanê Kurdî')}یان بۆ فێرکردنی هەردوو شێوەی کوردیی باکوور و ناوەندی بڵاو کردەوە.`),
        limit: tr('The date is for publication. The book shows what its makers wanted to teach, not which schools used it or what their pupils learned.', 'Ev sala weşanê ye. Pirtûk dide nîşan ku amadekaran dixwest çi hîn bikin, ne ku kîjan dibistanan ew bi kar anîn an şagirtan çi hîn bûn.', 'ئەم ساڵە بەرواری بڵاوکردنەوەیە. کتێبەکە دەریدەخات ئامادەکاران دەیانویست چی فێر بکەن، نەک کام قوتابخانە بەکاری هێنا یان قوتابییەکان چی فێر بوون.'),
        sources: [ch(16, 468), ch(20, 535), {
          author: 'Mesut Arslan', title: 'KURDISH BOOK PUBLISHING DURING OTTOMAN ERA (1844-1923)', titleLang: 'en',
          locator: tr(`Section 1.2.3.8, original edition`, `Beşa 1.2.3.8, çapa eslî`, `بەشی ${ltr('١.٢.٣.٨')}، چاپی ڕەسەن`),
          href: 'https://www.kurdolojiakademi.net/wp-content/uploads/2021/11/Kitaben-Kurdi.pdf#page=133',
        }],
      },
      {
        id: 'shems-school', year: '1922', type: kind.alphabet, place: tr('Tbilisi, Soviet Georgia', 'Tiflîs, Gurcistana Sovyetî', 'تفلیس، گورجستانی سۆڤیەتی'), track: 'learning', also: 'print',
        title: tr('The Shems alphabet and a school in Tbilisi', 'Alfabeya Shems û dibistaneke li Tiflîsê', 'ئەلفوبێی شەمس و قوتابخانەیەک لە تفلیس'),
        observation: tr('Hakov Lazo Ghazaryan and Ahmed Mirazi opened a school for Kurdish children the year after developing the Shems alphabet in 1921.', 'Hakov Lazo Ghazaryan û Ahmed Mirazi di 1921ê de alfabeya Shems amade kirin; sala din dibistanek ji bo zarokên kurd vekirin.', 'هاکۆڤ لازۆ غازاریان و ئەحمەد میرازی لە ١٩٢١ ئەلفوبێی شەمسیان ئامادە کرد؛ ساڵی دواتر قوتابخانەیەکیان بۆ منداڵانی کورد کردەوە.'),
        limit: tr('1922 dates the school, not the alphabet. This local initiative is distinct from the later Latin-based alphabet used in Soviet Armenian publishing.', '1922 sala vekirina dibistanê ye, ne sala amadekirina alfabeyê. Ev destpêşxeriya herêmî ji alfabeya paşê ya bi bingeha latînî ku di çapemeniya Ermenistana Sovyetî de hat bikaranîn cuda ye.', '١٩٢٢ بەرواری کردنەوەی قوتابخانەکەیە، نەک دانانی ئەلفوبێکە. ئەم دەستپێشخەرییە خۆجێییە جیاوازە لە ئەلفوبێی دواتر بە بنەمای لاتینی کە لە چاپەمەنیی ئەرمەنستانی سۆڤیەتی بەکار هات.'),
        sources: [ch(20, 544)],
      },
      {
        id: 'sidqi-wahby', year: tr('1928–1930', '1928–1930', ltr('١٩٢٨–١٩٣٠')), type: tr('School grammars', 'Rêzimanên dibistanê', 'ڕێزمانی قوتابخانە'),
        place: iraq, track: 'print', also: 'learning',
        title: tr('Two grammars, two approaches to spelling', 'Du rêziman, du rêbazên rastnivîsînê', 'دوو ڕێزمان، دوو ڕێبازی ڕێنووس'),
        observation: tr('Sa‘id Sidqi published a state-backed Central Kurdish grammar in 1928 that stayed closer to existing Arabic and Persian spelling conventions. Tawfiq Wahby proposed more extensive changes to Arabic-based spelling.', 'Seîd Sidqî di 1928an de bi piştgiriya dewletê rêzimaneke kurdiya navîn weşand ku nêzîktirî rêzikên nivîsandina erebî û farisî bû. Tewfîq Wehbî guhertinên berfirehtir ji bo rastnivîsîna bi bingeha erebî pêşniyar kirin.', 'سەعید سدقی لە ١٩٢٨ بە پشتیوانی دەوڵەت ڕێزمانێکی کوردیی ناوەندی بڵاو کردەوە کە لە ڕێنووسی باوی عەرەبی و فارسی نزیکتر بوو. تۆفیق وەهبی گۆڕانکاریی فراوانتری بۆ ڕێنووسی لەسەر بنەمای عەرەبی پێشنیار کرد.'),
        limit: tr('The teaching chapter dates Wahby’s publication to 1929; Leezenberg dates the grammar to 1929 but places its private publication the following year. State backing for Sidqi did not prevent writers from taking up Wahby’s spelling practices.', 'Beşa perwerdeyê weşana Wehbî dixe 1929an; Leezenberg rêzimanê bi 1929an dîrok dike, lê weşana wê ya taybet dixe sala din. Piştgiriya dewletê ji Sidqî re rê li ber bikaranîna rastnivîsîna Wehbî ji aliyê nivîskaran ve negirt.', 'بەشی فێرکردن چاپی ڕێزمانەکەی وەهبی بۆ ١٩٢٩ دەگەڕێنێتەوە؛ Leezenberg بەرهەمەکە بە ١٩٢٩ بەروار دەکات، بەڵام دەڵێت ساڵی دواتر بە شێوەی تایبەت چاپ کرا. پشتیوانیی دەوڵەت بۆ سدقی ڕێگری نەکرد کە نووسەران ڕێنووسی وەهبی بەکار بهێنن.'),
        sources: [ch(17, 484, 485), ch(20, 536)],
      },
      {
        id: 'riya-teze', year: '1930', type: kind.paper, place: yerevan, track: 'print',
        title: tr(`${ltr('Riya Teze')} puts a Soviet Kurdish alphabet to work`, `${ltr('Riya Teze')} alfabeyeke kurdî ya Sovyetê bi kar tîne`, `${ltr('Riya Teze')} ئەلفوبێیەکی کوردیی سۆڤیەتی بەکار دەهێنێت`),
        observation: tr('The Armenian Communist Party weekly began using the reformed Latin-based Kurdish alphabet that Akin dates to 1929.', 'Rojnameya heftane ya Partiya Komunîst a Ermenistanê dest bi bikaranîna alfabeya kurdî ya latînî kir ku li gor Akin di 1929an de hat sererastkirin.', 'هەفتەنامەی پارتی کۆمۆنیستی ئەرمەنستان دەستی کرد بە بەکارهێنانی ئەلفوبێی دەستکاریکراوی کوردی لەسەر بنەمای لاتینی، کە Akin دەیگەڕێنێتەوە بۆ ١٩٢٩.'),
        limit: tr('Akin records this alphabet in the paper from 1930 to 1938. It was not the same Latin alphabet used by Hawar in Damascus.', 'Akin bikaranîna vê alfabeyê di rojnameyê de ji 1930 heta 1938an tomar dike. Ev ne heman alfabeya latînî ye ku Hawar li Şamê bi kar anî.', 'Akin بەکارهێنانی ئەم ئەلفوبێیە لە ڕۆژنامەکەدا لە ١٩٣٠ تا ١٩٣٨ تۆمار دەکات. ئەمە هەمان ئەلفوبێی لاتینی نەبوو کە هاوار لە دیمەشق بەکاری دەهێنا.'),
        sources: [ch(16, 469), ch(20, 544)],
      },
      {
        id: 'local-languages-law', year: '1931', type: tr('Local Languages Law', 'Qanûna zimanên herêmî', 'یاسای زمانە ناوچەییەکان'),
        place: iraq, track: 'policy', also: 'learning',
        title: tr('Local legal roles for Kurdish', 'Rolên qanûnî yên kurdî li hin navçeyan', 'ڕۆڵی یاسایی ناوچەیی بۆ کوردی'),
        observation: tr('Parliament recognized Kurdish for administration and schooling only in specified districts. In schools, the law allowed Kurdish as the medium of instruction only at the elementary level. The law used the name “Kurdish” without choosing a variety.', 'Parlamentoyê kurdî ji bo karên îdarî û perwerdeyê tenê li navçeyên diyarkirî bi fermî nas kir. Li dibistanan, qanûnê tenê di asta seretayî de destûr da ku ders bi kurdî bên dayîn. Di qanûnê de navê «kurdî» hat bikaranîn, bê ku cureyek bê hilbijartin.', 'پەرلەمان کوردیی بۆ کارگێڕی و خوێندن تەنها لە قەزا دیاریکراوەکان بە ڕەسمی ناسی. لە قوتابخانەکاندا یاساکە تەنها لە ئاستی سەرەتایی ڕێگەی بە وانەوتنەوە بە کوردی دا. یاساکە ناوی «کوردی»ی بەکار هێنا، بەبێ دیاریکردنی شێوەیەک.'),
        limit: tr('Recognition was local, not nationwide. Leezenberg describes uneven enforcement, including a shift to Arabic curricula in Kirkuk and Mosul provinces.', 'Naskirina kurdî herêmî bû, ne li seranserê welêt. Leezenberg ji cîbicîkirineke ne yekreng behs dike, di nav de derbaskirina bernameyên dersê bo erebî li parêzgehên Kerkûk û Mûsilê.', 'ناسینەکە ناوچەیی بوو، نەک لە سەرانسەری وڵات. Leezenberg باس لە جێبەجێکردنی نایەکسان دەکات، لەوانە گۆڕینی بەرنامەی وانە بۆ عەرەبی لە پارێزگاکانی کەرکووک و مووسڵ.'),
        sources: [ch(17, 485), ch(18, 498)],
      },
      {
        id: 'hawar', year: '1932', datetime: '1932-05', type: kind.magazine, place: damascus, track: 'print',
        title: tr(`${ltr('Hawar')} begins in two scripts`, `${ltr('Hawar')} bi du xetan dest pê dike`, `${ltr('Hawar')} بە دوو خەت دەست پێ دەکات`),
        observation: tr('In May 1932 the first issue appeared with Arabic and Latin characters. The magazine gave readers a place to see the Latin alphabet in use.', 'Di gulana 1932an de jimara yekem bi tîpên erebî û latînî derket. Kovarê derfet da xwendevanan ku alfabeya latînî di nivîsên çapkirî de bibînin.', 'لە ئایاری ١٩٣٢ یەکەم ژمارە بە پیتی عەرەبی و لاتینی دەرچوو. گۆڤارەکە دەرفەتی بە خوێنەران دا ئەلفوبێی لاتینی لە نووسینی چاپکراودا ببینن.'),
        limit: tr('Two scripts describe the magazine’s early issues, not the choices of all Kurmanji writers.', 'Her du xet di jimarên destpêkê de bûn; ev nayê wê wateyê ku hemû nivîskarên kurmancî heman hilbijartin kirin.', 'دوو خەت تایبەتمەندیی ژمارە سەرەتاییەکانی گۆڤارەکە بوو، نەک هەڵبژاردنی هەموو نووسەرانی کورمانجی.'),
        sources: [ch(16, 469, 470)],
      },
      {
        id: 'hawar-latin', year: '1934', datetime: '1934-04', type: kind.alphabet, place: damascus, track: 'print',
        title: tr(`${ltr('Hawar')} moves to Latin characters only`, `${ltr('Hawar')} êdî tenê tîpên latînî bi kar tîne`, `${ltr('Hawar')} تەنها بە پیتی لاتینی دەنووسرێت`),
        observation: tr('Akin dates the Latin-only phase from issue 24 in April 1934. The magazine could print Kurdish and French while using only one script.', 'Li gor Akin, qonaxa ku kovar tenê bi tîpên latînî dihat çapkirin, bi jimara 24ê di nîsana 1934an de dest pê kir. Kovarê karî her du ziman, kurdî û fransî, bi heman xetî çap bike.', `بەپێی ${ltr('Akin')}، قۆناغی چاپکردنی گۆڤارەکە تەنها بە خەتی لاتینی بە ژمارەی ٢٤ لە نیسانی ١٩٣٤ دەستی پێ کرد. گۆڤارەکە دەیتوانی دەقی کوردی و فەرەنسی بە هەمان خەت چاپ بکات.`),
        limit: tr('A change of script is not a change to a single language, nor was it a region-wide spelling reform.', 'Guhertina xetê nayê wê wateyê ku kovar bû yekzimanî; ne reformeke rastnivîsînê ji bo hemû herêmê jî bû.', 'گۆڕینی خەت بە مانای یەک‌زمانی نییە و چاکسازیی ڕێنووس بۆ هەموو ناوچەکەش نەبوو.'),
        sources: [ch(16, 469)],
      },
      {
        id: 'jiyan', year: '1937', type: kind.press, place: sulaimani, track: 'print', also: 'literature',
        title: tr('Jiyan Press prints stories and translations', 'Çapxaneya Jiyan çîrok û werger çap dike', 'چاپخانەی ژیان چیرۆک و وەرگێڕان چاپ دەکات'),
        observation: tr('Pîremerd founded Jiyan Press. It published short stories and brought work by poets such as Mewlewi into Sorani translation.', 'Pîremêrd çapxaneya Jiyan ava kir. Çapxaneyê çîrokên kurt û wergerên soranî yên helbestên helbestvanên wek Mewlewî çap kirin.', 'پیرەمێرد چاپخانەی ژیانی دامەزراند. چاپخانەکە چیرۆکی کورت و وەرگێڕانی سۆرانیی بەرهەمی شاعیرانی وەک مەولەوی چاپ دەکرد.'),
        limit: tr('The year dates the press and not every edition. Mewlewi’s Gorani verse and a Sorani translation are different textual witnesses.', 'Ev sala damezrandina çapxaneyê ye, ne sala her çapekê. Helbesta goranî ya Mewlewî û wergera wê ya soranî du belgeyên cuda ne.', 'ئەم ساڵە بەرواری دامەزراندنی چاپخانەکەیە، نەک هەموو چاپێک. شیعرە گۆرانییەکەی مەولەوی و وەرگێڕانە سۆرانییەکەی دوو بەڵگەی دەقیی جیاوازن.'),
        sources: [ch(17, 486)],
      },
      {
        id: 'mahabad', year: '1946', type: tr('Regional language policy', 'Siyaseta zimanî ya herêmî', 'سیاسەتی زمانیی هەرێمی'),
        place: tr('Mahabad, Iran', 'Mehabad, Îran', 'مەهاباد، ئێران'), track: 'policy', also: 'print',
        title: tr('Kurdish in the Republic of Kurdistan at Mahabad', 'Kurdî li Komara Kurdistanê ya li Mehabadê', 'کوردی لە کۆماری کوردستان لە مەهاباد'),
        observation: tr(`The republic made Kurdish official in the region. Teachers taught Kurdish, radio carried Kurdish broadcasts, and a paper titled ${ltr('Kurdistan')} appeared.`, `Komarê kurdî li herêmê kir zimanê fermî. Mamosteyan kurdî hîn dikir, radyoyê bi kurdî weşan dikir û rojnameya ${ltr('Kurdistan')} derdiket.`, `کۆمار کوردیی کردە زمانی فەرمیی ناوچەکە. مامۆستایان کوردییان فێر دەکرد، ڕادیۆ بەرنامەی بە کوردی پەخش دەکرد و ڕۆژنامەیەک بە ناوی ${ltr('Kurdistan')} دەردەچوو.`),
        limit: tr('The status belongs to the short-lived republic, not to Iran nationwide. This paper is not the newspaper launched in Egypt in 1898.', 'Ev statû ji bo komara kurtjiyan bû, ne ji bo seranserê Îranê. Ev ne rojnameya ku di 1898an de li Misirê derket e.', 'ئەم پێگەیە تایبەت بوو بە کۆمارە کورت‌تەمەنەکە، نەک بە سەرانسەری ئێران. ئەمە ئەو ڕۆژنامەیە نییە کە لە ١٨٩٨ لە میسر دەستی پێ کرد.'),
        sources: [ch(18, 501), ch(25, 641), bedirKhanSource],
      },
    ],
  },
  {
    id: 'institutions', years: tr('1950–1999', '1950–1999', ltr('١٩٥٠–١٩٩٩')),
    title: tr('Schools and networks across borders', 'Dibistan û tor li derveyî sînoran', 'قوتابخانە و تۆڕ لەوپەڕی سنوورەکان'),
    stops: [
      {
        id: 'teachers-congress', year: '1960', datetime: '1960-08', type: tr('Teachers’ congress', 'Kongreya mamosteyan', 'کۆنگرێسی مامۆستایان'),
        place: tr('Iraqi Kurdistan', 'Kurdistana Iraqê', 'کوردستانی عێراق'), track: 'learning', also: 'policy',
        title: tr('Teachers choose a basis for standard Kurdish', 'Mamoste bingehek ji bo kurdiya standard destnîşan dikin', 'مامۆستایان بنەمایەک بۆ کوردیی ستاندارد دیاری دەکەن'),
        observation: tr('In August the Second Congress of the Kurdish Teachers named Central Kurdish as the basis for a standard in Iraqi Kurdistan. It encouraged drawing on vocabulary and grammatical features from other Kurdish varieties.', 'Di tebaxê de Kongreya Duyem a Mamosteyên Kurd kurdiya navîn kir bingeha kurdiya standard li Kurdistana Iraqê. Kongreyê pêşniyar kir ku ji peyv û taybetiyên rêzimanî yên cureyên din ên kurdî jî sûd bê wergirtin.', 'لە ئابدا دووەم کۆنگرێسی مامۆستایانی کورد، کوردیی ناوەندیی کردە بنەمای کوردیی ستاندارد لە کوردستانی عێراق. کۆنگرێسەکە هانی سوودوەرگرتنی لە وشە و تایبەتمەندییە ڕێزمانییەکانی شێوەکانی دیکەی کوردی دا.'),
        limit: tr('This was a recommendation by a congress. It is not evidence that every school adopted one form of Kurdish.', 'Ev pêşniyara kongreyekê bû. Ji vê nayê derxistin ku hemû dibistanan cureyekî kurdî pejirand.', 'ئەمە پێشنیاری کۆنگرێسێک بوو. بەڵگە نییە کە هەموو قوتابخانەکان هەمان شێوەی کوردییان پەسەند کردبێت.'),
        sources: [ch(18, 498)],
      },
      {
        id: 'iraq-accord', year: '1970', datetime: '1970-03-11', type: tr('Autonomy agreement', 'Peymana xweseriyê', 'ڕێککەوتنی خۆبەڕێوەبردن'),
        place: iraq, track: 'policy', also: 'learning',
        title: tr('Kurdish-medium schooling expands after the accord', 'Piştî peymanê perwerdeya bi kurdî berfireh dibe', 'دوای ڕێککەوتنەکە خوێندن بە کوردی فراوان دەبێت'),
        observation: tr('The March accord specified Kurdish as the language of instruction in Kurdish-majority areas. The education chapter describes the expansion of Kurdish-medium teaching through grade 12.', 'Peymana adarê li deverên ku piraniya niştecihan Kurd bûn, kurdî wek zimanê dayîna dersan destnîşan kir. Beşa perwerdeyê berfirehbûna perwerdeya bi kurdî heta pola 12an vedibêje.', 'ڕێککەوتنی ئادار کوردیی وەک زمانی وانەوتنەوە لە ناوچە زۆرینە کوردنشینەکان دیاری کرد. بەشی فێرکردن باس لە فراوانبوونی خوێندن بە کوردی تا پۆلی ١٢ دەکات.'),
        limit: tr('Some areas, including Kirkuk, remained disputed. The expansion after the accord is not evidence that provision continued uninterrupted.', 'Hin dever, wek Kerkûk, di nîqaşê de man. Berfirehbûna piştî peymanê nîşan nade ku perwerdeya bi kurdî bê navber berdewam kir.', 'هەندێک ناوچە، لەوانە کەرکووک، هەر لەسەر ناکۆک مایەوە. فراوانبوونی دوای ڕێککەوتنەکە بەڵگەی بەردەوامیی خوێندن بەبێ پچڕان نییە.'),
        sources: [ch(18, 498, 499), ch(20, 537)],
      },
      {
        id: 'stockholm', year: '1976', type: tr('Heritage-language classes', 'Dersên zimanê mîrasî', 'وانەکانی زمانی میراتی'),
        place: tr('Stockholm, Sweden', 'Stockholm, Swêd', 'ستۆکهۆڵم، سوید'), track: 'diaspora', also: 'learning',
        title: tr('A Stockholm municipality offers Kurdish', 'Şaredariyek li Stockholmê dersên kurdî pêşkêş dike', 'شارەوانییەک لە ستۆکهۆڵم وانەی کوردی دابین دەکات'),
        observation: tr('Sharifi and colleagues date the first municipal offering in Stockholm to 1976. Training for Kurdish teachers followed in Stockholm a decade later.', 'Sharifi û hevkarên wî pêşkêşkirina dersên yekem ên şaredariyê li Stockholmê bi 1976an dîrok dikin. Deh sal şûnda perwerdekirina mamosteyên kurdî li Stockholmê dest pê kir.', 'Sharifi و هاوکارانی بەرواری یەکەم وانەکانی شارەوانی لە ستۆکهۆڵم بۆ ١٩٧٦ دەگەڕێننەوە. دە ساڵ دواتر ڕاهێنانی مامۆستایانی کوردی لە ستۆکهۆڵم دەستی پێ کرد.'),
        limit: tr('This was a class in the language, not a switch to Kurdish as the medium of schooling throughout Sweden.', 'Ev dersa zimanî bû, ne guherîna zimanê perwerdeyê bo kurdî li seranserê Swêdê.', 'ئەمە وانەی فێربوونی زمان بوو، نەک گۆڕینی زمانی خوێندن بۆ کوردی لە سەرانسەری سوید.'),
        sources: [ch(23, 607)],
      },
      {
        id: 'iran-constitution', year: '1979', type: kind.constitution, place: iran, track: 'policy', also: 'learning',
        title: tr('Iran’s constitution permits some uses of local languages', 'Destûra Îranê destûrê dide hin bikaranînên zimanên herêmî', 'دەستووری ئێران ڕێ بە هەندێک بەکارهێنانی زمانە ناوچەییەکان دەدات'),
        observation: tr('Article 15 keeps Persian as the official language and script. It permits local and ethnic languages in media and allows their literature to be taught alongside Persian.', 'Madeya 15an farisî wek ziman û xeta fermî diparêze. Ew destûrê dide bikaranîna zimanên herêmî û etnîkî di medyayê de û hînkirina wêjeya wan li kêleka farisî.', 'ماددەی ١٥ فارسی وەک زمان و خەتی فەرمی دەپارێزێت. ڕێ بە بەکارهێنانی زمانە ناوچەیی و ئەتنیکییەکان لە میدیا و وانەوتنەوەی ئەدەبی ئەو زمانانە لە پاڵ فارسیدا دەدات.'),
        limit: tr('The article does not name Kurdish. Permission to teach literature is not a requirement to teach other subjects through Kurdish.', 'Made navê kurdî nade. Destûra hînkirina wêjeyê nayê wê wateyê ku dersên din jî divê bi kurdî bên dayîn.', 'ماددەکە ناوی کوردی ناهێنێت. ڕێپێدان بە وانەوتنەوەی ئەدەب پابەندکردن نییە بە وتنەوەی وانەکانی دیکە بە کوردی.'),
        sources: [ch(18, 501)],
      },
      {
        id: 'seminera-kurmanci', year: '1987', type: kind.workshop, place: tr('Paris and other European cities', 'Parîs û bajarên din ên Ewropayê', 'پاریس و شارەکانی دیکەی ئەورووپا'), track: 'diaspora', also: 'print',
        title: tr(`${ltr('Semînera Kurmancî')} begins collecting words`, `${ltr('Semînera Kurmancî')} dest bi berhevkirina peyvan dike`, `${ltr('Semînera Kurmancî')} دەست بە کۆکردنەوەی وشە دەکات`),
        observation: tr('Founded by the Kurdish Institute of Paris, the workshop collected vocabulary from printed literature, field surveys and performers’ songs. The group also proposed terms for new uses.', 'Enstîtuya Kurdî ya Parîsê komxebat ava kir. Komxebatê ji wêjeya çapkirî, lêkolînên meydanî û stranên dengbêjan peyv berhev kirin û ji bo bikaranînên nû peyv pêşniyar kirin.', 'ئینستیتووی کوردیی پاریس گرووپەکەی دامەزراند. گرووپەکە لە ئەدەبی چاپکراو، توێژینەوەی مەیدانی و گۆرانیی دەنگبێژان وشەی کۆ کردەوە و وشەشی بۆ بەکارهێنانی نوێ پێشنیار کرد.'),
        limit: tr('1987 dates the founding, not all the work of the group. A word collected in use and a newly proposed term are different kinds of evidence.', 'Sala 1987an sala damezrandinê ye, ne sala hemû karên komê. Peyveke ku di bikaranînê de hatiye tomarkirin û peyveke ku nû hatiye pêşniyarkirin, du cure delîl in.', '١٩٨٧ بەرواری دامەزراندنە، نەک بەرواری هەموو کارەکانی گرووپەکە. وشەی تۆمارکراو لە بەکارهێناندا و وشەی تازە پێشنیارکراو دوو جۆری جیاوازی بەڵگەن.'),
        sources: [ch(16, 473)],
      },
      {
        id: 'bremen', year: '1993', type: tr('Heritage-language classes', 'Dersên zimanê mîrasî', 'وانەکانی زمانی میراتی'),
        place: tr('Bremen, Germany', 'Bremen, Almanya', 'برێمن، ئەڵمانیا'), track: 'diaspora', also: 'learning',
        title: tr('Kurdish heritage classes start in Bremen', 'Dersên kurdî yên mîrasî li Bremenê dest pê dikin', 'وانەی کوردی وەک زمانی میراتی لە برێمن دەست پێ دەکات'),
        observation: tr('Sharifi and colleagues trace Kurdish heritage teaching in Germany to classes in Bremen. Their account also documents offerings in other federal states later on.', 'Sharifi û hevkarên wî destpêka dersên kurdî yên mîrasî li Almanyayê vedigerînin dersên li Bremenê. Ew dersên ku paşê li eyaletên din hatin dayîn jî tomar dikin.', 'Sharifi و هاوکارانی سەرەتای وانەی کوردی وەک زمانی میراتی لە ئەڵمانیا بۆ وانەکانی برێمن دەگەڕێننەوە. ئەوان وانەکانی دواتر لە ویلایەتەکانی دیکەش تۆمار دەکەن.'),
        limit: tr('This date is for Bremen. Availability in later years varied by state and school; it was not a uniform national programme.', 'Ev dîrok ji bo Bremenê ye. Di salên paşê de li gor eyalet û dibistanê derfetên cuda hebûn; ev ne bernameyeke yekgirtî ya seranserê welêt bû.', 'ئەم بەروارە بۆ برێمنە. لە ساڵانی دواتردا دابینکردنی وانەکان بەپێی ویلایەت و قوتابخانە دەگۆڕا؛ بەرنامەیەکی یەکگرتووی سەرانسەری نەبوو.'),
        sources: [ch(23, 606)],
      },
      {
        id: 'vate', year: '1996', type: kind.workshop, place: tr('European diaspora', 'Diasporaya Ewropayê', 'دیاسپۆرای ئەورووپا'), track: 'diaspora', also: 'print',
        title: tr('The Vate Group works on written Zazaki', 'Koma Vate li ser zazakiya nivîskî dixebite', 'گرووپی Vate لەسەر زازاکیی نووسراو کار دەکات'),
        observation: tr('Founded in Europe, Vate developed written conventions for Zazaki using the Kurdish Latin-based alphabet. Later works include dictionaries and a spelling guide.', 'Koma Vate li Ewropayê ava bû û bi alfabeya kurdî ya latînî rêzikên nivîsandina zazakî pêş xist. Di nav berhemên paşê de ferheng û rêbereke rastnivîsînê hene.', 'گرووپی Vate لە ئەورووپا دامەزرا و بە ئەلفوبێی کوردی لەسەر بنەمای لاتینی ڕێساکانی نووسینی زازاکیی پەرە پێ دا. لە بەرهەمەکانی دواتریدا فەرهەنگ و ڕێبەری ڕێنووس هەن.'),
        limit: tr('A shared alphabet does not make written Zazaki and Kurmanji one standard. Dogan and Paul also describe competing spelling conventions among Zazaki writers.', 'Alfabeyeke hevpar zazakî û kurmancî nake standardekî yekane. Dogan û Paul behsa rêbazên din ên rastnivîsînê li cem nivîskarên zazakî jî dikin.', 'ئەلفوبێی هاوبەش زازاکی و کورمانجیی نووسراو ناکاتە یەک ستاندارد. Dogan و Paul باس لە ڕێنووسی جیاواز لەنێو نووسەرانی زازاکیشدا دەکەن.'),
        sources: [ch(16, 472), ch(6, 163)],
      },
    ],
  },
  {
    id: 'recent', years: tr('2000 onward', 'Ji 2000an û pê ve', 'لە ٢٠٠٠ بەدواوە'),
    title: tr('Recognition, classrooms and new materials', 'Naskirina fermî, ders û materyalên nû', 'ناسینی فەرمی، پۆل و کەرەستەی نوێ'),
    stops: [
      {
        id: 'iraq-constitution', year: '2005', type: kind.constitution, place: iraq, track: 'policy',
        title: tr('Kurdish gains federal recognition', 'Kurdî statûya fermî ya federal distîne', 'کوردی پێگەی فەرمیی فیدراڵی وەردەگرێت'),
        observation: tr('Article 4 of Iraq’s constitution recognizes Kurdish alongside Arabic as an official language. It does not specify a variety of Kurdish.', 'Madeya 4an a destûra Iraqê kurdî li kêleka erebî wek zimanê fermî nas dike. Made cureyekî kurdî destnîşan nake.', 'ماددەی ٤ی دەستووری عێراق کوردی لە پاڵ عەرەبی بە زمانی فەرمی دەناسێت. ماددەکە شێوەیەکی دیاریکراوی کوردی ناونابات.'),
        limit: tr('The article sets out official status. It does not tell us which variety is used in each office or school, or how fully the provisions were put into practice.', 'Made statûya fermî destnîşan dike. Ji wê nayê zanîn li her nivîsgeh an dibistanekê kîjan cure tê bikaranîn an biryar çiqas hatine cîbicîkirin.', 'ماددەکە پێگەی فەرمی دیاری دەکات. نایڵێت لە هەر نووسینگە یان قوتابخانەیەکدا کام شێوە بەکار دەهێنرێت یان بڕگەکان تا چەند جێبەجێ کراون.'),
        sources: [ch(18, 500), { author: 'Constitute', title: 'Iraq 2005', titleLang: 'en', locator: tr('Article 4', 'Madeya 4an', 'ماددەی ٤'), href: 'https://www.constituteproject.org/constitution/Iraq_2005.html' }],
      },
      {
        id: 'hawrami-petition', year: '2006', datetime: '2006-10', type: tr('Language-rights petition', 'Daxwaznameya mafên zimanî', 'داواکاریی مافە زمانییەکان'),
        place: tr('Kurdistan Region, Iraq', 'Herêma Kurdistanê, Iraq', 'هەرێمی کوردستان، عێراق'), track: 'policy',
        title: tr('Hawrami advocates ask for recognition', 'Parêzvanên hewramî naskirina fermî dixwazin', 'داکۆکیکارانی هەورامی داوای ناسینی فەرمی دەکەن'),
        observation: tr('In October, Hawrami writers and cultural activists petitioned the regional government for legal recognition of Hawrami. They called for its use in education and as an alternative language of administration in Hawraman.', 'Di cotmehê de nivîskar û çalakvanên çandî yên hewramî daxwaznameyek ji bo naskirina qanûnî ya hewramî pêşkêşî hukûmeta herêmê kirin. Wan xwest ku li Hewramanê hewramî di perwerdeyê de bê bikaranîn û bibe zimanekî alternatîf ji bo karên îdarî.', 'لە تشرینی یەکەمدا نووسەران و چالاکوانانی کەلتووریی هەورامی داواکارییەکیان بۆ ناسینی یاسایی هەورامی پێشکەشی حکوومەتی هەرێم کرد. داوایان کرد هەورامی لە هەورامان بۆ خوێندن و وەک زمانێکی جێگرەوە بۆ کارگێڕی بەکار بهێنرێت.'),
        limit: tr('The petition documents a demand, not a policy enacted by the government. Leezenberg reports no action on it.', 'Daxwazname daxwazekê belge dike, ne siyasetekê ku hukûmetê pejirandibe. Leezenberg dibêje ku gavek nehat avêtin.', 'داواکارییەکە خواستێک تۆمار دەکات، نەک سیاسەتێک کە حکوومەت پەسەندی کردبێت. Leezenberg دەڵێت هیچ هەنگاوێک بۆی نەنرا.'),
        sources: [ch(17, 487)],
      },
      {
        id: 'duhok-bahdini', year: tr('By 2012', 'Heta sala 2012an', 'تا ساڵی ٢٠١٢'), datetime: '2012', type: tr('Schooling report', 'Rapora perwerdeyê', 'ڕاپۆرتی خوێندن'),
        place: tr('Duhok province, Iraq', 'Parêzgeha Dihokê, Iraq', 'پارێزگای دهۆک، عێراق'), track: 'learning',
        title: tr('Bahdini is already the language of instruction', 'Behdînî jixwe zimanê dayîna dersan bû', 'بادینی ببووە زمانی وانەوتنەوە'),
        observation: tr('Sheyholislami and Akin report that by 2012, Bahdini, a Northern Kurdish variety, was already the medium of instruction from kindergarten through grade 12 in Duhok province.', 'Sheyholislami û Akin dibêjin ku di sala 2012an de behdînî, cureyekî kurdiya bakur, li parêzgeha Dihokê jixwe ji baxçeyê zarokan heta pola 12an zimanê dayîna dersan bû.', `بەپێی ${ltr('Sheyholislami')} و ${ltr('Akin')}، تا ساڵی ٢٠١٢ بادینی، شێوەیەکی کوردیی باکوور، لە پارێزگای دهۆک لە باخچەی ساوایانەوە تا پۆلی ١٢ ببووە زمانی وانەوتنەوە.`),
        limit: tr('This is the authors’ benchmark for teaching other subjects through Bahdini. It is not a common start date for every school or a claim about provision today.', 'Ev sala referansê ya nivîskaran e ji bo dayîna dersên din bi behdînî. Ne sala destpêka hemû dibistanan e, ne jî agahiyeke li ser rewşa îro ye.', 'ئەمە ساڵی بەڵگەی نووسەرانە بۆ وانەوتنەوەی بابەتەکانی دیکە بە بادینی. نەک بەروارێکی هاوبەشی دەستپێک بۆ هەموو قوتابخانەکانە و نەک زانیارییەکە لەبارەی دۆخی ئەمڕۆوە.'),
        sources: [ch(18, 499, 500), ch(20, 537)],
      },
      {
        id: 'turkey-electives', year: '2012', type: kind.school, place: tr('Turkey', 'Tirkiye', 'تورکیا'), track: 'learning', also: 'policy',
        title: tr('Public schools pilot Kurmanji and Zazaki electives', 'Dibistanên dewletê dersên hilbijartî yên kurmancî û zazakî diceribînin', 'قوتابخانە حکوومییەکان وانەی هەڵبژاردەیی کورمانجی و زازاکی تاقی دەکەنەوە'),
        observation: tr('A pilot in public secondary education offered Northern Kurdish and Zazaki (Kirmancki) as elective language courses.', 'Di dibistanên navîn ên dewletê de bernameyeke ceribandinê dersên hilbijartî yên kurdiya bakur û zazakî (kirmanckî) pêşkêş kirin.', 'بەرنامەیەکی تاقیکردنەوە لە خوێندنی ناوەندیی حکوومیدا وانەی هەڵبژاردەیی کوردیی باکوور و زازاکی (کرمانجکی) پێشکەش کرد.'),
        limit: tr('An elective offers instruction in the language as a subject. It does not make that language the medium for mathematics, science or the rest of the curriculum.', 'Dersa hilbijartî zimanê xwe hîn dike. Nayê wê wateyê ku dersên matematîk, zanist an dersên din jî bi wî zimanî bên dayîn.', 'لە وانەی هەڵبژاردەییدا خودی زمان فێر دەکرێت. ئەمە بە مانای وانەوتنەوەی بیرکاری، زانست یان بابەتەکانی دیکە بەو زمانە نییە.'),
        sources: [ch(18, 503, 504), ch(16, 472)],
      },
      {
        id: 'kobani', year: '2012', datetime: '2012-09', type: kind.school, place: tr('Kobani, Syria', 'Kobanî, Sûriye', 'کۆبانی، سووریا'), track: 'learning', also: 'policy',
        title: tr('Kurdish teaching begins in Kobani', 'Hînkirina kurdî li Kobanî dest pê dike', 'فێرکردنی کوردی لە کۆبانی دەست پێ دەکات'),
        observation: tr('The policy chapter dates the start of Kurdish teaching in Kobani to September 2012. Its account places this local initiative in a broader multilingual education project.', 'Beşa siyaseta zimanî destpêka hînkirina kurdî li Kobanî dixe îlona 2012an. Ew vê destpêşxeriya herêmî di çarçoveya perwerdeyeke pirzimanî de vedibêje.', 'بەشی سیاسەتی زمان دەستپێکی فێرکردنی کوردی لە کۆبانی بۆ ئەیلوولی ٢٠١٢ دەگەڕێنێتەوە. ئەم دەستپێشخەرییە خۆجێییە لە چوارچێوەی پڕۆژەیەکی فراوانتری پەروەردەی فرەزمانیدا باس دەکرێت.'),
        limit: tr('This is a local date, not the start of a single Syrian curriculum. The chapter distinguishes Kurdish, Arabic and Aramaic curricula in the autonomous region.', 'Ev dîrok herêmî ye, ne destpêka bernameyeke yekgirtî li Sûriyê. Beş li herêma xweser bernameyên kurdî, erebî û aramî ji hev cuda dike.', 'ئەم بەروارە خۆجێییە، نەک دەستپێکی بەرنامەیەکی یەکگرتووی سووریا. بەشەکە بەرنامەکانی خوێندن بە کوردی، عەرەبی و ئارامی لە هەرێمی خۆبەڕێوەبەر لە یەک جیا دەکاتەوە.'),
        sources: [ch(18, 506, 507)],
      },
      {
        id: 'spelling-guide', year: '2019', type: tr('Spelling guide', 'Rêbera rastnivîsînê', 'ڕێبەری ڕێنووس'),
        place: tr('Turkey', 'Tirkiye', 'تورکیا'), track: 'print',
        title: tr('A guide recommends Kurmanji spellings', 'Rêberek rastnivîsîna kurmancî pêşniyar dike', 'ڕێبەرێک شێوەی ڕێنووسی کورمانجی پێشنیار دەکات'),
        observation: tr(`${ltr('Rêbera Rastnivîsînê')} builds on the Hawar alphabet. For the third-person singular present (“comes”), the guide recommends ${ltr('dihê')}; Akin reports finding ${ltr('tê')} in an online search.`, `${ltr('Rêbera Rastnivîsînê')} li ser bingeha alfabeya Hawar hatiye amadekirin. Ji bo kesê sêyem ê yekjimar di dema niha de, rêber ${ltr('dihê')} wek forma lêkera hatinê pêşniyar dike; Akin dibêje ku di lêgerîneke li ser înternetê de ${ltr('tê')} dîtiye.`, `${ltr('Rêbera Rastnivîsînê')} لەسەر بنەمای ئەلفوبێی هاوار دانراوە. بۆ کەسی سێیەمی تاک لە کاتی ئێستادا، ڕێبەرەکە ${ltr('dihê')} وەک شێوەی کرداری «هاتن» پێشنیار دەکات؛ ${ltr('Akin')} دەڵێت لە گەڕانێکی ئینتەرنێتیدا ${ltr('tê')}ی دۆزیوەتەوە.`),
        limit: tr('A spelling guide tells us what its authors recommend. It is not a transcript of speech or a complete description of how writers spell.', 'Rêbera rastnivîsînê pêşniyarên nivîskarên xwe dide. Ne tomara axaftinê ye, ne jî danasîneke temam a nivîsandina nivîskaran.', 'ڕێبەری ڕێنووس پێشنیاری نووسەرانی خۆی دەخاتە ڕوو. نە تۆماری ئاخاوتنە و نە وەسفێکی تەواوە لە چۆنیەتیی نووسینی نووسەران.'),
        sources: [ch(16, 474, 475)],
      },
      {
        id: 'nashville', year: tr('2019–2020 school year', 'Sala xwendinê ya 2019–2020', `ساڵی خوێندنی ${ltr('٢٠١٩–٢٠٢٠')}`),
        type: tr('Planned elective', 'Dersa hilbijartî ya plankirî', 'وانەی هەڵبژاردەیی پلاندانراو'),
        place: tr('Nashville, United States', 'Nashville, Dewletên Yekbûyî yên Amerîkayê', 'ناشڤیل، ویلایەتە یەکگرتووەکان'), track: 'diaspora', also: 'learning',
        title: tr('Nashville’s planned Kurdish elective does not open', 'Dersa hilbijartî ya kurdî ku li Nashvilleê hatibû plankirin venabe', 'وانەی هەڵبژاردەیی کوردی کە لە ناشڤیل پلانی بۆ دانرابوو ناکرێتەوە'),
        observation: tr('The local education board approved Kurdish as a high-school elective and scheduled classes for this school year. The authors report funding and enrolment obstacles that prevented the classes from taking place.', 'Desteya perwerdeyê ya herêmî kurdî wek derseke hilbijartî ya lîseyê pejirand û ji bo vê sala xwendinê ders dan bernameyê. Li gor nivîskaran, kêmbûna pere û hejmara qeydkirî rê li ber vekirina dersan girt.', 'دەستەی پەروەردەی ناوچەکە کوردیی وەک وانەیەکی هەڵبژاردەیی ئامادەیی پەسەند کرد و وانەکانی بۆ ئەم ساڵە دانا. نووسەران باس لە کێشەی دارایی و کەمیی ژمارەی تۆماربووان دەکەن کە ڕێگرییان لە کردنەوەی وانەکان کرد.'),
        limit: tr('This is the planned school year, not a launch date. It does not rule out teaching organised outside the public-school elective.', 'Ev sala plankirî ye, ne dîroka destpêka dersan. Ev nayê wê wateyê ku li derveyî wê bernameya dibistana dewletê ders nehatine dayîn.', 'ئەمە ساڵی پلاندانراوە، نەک بەرواری کردنەوەی وانە. ئەمە فێرکردن لە دەرەوەی بەرنامەی وانە هەڵبژاردەییەکەی قوتابخانەی حکوومی ڕەت ناکاتەوە.'),
        sources: [ch(23, 610)],
      },
      {
        id: 'heritage-study', year: '2021', type: tr('Teacher study', 'Lêkolîna bi mamosteyan re', 'توێژینەوە لەگەڵ مامۆستایان'),
        place: tr('Canada, Germany, Sweden, United Kingdom and United States', 'Kanada, Almanya, Swêd, Keyaniya Yekbûyî û Dewletên Yekbûyî yên Amerîkayê', 'کەنەدا، ئەڵمانیا، سوید، شانشینی یەکگرتوو و ویلایەتە یەکگرتووەکان'), track: 'learning', also: 'diaspora',
        title: tr('What heritage teachers needed', 'Pêdiviyên mamosteyên zimanê mîrasî', 'پێداویستیی مامۆستایانی زمانی میراتی'),
        observation: tr('Teachers called for learning materials that make room for different Kurdish varieties and writing conventions. This is a question of what learners can use, not simply whether a class exists.', 'Mamosteyan materyalên hînkirinê xwestin ku cih bidin cure û awayên nivîsandina kurdî yên cuda. Pirs tenê hebûna dersê nîne; ya girîng ew e ku xwendekar çi dikarin bi kar bînin.', 'مامۆستایان داوای کەرەستەی فێربوونیان کرد کە شێوە جیاوازەکانی کوردی و ڕێنووسە جیاوازەکان لە خۆ بگرێت. پرسیارەکە تەنها بوونی وانە نییە؛ ئەوەیە فێرخوازان چی دەتوانن بەکار بهێنن.'),
        limit: tr('The surveys and interviews date to May–June 2021. These are accounts from participating teachers, not a census or a directory of classes today.', 'Anket û hevpeyvîn di gulan û hezîrana 2021an de çêbûn. Ev gotinên mamosteyên beşdar in, ne serjimêrî ne û ne lîsteya dersên îro ne.', 'ڕاپرسی و چاوپێکەوتنەکان لە ئایار و حوزەیرانی ٢٠٢١ بوون. ئەمانە قسەی مامۆستا بەشداربووەکانن، نەک سەرژمێری یان لیستی وانەکانی ئەمڕۆ.'),
        sources: [ch(23, 601), ch(23, 610, 612)],
      },
    ],
  },
];
