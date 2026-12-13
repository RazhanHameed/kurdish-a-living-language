import { tr, type Citation, type ComparisonNote } from './schema';
import type { Text } from './site';
import { usageNotes } from './usage/usageNotes';
import { actionsNotes } from './usage/actionsNotes';
import { natureNotes } from './usage/natureNotes';
import { propertiesNotes } from './usage/propertiesNotes';

// The columns transcribe the published appendix. A gloss is not a correction to its text.
export const listNotes: Partial<Record<number, ComparisonNote>> = {
  ...usageNotes, ...actionsNotes, ...natureNotes, ...propertiesNotes,
  38: {
    text: tr('For a person of any gender, compare mirov and \u2067مرۆڤ\u2069. The list also gives \u2067پیاو\u2069, the word it uses for “man” in the preceding row.', 'Ji bo mirovekî bêyî nîşandana zayendê mirov û \u2067مرۆڤ\u2069 berawird bike. Di lîsteyê de \u2067پیاو\u2069 jî heye, ku di rêza berê de ji bo «mêr» hatiye dayîn.', 'بۆ کەسێک بەبێ دیاریکردنی ڕەگەز، \u2066mirov\u2069 و «مرۆڤ» بەراورد بکە. لیستەکە «پیاو»یش دەهێنێت، کە لە ڕیزی پێشوو بە واتای پیاو هاتووە.'),
    evidence: [{ author:'Wiktionary', title:'Kurdish Swadesh lists', locator:'№ 37', url:'https://en.wiktionary.org/w/index.php?title=Appendix:Kurdish_Swadesh_lists&oldid=83608605' }],
  },
  46: {
    text: tr('The Bismil speaker gave çûk for “bird”. The pronunciation here is for teyr. Wiktionary and Chyet propose different Arabic sources for it; compare the two readings below.', 'Axêverê Bismilê çûk got. Bilêvkirina li vir ya teyr e. Wiktionary û Chyet du çavkaniyên erebî yên cuda ji bo wê pêşniyar dikin; her duyan li jêr berawird bike.', 'ئاخێوەری بسمیل بۆ «باڵندە» گوتی \u2066çûk\u2069. بێژەکەی لێرە هی \u2066teyr\u2069ـە. ویکیفەرهەنگ و چەیەت دوو سەرچاوەی عەرەبیی جیاواز پێشنیار دەکەن؛ لە خوارەوە بەراوردیان بکە.'),
    evidence: [{chapter:2,pages:[40,40]}],
  },
  54: {
    text: tr('The appendix also lists terre. Its use for fruit is not independently confirmed here. The Arabic source is proposed for fêkî alone.', 'Pêvek terre jî dide. Li vir ji bo vê peyvê wateya «fêkî» ji çavkaniyeke din nehatiye piştrastkirin. Koka erebî tenê ji bo fêkî hatiye pêşniyarkirin.', 'پاشکۆکە \u2066terre\u2069ـیش دەهێنێت. لێرە واتای «میوە» بۆ ئەو وشەیە بە سەرچاوەیەکی دیکە پشتڕاست نەکراوەتەوە. بنەچەی عەرەبی تەنها بۆ \u2066fêkî\u2069 پێشنیار کراوە.'),
    evidence: [],
  },
  57: {
    text: tr('The list groups çîl with reh and kok. We have no independent evidence here for çîl as the root of a plant.', 'Di lîsteyê de çîl bi reh û kok re hatiye dayîn. Li vir ji bo çîl bi wateya reha nebatekê belgeyeke serbixwe tune ye.', 'لیستەکە \u2066çîl\u2069 لەگەڵ \u2066reh\u2069 و \u2066kok\u2069 دەهێنێت. لێرە بەڵگەیەکی سەربەخۆمان نییە بۆ \u2066çîl\u2069 بە واتای ڕەگی ڕووەک.'),
    evidence: [],
  },
  69: {
    text: tr('The appendix spells the last form duv, without the circumflex in dûv. The Armenian comparison concerns boç only.', 'Pêvek forma dawî duv dinivîse, bê kumika li ser û ya dûv. Berawirdkirina bi ermenî tenê ji bo boç e.', 'پاشکۆکە شێوەی کۆتایی بە \u2066duv\u2069 دەنووسێت، بەبێ نیشانەکەی سەر \u2066û\u2069 لە \u2066dûv\u2069. بەراوردەکە لەگەڵ ئەرمەنی تەنها بۆ \u2066boç\u2069ـە.'),
    evidence: [],
  },
};
export const sourceForms = tr('Forms as listed in the appendix', 'Formên di pêvekê de', 'شێوەکان وەک لە پاشکۆکەدا هاتوون');
export const listCaution = tr('Check the sense and spelling', 'Li wate û nivîsînê binêre', 'سەیری واتا و ڕێنووس بکە');
export const dictionary = tr('Wiktionary · Northern Kurdish', 'Wiktionary · Kurdiya Bakur', 'ویکیفەرهەنگ · کوردیی باکوور');

