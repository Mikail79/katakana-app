export type SentenceData = {
  hiragana: string;
  katakana: string;
  romaji: string;
  meaning: string;
  lesson: number;
};

// Gairaigo (loan words) often used as sentences or common phrases written in Katakana.
export const sentenceData: SentenceData[] = [
  // Lesson 1: Basic Foods and Drinks
  { hiragana: 'わたしはこーひーをのみます', katakana: 'ワタシハコーヒーヲノミマス', romaji: 'watashi wa koohii o nomimasu', meaning: 'I drink coffee.', lesson: 1 },
  { hiragana: 'これはちーずけーきです', katakana: 'コレハチーズケーキデス', romaji: 'kore wa chiizukeeki desu', meaning: 'This is cheesecake.', lesson: 1 },
  { hiragana: 'おいしいはんーばがー', katakana: 'オイシイハンバーガー', romaji: 'oishii hanbaagaa', meaning: 'Delicious hamburger.', lesson: 1 },
  { hiragana: 'とまととばなな', katakana: 'トマトトバナナ', romaji: 'tomato to banana', meaning: 'Tomato and banana.', lesson: 1 },
  { hiragana: 'あいすくりーむがすきです', katakana: 'アイスクリームガスキデス', romaji: 'aisukuriimu ga suki desu', meaning: 'I like ice cream.', lesson: 1 },

  // Lesson 2: Places and Objects
  { hiragana: 'すーぱーへいきます', katakana: 'スーパーヘイキマス', romaji: 'suupaa e ikimasu', meaning: 'I am going to the supermarket.', lesson: 2 },
  { hiragana: 'ほてるはどこですか', katakana: 'ホテルハドコデスカ', romaji: 'hoteru wa doko desu ka', meaning: 'Where is the hotel?', lesson: 2 },
  { hiragana: 'あたらしいこんぴゅーたー', katakana: 'アタラシイコンピューター', romaji: 'atarashii konpyuutaa', meaning: 'A new computer.', lesson: 2 },
  { hiragana: 'てれびをみます', katakana: 'テレビヲミマス', romaji: 'terebi o mimasu', meaning: 'I watch TV.', lesson: 2 },
  { hiragana: 'てーぶるのうえにあります', katakana: 'テーブルノウエニアリマス', romaji: 'teeburu no ue ni arimasu', meaning: 'It is on the table.', lesson: 2 },

  // Lesson 3: Sports, Hobbies, and Misc
  { hiragana: 'さっかーをします', katakana: 'サッカーヲシマス', romaji: 'sakkaa o shimasu', meaning: 'I play soccer.', lesson: 3 },
  { hiragana: 'ぴあのをひきます', katakana: 'ピアノヲヒキマス', romaji: 'piano o hikimasu', meaning: 'I play the piano.', lesson: 3 },
  { hiragana: 'すきーがじょうずです', katakana: 'スキーガジョウズデス', romaji: 'sukii ga jouzu desu', meaning: 'I am good at skiing.', lesson: 3 },
  { hiragana: 'かめらでしゃしんをとる', katakana: 'カメラデシャシンヲトル', romaji: 'kamera de shashin o toru', meaning: 'Take a picture with a camera.', lesson: 3 },
  { hiragana: 'ろぼっとをつくります', katakana: 'ロボットヲツクリマス', romaji: 'robotto o tsukurimasu', meaning: 'I will make a robot.', lesson: 3 },
];

export const LESSONS = [
  { value: 0, label: 'All Lessons (Complete)' },
  { value: 1, label: 'Lesson 1: Food & Drinks' },
  { value: 2, label: 'Lesson 2: Places & Objects' },
  { value: 3, label: 'Lesson 3: Hobbies & Sports' },
];