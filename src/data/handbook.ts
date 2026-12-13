import { editors, type StoryId, type WorldId } from './site';

export const parts = ['Introduction', 'Language varieties', 'Structure and contact', 'Sociolinguistics', 'Applied linguistics', 'Arts and literature'];
const entries: [number, number, string, string][] = [
  [1, 0, 'Introduction', editors],
  [17, 1, 'Northern Kurdish', 'Ergin Öpengin & Geoffrey Haig'],
  [49, 1, 'Central Kurdish', 'Ergin Öpengin'],
  [87, 1, 'Southern Kurdish', 'Masoud Mohammadirad & Gholamhosein Karimi-Doostan'],
  [123, 1, 'Gorani', 'Parvin Mahmoudveysi & Denise Bailey'],
  [161, 1, 'Zazaki', 'Mahîr Dogan & Ludwig Paul'],
  [185, 1, 'Laki', 'Sara Belelli'],
  [227, 2, 'Kurdish Phonology', 'Erik Anonby & Ergin Öpengin'],
  [260, 2, 'Bound Argument Ordering Across Central Kurdish and the Gorani Substrate', 'Masoud Mohammadirad'],
  [280, 2, 'The So-Called Absolute Prepositions in Central Kurdish', 'Shuan Osman Karim'],
  [300, 2, 'A Formal Introduction to Verbal Morphology of Central Kurdish', 'Sina Ahmadi & Geoffrey Haig'],
  [326, 2, 'Historical Kurdish Phonology and Morphology', 'Ludwig Paul'],
  [357, 2, 'Complex Predicates in Kurdish Revisited', 'Songül Gündoğdu'],
  [381, 2, 'Language Contact in Kurdish', 'Yaron Matras'],
  [401, 3, 'Mapping Kurdish', 'Erik Anonby & Jaffer Sheyholislami'],
  [463, 3, 'Standardization of Northern Kurdish', 'Salih Akin'],
  [480, 3, 'Dynamics of Standardization and Variation in Kurdistan Region–Iraq', 'Michiel Leezenberg'],
  [494, 3, 'Kurdish Language Policy and Language Rights in Kurdistan', 'Jaffer Sheyholislami & Salih Akin'],
  [513, 3, 'Articulating Kurdish Identity Through Kurdish: Roots, Outcomes, and Possibilities for Unification', 'Anne A. Schluter'],
  [531, 4, 'Teaching and Learning Kurdish in Kurdistan: Achievements and Challenges', 'Şehmus Kurt, Hewa S. Khalid, Rahim Surkhi, Yasin Duman, Adel Mohammadi & Elizabeth Sabbagh'],
  [549, 4, 'Kurdish Lexicography', 'Behrooz Chamanara, Michael L. Chyet & Zaniar Naghshbandi'],
  [579, 4, 'Corpus Linguistics of Kurdish', 'Hossein Hassani'],
  [600, 4, 'Kurdish as a Heritage Language: Challenges and Achievements', 'Amir Sharifi, Nubin Ciziri, Birgul Yilmaz, Martin Serif Derince, Zuzan Barwari, Haidar Khezri & Jaffer Sheyholislami'],
  [616, 4, 'The Acquisition of Kurdish in Multilingual Contexts', 'Katharina Brizić, Martin Serif Derince, Kateryna Iefremenko, Yaşar Kirgiz, Yazgül Şimşek & Christoph Schroeder'],
  [633, 5, 'The Influence of Written Prose on the Kurdish Language', 'Haidar Khezri'],
  [648, 5, 'Kurdish Oral Tradition: Transmission, Endangerment, and Survival', 'Christine Robins'],
  [662, 5, 'Kurdish Language and Music', 'Estelle Amy de la Bretèque'],
];
// Do not cite blank versos or the following part's title leaf as chapter content.
const partEnds: Record<number, number> = { 1:14, 7:224, 14:398, 19:528, 24:629, 27:670 };
export const chapters = entries.map(([start, part, title, author], i) => ({
  id: i + 1, start, end: partEnds[i+1] ?? entries[i+1][0] - 1, part, title, author,
}));

export interface Guide {
  id: number;
  question: string;
  answer: string;
  example: string;
  limit: string;
  pages: [number, number];
  related: number;
  connection: string;
  keywords: string[];
  world: WorldId;
  story: StoryId;
}