export function readingSource(form: string): Extract<Citation, {url:string}> {
  const entry = encodeURIComponent(form.replaceAll(' ', '_'));
  const url = form === 'dil' ? 'https://en.wiktionary.org/w/index.php?title=dil&oldid=96313240#Northern_Kurdish'
    : `https://en.wiktionary.org/wiki/${entry}#${form === 'ber' ? 'Etymology_3' : 'Northern_Kurdish'}`;
  return { author:'Wiktionary', title:form, locator:form === 'ber' ? 'kmr · Etymology 3' : 'kmr', url };
}

// A deep reconstruction does not necessarily describe the route into Kurdish.
export const routes: Partial<Record<string, Text>> = {
  dil: tr('Wiktionary proposes a loan from Persian del. The reconstructed form is an earlier ancestor, not the immediate source.', 'Wiktionary pêşniyar dike ku dil ji del a farisî hatiye deynkirin. Forma ji nû ve avakirî rehê kevintir e, ne çavkaniya rasterast.', 'ویکیفەرهەنگ ئەوە پێشنیار دەکات کە وشەی \u2066dil\u2069 لە وشەی فارسیی «دل» وەرگیرابێت. شێوە داڕێژراوەکە بنەچەیەکی کۆنترە، نەک سەرچاوەی ڕاستەوخۆ.'),
  gotin: tr('Wiktionary suggests that the verb probably reached Kurmanji through Persian goftan. The reconstruction goes further back.', 'Li gorî Wiktionary, ev lêker bi îhtîmaleke mezin bi rêya goftan a farisî ketiye kurmancî. Forma ji nû ve avakirî ya qonaxeke kevintir e.', 'بەپێی ویکیفەرهەنگ ئەگەری زۆرە ئەم کردارە لە ڕێی «گفتن»ی فارسییەوە هاتبێتە کورمانجی. شێوە داڕێژراوەکە هی قۆناغێکی کۆنترە.'),
  ber: tr('Wiktionary gives this as a likely origin of ber in the sense “stone”. It is not an etymology of kevir.', 'Wiktionary vê wek kokeke muhtemel a ber bi wateya «kevir» dide. Ev ne etîmolojiya peyva kevir e.', 'ویکیفەرهەنگ ئەمە بە بنەچەیەکی ئەگەریی \u2066ber\u2069 بە واتای «بەرد» دادەنێت. ئەمە ڕەچەڵەکی وشەی \u2066kevir\u2069 نییە.'),
  sal: tr('Wiktionary also raises the possibility of Persian influence on the form of this word.', 'Wiktionary dibêje ku dibe ku farisî jî bandor li forma vê peyvê kiribe.', 'ویکیفەرهەنگ باسی ئەو ئەگەرەش دەکات کە فارسی کاریگەری لەسەر شێوەی ئەم وشەیە هەبووبێت.'),
};
