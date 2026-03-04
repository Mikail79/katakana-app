export type KanaCharacter = {
  hiragana: string;
  katakana: string;
  romaji: string;
  lesson: number;
};

// Based loosely on common introductory text progressions (like Genki)
// breaking the gojuon into ~6 digestible lessons.
export const kanaData: KanaCharacter[] = [
  // Lesson 1: Vowels and K-column
  { hiragana: 'あ', katakana: 'ア', romaji: 'a', lesson: 1 },
  { hiragana: 'い', katakana: 'イ', romaji: 'i', lesson: 1 },
  { hiragana: 'う', katakana: 'ウ', romaji: 'u', lesson: 1 },
  { hiragana: 'え', katakana: 'エ', romaji: 'e', lesson: 1 },
  { hiragana: 'お', katakana: 'オ', romaji: 'o', lesson: 1 },
  { hiragana: 'か', katakana: 'カ', romaji: 'ka', lesson: 1 },
  { hiragana: 'き', katakana: 'キ', romaji: 'ki', lesson: 1 },
  { hiragana: 'く', katakana: 'ク', romaji: 'ku', lesson: 1 },
  { hiragana: 'け', katakana: 'ケ', romaji: 'ke', lesson: 1 },
  { hiragana: 'こ', katakana: 'コ', romaji: 'ko', lesson: 1 },

  // Lesson 2: S-column and T-column
  { hiragana: 'さ', katakana: 'サ', romaji: 'sa', lesson: 2 },
  { hiragana: 'し', katakana: 'シ', romaji: 'shi', lesson: 2 },
  { hiragana: 'す', katakana: 'ス', romaji: 'su', lesson: 2 },
  { hiragana: 'せ', katakana: 'セ', romaji: 'se', lesson: 2 },
  { hiragana: 'そ', katakana: 'ソ', romaji: 'so', lesson: 2 },
  { hiragana: 'た', katakana: 'タ', romaji: 'ta', lesson: 2 },
  { hiragana: 'ち', katakana: 'チ', romaji: 'chi', lesson: 2 },
  { hiragana: 'つ', katakana: 'ツ', romaji: 'tsu', lesson: 2 },
  { hiragana: 'て', katakana: 'テ', romaji: 'te', lesson: 2 },
  { hiragana: 'と', katakana: 'ト', romaji: 'to', lesson: 2 },

  // Lesson 3: N-column and H-column
  { hiragana: 'な', katakana: 'ナ', romaji: 'na', lesson: 3 },
  { hiragana: 'に', katakana: 'ニ', romaji: 'ni', lesson: 3 },
  { hiragana: 'ぬ', katakana: 'ヌ', romaji: 'nu', lesson: 3 },
  { hiragana: 'ね', katakana: 'ネ', romaji: 'ne', lesson: 3 },
  { hiragana: 'の', katakana: 'ノ', romaji: 'no', lesson: 3 },
  { hiragana: 'は', katakana: 'ハ', romaji: 'ha', lesson: 3 },
  { hiragana: 'ひ', katakana: 'ヒ', romaji: 'hi', lesson: 3 },
  { hiragana: 'ふ', katakana: 'フ', romaji: 'fu', lesson: 3 },
  { hiragana: 'へ', katakana: 'ヘ', romaji: 'he', lesson: 3 },
  { hiragana: 'ほ', katakana: 'ホ', romaji: 'ho', lesson: 3 },

  // Lesson 4: M-column and Y-column
  { hiragana: 'ま', katakana: 'マ', romaji: 'ma', lesson: 4 },
  { hiragana: 'み', katakana: 'ミ', romaji: 'mi', lesson: 4 },
  { hiragana: 'む', katakana: 'ム', romaji: 'mu', lesson: 4 },
  { hiragana: 'め', katakana: 'メ', romaji: 'me', lesson: 4 },
  { hiragana: 'も', katakana: 'モ', romaji: 'mo', lesson: 4 },
  { hiragana: 'や', katakana: 'ヤ', romaji: 'ya', lesson: 4 },
  { hiragana: 'ゆ', katakana: 'ユ', romaji: 'yu', lesson: 4 },
  { hiragana: 'よ', katakana: 'ヨ', romaji: 'yo', lesson: 4 },

  // Lesson 5: R-column and W-column
  { hiragana: 'ら', katakana: 'ラ', romaji: 'ra', lesson: 5 },
  { hiragana: 'り', katakana: 'リ', romaji: 'ri', lesson: 5 },
  { hiragana: 'る', katakana: 'ル', romaji: 'ru', lesson: 5 },
  { hiragana: 'れ', katakana: 'レ', romaji: 're', lesson: 5 },
  { hiragana: 'ろ', katakana: 'ロ', romaji: 'ro', lesson: 5 },
  { hiragana: 'わ', katakana: 'ワ', romaji: 'wa', lesson: 5 },
  { hiragana: 'を', katakana: 'ヲ', romaji: 'wo', lesson: 5 },
  { hiragana: 'ん', katakana: 'ン', romaji: 'n', lesson: 5 },

  // Lesson 6: Dakuten and Handakuten (G, Z, D, B, P columns)
  { hiragana: 'が', katakana: 'ガ', romaji: 'ga', lesson: 6 },
  { hiragana: 'ぎ', katakana: 'ギ', romaji: 'gi', lesson: 6 },
  { hiragana: 'ぐ', katakana: 'グ', romaji: 'gu', lesson: 6 },
  { hiragana: 'げ', katakana: 'ゲ', romaji: 'ge', lesson: 6 },
  { hiragana: 'ご', katakana: 'ゴ', romaji: 'go', lesson: 6 },
  
  { hiragana: 'ざ', katakana: 'ザ', romaji: 'za', lesson: 6 },
  { hiragana: 'じ', katakana: 'ジ', romaji: 'ji', lesson: 6 },
  { hiragana: 'ず', katakana: 'ズ', romaji: 'zu', lesson: 6 },
  { hiragana: 'ぜ', katakana: 'ゼ', romaji: 'ze', lesson: 6 },
  { hiragana: 'ぞ', katakana: 'ゾ', romaji: 'zo', lesson: 6 },
  
  { hiragana: 'だ', katakana: 'ダ', romaji: 'da', lesson: 6 },
  { hiragana: 'ぢ', katakana: 'ヂ', romaji: 'ji', lesson: 6 }, // Often written as ji or dji, standardizing to ji/dji depending on user input can be complex, sticking to typical romaji input 'ji' / 'dzu'
  { hiragana: 'づ', katakana: 'ヅ', romaji: 'zu', lesson: 6 },
  { hiragana: 'で', katakana: 'デ', romaji: 'de', lesson: 6 },
  { hiragana: 'ど', katakana: 'ド', romaji: 'do', lesson: 6 },
  
  { hiragana: 'ば', katakana: 'バ', romaji: 'ba', lesson: 6 },
  { hiragana: 'び', katakana: 'ビ', romaji: 'bi', lesson: 6 },
  { hiragana: 'ぶ', katakana: 'ブ', romaji: 'bu', lesson: 6 },
  { hiragana: 'べ', katakana: 'ベ', romaji: 'be', lesson: 6 },
  { hiragana: 'ぼ', katakana: 'ボ', romaji: 'bo', lesson: 6 },
  
  { hiragana: 'ぱ', katakana: 'パ', romaji: 'pa', lesson: 6 },
  { hiragana: 'ぴ', katakana: 'ピ', romaji: 'pi', lesson: 6 },
  { hiragana: 'ぷ', katakana: 'プ', romaji: 'pu', lesson: 6 },
  { hiragana: 'ぺ', katakana: 'ペ', romaji: 'pe', lesson: 6 },
  { hiragana: 'ぽ', katakana: 'ポ', romaji: 'po', lesson: 6 },
];

export const LESSONS = [
  { value: 0, label: 'All Lessons (Complete)' },
  { value: 1, label: 'Genki 1: Lesson 1 (a - ko)' },
  { value: 2, label: 'Genki 1: Lesson 2 (sa - to)' },
  { value: 3, label: 'Genki 1: Lesson 3 (na - ho)' },
  { value: 4, label: 'Genki 1: Lesson 4 (ma - yo)' },
  { value: 5, label: 'Genki 1: Lesson 5 (ra - n)' },
  { value: 6, label: 'Genki 1: Lesson 6 (Dakuten/Handakuten)' },
];
