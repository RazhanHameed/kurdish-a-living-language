import { tr, type ComparisonNote } from './schema';

export const comparisons: Partial<Record<number, ComparisonNote>> = {
  46: {
    text: tr(
      'Chyet points to Arabic ṭāʾir for teyr; Wiktionary instead gives \u2067طَيْر\u2069 (ṭayr). The two Arabic forms share a root, but neither entry documents a direct route or dates the borrowing into Kurdish.',
      'Chyet teyr bi ṭāʾir a erebî ve girê dide; Wiktionary li şûna wê \u2067طَيْر\u2069 (ṭayr) dide. Her du formên erebî ji heman rehê ne, lê ji van her du madeyan nayê zanîn ka peyv rasterast ji erebî hatiye kurdî an na, û kengî hatiye deynkirin.',
      'چەیەت وشەی \u2066teyr\u2069 بە \u2066ṭāʾir\u2069ـی عەرەبی دەبەستێتەوە؛ بەڵام ویکیفەرهەنگ طَيْر (\u2066ṭayr\u2069) دەهێنێت. هەردوو شێوەی عەرەبی هاوڕەگن، بەڵام لە هیچ یەکێک لەو دوو تۆمارەدا دیار نییە وشەکە ڕاستەوخۆ لە عەرەبییەوە هاتووەتە کوردی یان نا، یان کەی خوازراوە.',
    ),
    evidence: [
      {
        author: 'Michael L. Chyet',
        title: 'Kurdish-English Dictionary = Ferhenga Kurmancî-Inglîzî',
        locator: '614 · teyr',
        url: 'https://archive.org/stream/kurdishenglishdictionarymichaell.chyet_202001/Kurdish-English%20Dictionary%20-%20%5BMichael%20L.%20Chyet%5D_djvu.txt',
      },
      { author: 'Wiktionary', title: 'teyr', locator: '§ 3.1', url: 'https://en.wiktionary.org/wiki/teyr#Etymology_3' },
      { author: 'Wiktionary', title: 'طائر', locator: 'ط ي ر · طَائِر، طَيْر', url: 'https://en.wiktionary.org/wiki/%D8%B7%D8%A7%D8%A6%D8%B1#Arabic' },
    ],
  },
  47: {
    text: tr(
      'In his discussion of final consonant loss, Ludwig Paul treats se as the regular Kurdish form without final g, and seg as a Persian loan. The handbook’s Bismil sample gives kûçik, a different word for “dog,” not another form of se or seg.',
      'Ludwig Paul di behsa ketina konsonantên dawî de se forma kurdî ya bê g-ya dawî dizane, lê seg wek deynpeyv ji farisî dihesibîne. Di nimûneya Bismilê de kûçik hatiye qeydkirin; ew peyveke din e ji bo heman heywanî, ne formeke din a se an seg.',
      'لودڤیگ پاول لە باسی کەوتنی نەبزوێنی کۆتاییدا، \u2066se\u2069 بە شێوەی کوردیی بێ \u2066g\u2069ـی کۆتایی و \u2066seg\u2069 بە وشەیەکی خوازراو لە فارسی دەزانێت. لە نموونەی بسمیلدا \u2066kûçik\u2069 تۆمار کراوە؛ ئەوە وشەیەکی دیکەیە بۆ «سەگ»، نە شێوەیەکی دیکەی \u2066se\u2069 یان \u2066seg\u2069.',
    ),
    evidence: [{ chapter: 12, pages: [337, 337] }, { chapter: 2, pages: [40, 40] }],
  },
  74: {
    text: tr(
      'Paul reconstructs *čām after the cluster *šm simplified; that is a later Kurdish stage than Wiktionary’s Proto-Iranian *čášma. For Bahdini, IE-CoR gives /t͡ʃɑv/, marking neither pharyngealization of the initial consonant nor vowel length, whereas Wiktionary’s /t͡ʃˤɑːv/ marks both. The notation alone does not establish a dialect contrast.',
      'Paul *čām piştî sivikbûna koma konsonantan *šm ji nû ve ava dike; ew qonaxeke kurdî ya ji *čášma ya proto-îranî ku Wiktionary dide derengtir e. Di /t͡ʃɑv/ a Behdînî ya IE-CoR de ne qirikîkirina konsonanta destpêkê ne jî dirêjahiya dengdêrê hatiye nîşankirin; /t͡ʃˤɑːv/ a Wiktionary her duyan nîşan dide. Ji vê cudahiya nivîsînê bi tenê nayê zanîn ka di devokan de cudahiyek heye an na.',
      'پاول دوای سادەبوونەوەی کۆمەڵە نەبزوێنی \u2066*šm\u2069، شێوەی \u2066*čām\u2069 دادەڕێژێتەوە؛ ئەمە قۆناغێکی کوردیی دواترە لە \u2066*čášma\u2069ـی ئێرانیی سەرەتایی کە ویکیفەرهەنگ دەیهێنێت. لە نووسینەوەی بادینیی \u2066/t͡ʃɑv/\u2069 لە \u2066IE-CoR\u2069، نە قوڕگی‌کردنی نەبزوێنی سەرەتا نیشان دراوە و نە درێژیی بزوێن؛ \u2066/t͡ʃˤɑːv/\u2069ـی ویکیفەرهەنگ هەردووکیان نیشان دەدات. لەو جیاوازییەی نووسینەوە بە تەنیا نازانرێت ئایا شێوەزارەکان لەم ڕووەوە جیاوازن یان نا.',
    ),
    evidence: [
      { chapter: 12, pages: [335, 335] },
      { chapter: 12, pages: [338, 338] },
      { author: 'Baydaa Mustafa & Geoffrey Haig', title: 'Kurdish N.: Bahdini', locator: 'čav · /t͡ʃɑv/', url: 'https://iecor.clld.org/values/118-40-1' },
      { author: 'Wiktionary', title: 'çav', locator: '§ 2.1–2.2', url: 'https://en.wiktionary.org/wiki/%C3%A7av#Northern_Kurdish' },
    ],
  },
  150: {
    text: tr(
      'In Paul’s reconstruction, the *p after the vowel in *api- gives Kurdish v or w, as in av and aw. IE-CoR distinguishes the attested Avestan stem āp-/ap- from the nominative singular āfš. The Avestan and Kurdish words are cognates; that does not make Avestan a direct ancestor of the Kurdish form.',
      'Li gorî avakirina Paul, *p ya piştî dengdêrê di *api- de di kurdî de bûye v an w, wek di av û aw de. IE-CoR bingeha avestayî ya belgekirî āp-/ap- ji forma yekjimar a rewşa nominatîf āfš cuda dike. Peyvên avestayî û kurdî hevreh in; ev nayê wê wateyê ku forma kurdî rasterast ji avestayî hatiye.',
      'بە داڕشتنەوەی پاول، \u2066*p\u2069ـی دوای بزوێن لە \u2066*api-\u2069 دا لە کوردیدا بووە بە \u2066v\u2069 یان \u2066w\u2069، وەک لە \u2066av\u2069 و «ئاو»دا. \u2066IE-CoR\u2069 بنەی بەڵگەداری ئەڤێستایی \u2066āp-/ap-\u2069 لە شێوەی تاکی حاڵەتی بکەر، \u2066āfš\u2069، جیا دەکاتەوە. وشە ئەڤێستایی و کوردییەکان هاوڕەگن؛ ئەمە بەو مانایە نییە کە شێوە کوردییەکە ڕاستەوخۆ لە ئەڤێستاییەوە هاتووە.',
    ),
    evidence: [
      { chapter: 12, pages: [333, 333] },
      { author: 'IE-CoR', title: 'Cognate Set 157 – Meaning: water', locator: 'āp-/ap-, āfš · av, āw', url: 'https://iecor.clld.org/cognatesets/157' },
    ],
  },
  160: {
    text: tr(
      'The handbook records hewr “cloud” in both the Erbil and Sanandaj samples. Paul uses hewr beside Persian abr to illustrate the addition of h before a vowel in Kurdish; the Persian form is a comparison, not an identified source of borrowing.',
      'Pirtûk hewr di her du nimûneyên Hewlêr û Sineyê de qeyd dike. Paul hewr û abr a farisî dide ber hev da ku zêdebûna h berî dengdêrê di kurdî de nîşan bide; abr ji bo berawirdê ye, ne çavkaniyeke diyarkirî ya deynkirinê.',
      'کتێبەکە وشەی «هەور» لە هەردوو نموونەی هەولێر و سنەدا تۆمار دەکات. پاول «هەور» بە \u2066abr\u2069ـی فارسی بەراورد دەکات تا زیادبوونی \u2066h\u2069 لە پێش بزوێن لە کوردیدا نیشان بدات. وشە فارسییەکە تەنیا بۆ بەراوردە؛ وەک سەرچاوەی وەرگرتنی وشە کوردییەکە دیاری نەکراوە.',
    ),
    evidence: [{ chapter: 3, pages: [78, 78] }, { chapter: 12, pages: [336, 336] }],
  },
  167: {
    text: tr(
      'IE-CoR groups Bahdini agɨr and Jafi āwır with Avestan ātar under the reconstructed Iranian stems *ātr- and *ātar-. The grouping gives a historical comparison without specifying the intervening sound changes behind the Kurdish forms.',
      'IE-CoR agɨr a Behdînî û āwır a Cafî bi ātar a avestayî re di bin bingehên îranî yên ji nû ve avakirî *ātr- û *ātar- de kom dike. Ev komkirin ji bo berawirda dîrokî ye; nîşan nade ku deng di formên kurdî de bi kîjan qonaxan guherîne.',
      'بنکەی \u2066IE-CoR\u2069، \u2066agɨr\u2069ـی بادینی و \u2066āwır\u2069ـی جافی لەگەڵ \u2066ātar\u2069ـی ئەڤێستایی لە ژێر بنە داڕێژراوەکانی \u2066*ātr-\u2069 و \u2066*ātar-\u2069ـی ئێرانیدا کۆ دەکاتەوە. ئەم پۆلێنە بەراوردێکی مێژوویی دەدات، بەڵام هەنگاوەکانی گۆڕانی دەنگ بۆ شێوە کوردییەکان دیاری ناکات.',
    ),
    evidence: [
      { author: 'IE-CoR', title: 'Cognate Set 1957 – Meaning: fire', locator: '*ātr-, *ātar- · agɨr, āwır, ātar', url: 'https://iecor.clld.org/cognatesets/1957' },
    ],
  },
  177: {
    text: tr(
      'The attested Avestan stem xšap- starts with two consonants and ends in p. Its relatives in IE-CoR, Bahdini šev, Jafi šaw and Tehran Persian šab, start with š alone and end in three different consonants: v, w and b, respectively.',
      'Bingeha avestayî ya belgekirî xšap- bi du konsonantan dest pê dike û bi p diqede. Peyvên hevreh ên ku IE-CoR qeyd dike, šev a Behdînî, šaw a Cafî û šab a farisiya Tehranê, tenê bi š dest pê dikin û bi rêzê bi v, w û b diqedin.',
      'بنەی بەڵگەداری ئەڤێستایی \u2066xšap-\u2069 بە دوو نەبزوێن دەست پێ دەکات و بە \u2066p\u2069 کۆتایی دێت. هاوڕەگەکانی لە \u2066IE-CoR\u2069، واتە \u2066šev\u2069ـی بادینی، \u2066šaw\u2069ـی جافی و \u2066šab\u2069ـی فارسیی تاران، تەنیا بە \u2066š\u2069 دەست پێ دەکەن و بە ڕیز بە \u2066v\u2069، \u2066w\u2069 و \u2066b\u2069 کۆتایی دێن.',
    ),
    evidence: [
      { author: 'IE-CoR', title: 'Cognate Set 87 – Meaning: night', locator: 'xšap- · šev, šaw, šab', url: 'https://iecor.clld.org/cognatesets/87' },
    ],
  },
  207: {
    text: tr(
      'Wiktionary gives the earlier Proto-Iranian reconstruction *Hnā́ma. Paul’s *nām is instead an intermediate form in his model of Early New Kurdish, before postvocalic m became v or w. Middle and New Persian nām is a cognate that retains m, not a donor in this account.',
      'Wiktionary forma proto-îranî ya kevntir, *Hnā́ma, ku ji nû ve hatiye avakirin, dide. Di modela Paul de *nām forma navber a kurdiya nû ya destpêkê ye, berî ku m ya piştî dengdêrê bibe v an w. Di vê analîzê de nām a farisiya navîn û nû hevreh e û m parastiye; ne çavkaniya peyva kurdî ye.',
      'ویکیفەرهەنگ شێوە داڕێژراوە کۆنترەکەی ئێرانیی سەرەتایی، \u2066*Hnā́ma\u2069، دەهێنێت. بەڵام لە مۆدێلی پاولدا \u2066*nām\u2069 شێوەی ناوبەینییە لە قۆناغی سەرەتایی کوردیی نوێدا، پێش ئەوەی \u2066m\u2069ـی دوای بزوێن ببێتە \u2066v\u2069 یان \u2066w\u2069. لەم لێکدانەوەیەدا، \u2066nām\u2069ـی فارسیی ناوەڕاست و نوێ هاوڕەگە و \u2066m\u2069ـی پاراستووە، نەک سەرچاوەی وشە کوردییەکە بێت.',
    ),
    evidence: [
      { author: 'Wiktionary', title: 'nav', locator: '§ 8.1', url: 'https://en.wiktionary.org/wiki/nav#Etymology_8' },
      { chapter: 12, pages: [336, 336] },
      { chapter: 12, pages: [338, 338] },
    ],
  },
};
