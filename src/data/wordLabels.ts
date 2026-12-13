import { tr, type WordRow } from './schema';
import type { Lang, Text } from './site';

// Meaning labels are editorial glosses, not additional Kurdish specimens.
export const wordMeaning = (() => {
  const labels: Record<number, readonly [string, string]> = {
    1:['ez (kesê yekem ê yekjimar)','من (کەسی یەکەمی تاک)'],
    2:['tu (kesê duyem ê yekjimar)','تۆ (کەسی دووەمی تاک)'],
    3:['ew (kesê sêyem ê yekjimar)','ئەو (کەسی سێیەمی تاک)'],
    4:['em (kesê yekem ê pirjimar)','ئێمە (کەسی یەکەمی کۆ)'],
    5:['hûn (kesê duyem ê pirjimar)','ئێوە (کەسی دووەمی کۆ)'],
    6:['ew (kesê sêyem ê pirjimar)','ئەوان (کەسی سێیەمی کۆ)'],
    7:['ev','ئەمە'], 8:['ew','ئەوە'], 9:['li vir','لێرە'], 10:['li wir','لەوێ'],
    11:['kî','کێ'], 12:['çi','چی'], 13:['li ku','لە کوێ'], 14:['kengî','کەی'], 15:['çawa','چۆن'],
    16:['ne','نە'], 17:['hemû','هەموو'], 18:['gelek','زۆر'], 19:['hinek','هەندێک'], 20:['kêm','کەم'],
    21:['din','دیکە'], 22:['yek','یەک'], 23:['du','دوو'], 24:['sê','سێ'], 25:['çar','چوار'], 26:['pênc','پێنج'],
    27:['mezin','گەورە'], 28:['dirêj','درێژ'], 29:['fireh','پان'], 30:['stûr','ئەستوور'],
    31:['giran','قورس'], 32:['biçûk','بچووک'], 33:['kurt','کورت'], 34:['teng','تەسک'], 35:['zirav','لەڕ'],
    36:['jin','ژن'], 37:['mêr (kesê nêr ê mezin)','پیاو (نێری پێگەیشتوو)'], 38:['mirov','مرۆڤ'], 39:['zarok','منداڵ'],
    40:['jin (hevjîn)','ژن (هاوسەر)'], 41:['mêr (hevjîn)','مێرد (هاوسەر)'], 42:['dayik','دایک'], 43:['bav','باوک'],
    44:['heywan','ئاژەڵ'], 45:['masî','ماسی'], 46:['teyr','باڵندە'], 47:['kûçik','سەگ'], 48:['spî (kêzika parazît)','ئەسپێ (حەشەرەیەکی خوێنمژ)'],
    49:['mar','مار'], 50:['kirm','کرم'], 51:['dar','دار'], 52:['daristan','دارستان'], 53:['şiv','چێو'],
    54:['fêkî','میوە'], 55:['tov','تۆو'], 56:['pel','گەڵا'], 57:['reh','ڕەگ'], 58:['qalikê darê','توێکڵی دار'],
    59:['gul','گوڵ'], 60:['giya','گیا'], 61:['werîs','گوریس'], 62:['çerm','پێست'], 63:['goşt','گۆشت'],
    64:['xwîn','خوێن'], 65:['hestî','ئێسک'], 66:['bez (navdêr)','چەوری (ناو)'], 67:['hêk','هێلکە'], 68:['şaxê heywanî','شاخی ئاژەڵ'],
    69:['dûv','کلک'], 70:['perê çûkê','پەڕی باڵندە'], 71:['por','موو'], 72:['ser','سەر'], 73:['guh','گوێ'],
    74:['çav','چاو'], 75:['poz','لووت'], 76:['dev','دەم'], 77:['diran','ددان'], 78:['ziman (endama devê)','زمان (ئەندامی دەم)'],
    79:['neynûka destê','نینۆکی دەست'], 80:['pê','پێ'], 81:['ling','لاق'], 82:['çok','ئەژنۆ'], 83:['dest','دەست'],
    84:['bask','باڵ'], 85:['zik','سک'], 86:['rovî','ڕیخۆڵە'], 87:['stû','مل'], 88:['pişt','پشت'],
    89:['memik','مەمک'], 90:['dil','دڵ'], 91:['cîger','جەرگ'], 92:['vexwarin','خواردنەوە'], 93:['xwarin','خواردن'],
    94:['gez kirin','گەستن'], 95:['mijîn','مژین'], 96:['tif kirin','تفکردن'], 97:['vereşîn','ڕشانەوە'], 98:['pif kirin','فووکردن'],
    99:['bêhn kişandin','هەناسەدان'], 100:['kenîn','پێکەنین'], 101:['dîtin','بینین'], 102:['bihîstin','بیستن'], 103:['zanîn','زانین'],
    104:['fikirîn','بیرکردنەوە'], 105:['bêhn kirin','بۆنکردن'], 106:['tirsîn','ترسان'], 107:['xewtin','خەوتن'], 108:['jiyîn','ژیان'],
    109:['mirin','مردن'], 110:['kuştin','کوشتن'], 111:['şer kirin','جەنگین'], 112:['nêçîr kirin','ڕاوکردن'], 113:['lêdan','لێدان'],
    114:['birîn','بڕین'], 115:['parçe kirin','لەتکردن'], 116:['kêr lêdan','چەقاندن بە چەقۆ'], 117:['xêz kirin bi neynûkê','ڕنین بە نینۆک'], 118:['kolandin','کەندن'],
    119:['avjenî kirin','مەلەکردن'], 120:['firîn','فڕین'], 121:['meşîn','بە پێ ڕۆیشتن'], 122:['hatin','هاتن'], 123:['razan (xwe dirêj kirin)','پاڵکەوتن'],
    124:['rûniştin','دانیشتن'], 125:['li ser piyan sekinîn','لەسەر پێ وەستان'], 126:['zivirîn','سووڕانەوە (بێ بەرکار)'], 127:['ketin','کەوتن'], 128:['dayîn','دان'],
    129:['girtin','گرتن'], 130:['givaştin','گووشین'], 131:['firikandin','ماڵین'], 132:['şûştin','شتن'], 133:['paqij kirin bi destmalê','سڕین'],
    134:['kişandin','ڕاکێشان'], 135:['pal dan','پاڵنان'], 136:['avêtin','هاوێشتن'], 137:['girêdan','بەستن'], 138:['dirûtin','دروون'],
    139:['jimartin','ژماردن'], 140:['gotin','گوتن'], 141:['stran gotin','گۆرانی گوتن'], 142:['lîstin','یاری کردن'], 143:['li ser avê man','لەسەر ئاو مانەوە'],
    144:['herikîn','بەردەوام ڕۆیشتن (بۆ ئاو)'], 145:['cemidîn','بەستن (سەهۆڵ بوون)'], 146:['werimîn','ئاوسان'], 147:['roj (li ezmanê)','خۆر'], 148:['heyv (li ezmanê)','مانگ (لە ئاسمان)'],
    149:['stêrk','ئەستێرە'], 150:['av','ئاو'], 151:['baran','باران'], 152:['çem','ڕووبار'], 153:['gol','دەریاچە'],
    154:['derya','دەریا'], 155:['xwê','خوێ'], 156:['kevir','بەرد'], 157:['qûm','لم'], 158:['toz','تۆز'],
    159:['erd','زەوی'], 160:['ewr','هەور'], 161:['mij','تەم'], 162:['ezman','ئاسمان'], 163:['ba','با'],
    164:['berf','بەفر'], 165:['sehol','سەهۆڵ'], 166:['dûkel ji agir','دووکەڵی ئاگر'], 167:['agir','ئاگر'], 168:['xwelî','خۆڵەمێش'],
    169:['şewitîn','سووتان'], 170:['rê','ڕێگا'], 171:['çiya','چیا'], 172:['sor','سوور'], 173:['kesk','سەوز'],
    174:['zer','زەرد'], 175:['spî','سپی'], 176:['reş','ڕەش'], 177:['şev','شەو'], 178:['roj','ڕۆژ'],
    179:['sal','ساڵ'], 180:['germ','گەرم'], 181:['sar','سارد'], 182:['tije','پڕ'], 183:['nû','نوێ'],
    184:['kevn','کۆن'], 185:['baş','باش'], 186:['xirab','خراپ'], 187:['rizî','ڕزیو'], 188:['pîs','پیس'],
    189:['rast (ne xwar)','ڕاست (نە چەماوە)'], 190:['girover','خڕ'], 191:['tûj (wek kêrê)','تیژ (وەک چەقۆ)'], 192:['ne tûj (wek kêrê)','کول (وەک چەقۆ)'], 193:['hilû','لووس'],
    194:['şil','تەڕ'], 195:['hişk','وشک'], 196:['rast (ne şaş)','ڕاست (نە هەڵە)'], 197:['nêzîk','نزیک'], 198:['dûr','دوور'],
    199:['rast (aliyê rastê)','ڕاست (لای ڕاست)'], 200:['çep','چەپ'], 201:['li','لە'], 202:['li hundirê','لەناو'],
    203:['bi … re','لەگەڵ'], 204:['û','و'], 205:['eger','ئەگەر'], 206:['ji ber ku','چونکە'], 207:['nav','ناو'],
  };
  const senses: Partial<Record<number,string>> = {
    21:'other (modifier)', 35:'thin (lean or slender)', 89:'breast (mammary)',
    117:'to scratch (with a fingernail)', 142:'to play (a game)', 166:'smoke from a fire',
    169:'to burn (intransitive)', 184:'old (not new)', 199:'right (opposite of left)', 203:'with (accompaniment)',
  };
  return (row: WordRow, lang: Lang) => lang === 'en' ? senses[row.id] ?? row.gloss : labels[row.id][lang === 'kmr' ? 0 : 1];
})();
export const wordVarieties = {
  kmr: tr('Northern Kurdish', 'Kurdiya Bakur', 'کوردیی باکوور'),
  ckb: tr('Central Kurdish', 'Kurdiya Navendî', 'کوردیی ناوەندی'),
  latin: tr('Latin transliteration', 'Nivîsandina bi tîpên latînî', 'نووسینەوە بە پیتی لاتینی'),
  ipa: tr('Pronunciation (IPA)', 'Bilêvkirin (IPA)', 'بێژە (IPA)'),
};
export const originLanguages: Record<string, Text> = {
  'ira-pro': tr('Proto-Iranian', 'Îraniya destpêkê', 'ئێرانیی سەرەتایی'),
  'iir-pro': tr('Proto-Indo-Iranian', 'Hind-Îraniya destpêkê', 'هیندی‌ـ‌ئێرانیی سەرەتایی'),
  'ine-pro': tr('Proto-Indo-European', 'Hind-Ewropaya destpêkê', 'هیندی‌ـ‌ئەورووپیی سەرەتایی'),
  ar: tr('Arabic', 'Erebî', 'عەرەبی'),
  'fa-cls': tr('Classical Persian', 'Farisiya klasîk', 'فارسیی کلاسیک'),
  hy: tr('Armenian', 'Ermenî', 'ئەرمەنی'),
};
export const originRelations = {
  inherited: tr('Inherited', 'Mîratî', 'بەمیرات ماوە'),
  borrowed: tr('Borrowed', 'Deynkirî', 'وەرگیراوە'),
  derived: tr('Derived', 'Jê çêbûyî', 'لێوە دروست بووە'),
  likely: tr('Likely origin', 'Koka muhtemel', 'بنەچەی ئەگەری'),
};
