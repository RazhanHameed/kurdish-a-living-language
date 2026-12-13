import kulimek from '../media/kur-62.ogg?url&no-inline';
import kevci from '../media/kur-68.ogg?url&no-inline';
import kec from '../media/kur-74.ogg?url&no-inline';
import karsaz from '../media/kur-76.ogg?url&no-inline';
import karbidest from '../media/kur-77.ogg?url&no-inline';
import { tr, type Recording } from './schema';

export const recordingArchive = 'https://huggingface.co/datasets/vnahata/LinguaLibre-word-retrieval/tree/92576496cdf11e39315ec3c79e69da634177e13a';

function word(
  id: string,
  transcript: string,
  audio: string,
  end: number,
  meaning: Recording['cues'][number]['text'],
  description: Recording['description'],
): Recording {
  return {
    id,
    lang: 'ku',
    transcript,
    title: tr(transcript, transcript, transcript),
    credit: 'Dildadil',
    source: `https://commons.wikimedia.org/wiki/File:LL-Q36368_(kur)-Dildadil-${encodeURIComponent(transcript)}.wav`,
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    audio,
    description,
    cues: [{ start: 0, end, text: meaning }],
  };
}

export const recordings: Recording[] = [
  word('kur-62', 'kulîmek', kulimek, 0.9745,
    tr('thigh', 'beşa lingê ji ser çokê heta leqenê', 'ڕان'),
    tr(
      'Listen for the vowel written î. Where in the word do you hear it? Compare with kevçî, where î comes last in the spelling.',
      'Guh bide dengdêra ku bi î tê nivîsîn. Tu wê li ku derê peyvê dibihîzî? Bi kevçî re bide ber hev; di nivîsa wê de î li dawiyê ye.',
      'گوێ لەو بزوێنە بگرە کە بە \u2066î\u2069 دەنووسرێت. لە کوێی وشەکەدا دەیبیستیت؟ بەراوردی بکە لەگەڵ \u2066kevçî\u2069، کە لە نووسینەکەیدا \u2066î\u2069 لە کۆتاییدایە.',
    )),
  word('kur-68', 'kevçî', kevci, 1.059875,
    tr('spoon', 'amûra ku şorbe pê tê xwarin', 'کەوچک'),
    tr(
      'Find ç in the written word. What do you hear after that sound here? Now compare with keç, which ends in ç.',
      'Di nivîsa peyvê de ç bibîne. Li vir piştî wî dengî çi dibihîzî? Niha bi keç re bide ber hev; di nivîsa wê de ç li dawiyê ye.',
      'پیتی \u2066ç\u2069 لە وشەی نووسراوەکەدا بدۆزەوە. لێرە دوای ئەو دەنگە چی دەبیستیت؟ ئێستا بەراوردی بکە لەگەڵ \u2066keç\u2069 کە بە \u2066ç\u2069 کۆتایی دێت.',
    )),
  word('kur-74', 'keç', kec, 0.803875,
    tr('girl; daughter', 'zaroka mê; zaroka mê ya kesekî', 'کچ'),
    tr(
      'Listen to keç and then kevçî. Try tapping once for each syllable you hear. How does the rhythm change?',
      'Guh bide keç û paşê kevçî. Ji bo her kîteya ku dibihîzî bi tiliya xwe carekê lêxe. Rîtm çawa diguhere?',
      'گوێ لە \u2066keç\u2069 بگرە و پاشان لە \u2066kevçî\u2069. هەر بڕگەیەک دەبیستیت، جارێک پەنجە لەسەر مێزەکە بدە. ڕیتمەکە چۆن دەگۆڕێت؟',
    )),
  word('kur-76', 'karsaz', karsaz, 1.145188,
    tr('businessperson', 'kesê ku karê bazirganiyê dike', 'بازرگان'),
    tr(
      'Set this word beside karbidest. Both spellings begin with kar. How similar do their beginnings sound to you?',
      'Vê peyvê bi karbidest re bide ber hev. Nivîsa her duyan bi kar dest pê dike. Bi guhê te destpêka wan çiqas dişibe hev?',
      'ئەم وشەیە لەگەڵ \u2066karbidest\u2069 بەراورد بکە. هەردوو نووسینەکە بە \u2066kar\u2069 دەست پێ دەکەن. لە گوێتدا سەرەتای هەردووکیان چەند لە یەک دەچن؟',
    )),
  word('kur-77', 'karbidest', karbidest, 1.145188,
    tr('government official', 'kesê ku di hikûmetê de wezîfeyeke fermî pêk tîne', 'بەرپرسی حکومەت'),
    tr(
      'Compare the endings of karbidest and karsaz. Can you pick out the last consonant you hear in each? Check it against the spelling.',
      'Dawiya karbidest û karsaz bide ber hev. Di her peyvekê de bêdengê dawî yê ku dibihîzî kîjan e? Wî bi nivîsa peyvê re bide ber hev.',
      'کۆتایی \u2066karbidest\u2069 و \u2066karsaz\u2069 بەراورد بکە. دوا نەبزوێن کە لە هەر وشەیەکدا دەیبیستیت، چییە؟ لەگەڵ نووسینەکەیدا بەراوردی بکە.',
    )),
];
