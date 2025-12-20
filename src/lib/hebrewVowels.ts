/**
 * Hebrew Nikkud (Vowel) System
 * נִקּוּד עִבְרִי - Hebrew vowel marks
 * 
 * In Hebrew, consonants need vowel marks (nikkud) to produce sounds.
 * The consonant itself can be silent or modified by the vowel.
 */

export interface HebrewVowel {
  name: string; // Hebrew name
  nameEnglish: string; // English transliteration
  symbol: string; // The nikkud mark
  sound: string; // Phonetic sound
  soundEmphasis: string; // Detailed pronunciation guide
  example: string; // Example with nikkud
  exampleWord: string; // Full word example
  exampleTranslation: string; // English meaning
}

export const HEBREW_VOWELS: Record<string, HebrewVowel> = {
  kamatz: {
    name: "קָמָץ",
    nameEnglish: "Kamatz",
    symbol: "ָ",
    sound: "ah",
    soundEmphasis: "ah like in 'father'",
    example: "אָ",
    exampleWord: "אַבָּא",
    exampleTranslation: "father/dad",
  },
  patah: {
    name: "פַּתַח",
    nameEnglish: "Patah",
    symbol: "ַ",
    sound: "ah",
    soundEmphasis: "ah like in 'father' (shorter)",
    example: "אַ",
    exampleWord: "כַּף",
    exampleTranslation: "spoon",
  },
  tzere: {
    name: "צֵרֵי",
    nameEnglish: "Tzere",
    symbol: "ֵ",
    sound: "eh",
    soundEmphasis: "eh like in 'bed'",
    example: "אֵ",
    exampleWord: "בֵּן",
    exampleTranslation: "son",
  },
  segol: {
    name: "סֶגּוֹל",
    nameEnglish: "Segol",
    symbol: "ֶ",
    sound: "eh",
    soundEmphasis: "eh like in 'bed' (shorter)",
    example: "אֶ",
    exampleWord: "שֶׁמֶשׁ",
    exampleTranslation: "sun",
  },
  hirik: {
    name: "חִירִיק",
    nameEnglish: "Hirik",
    symbol: "ִ",
    sound: "ee",
    soundEmphasis: "ee like in 'see'",
    example: "אִ",
    exampleWord: "דִּיר",
    exampleTranslation: "apartment",
  },
  holam: {
    name: "חֹלָם",
    nameEnglish: "Holam",
    symbol: "ֹ",
    sound: "oh",
    soundEmphasis: "oh like in 'home'",
    example: "אֹ",
    exampleWord: "תֹּם",
    exampleTranslation: "innocence",
  },
  kubutz: {
    name: "קֻבּוּץ",
    nameEnglish: "Kubutz",
    symbol: "ֻ",
    sound: "oo",
    soundEmphasis: "oo like in 'food'",
    example: "אֻ",
    exampleWord: "חֻם",
    exampleTranslation: "brown",
  },
  shuruk: {
    name: "שׁוּרוּק",
    nameEnglish: "Shuruk",
    symbol: "וּ",
    sound: "oo",
    soundEmphasis: "oo like in 'food'",
    example: "וּ",
    exampleWord: "שׁוּם",
    exampleTranslation: "garlic",
  },
};

/**
 * Hebrew consonant-vowel combinations
 * Shows how consonants combine with vowels
 */
export interface HebrewSyllable {
  consonant: string;
  consonantName: string;
  vowel: string; // nikkud symbol
  vowelName: string;
  combined: string; // consonant + vowel
  sound: string;
  soundEmphasis: string;
  exampleWord: string;
  exampleTranslation: string;
  emoji: string;
}

/**
 * Common Hebrew syllables for learning
 */
export const HEBREW_SYLLABLES: HebrewSyllable[] = [
  // Aleph (א) - mostly silent, vowel determines sound
  {
    consonant: "א",
    consonantName: "אָלֶף (Aleph)",
    vowel: "ַ",
    vowelName: "פַּתַח (Patah)",
    combined: "אַ",
    sound: "ah",
    soundEmphasis: "ah - Aleph is silent, patah makes 'ah'",
    exampleWord: "אַבָּא",
    exampleTranslation: "dad",
    emoji: "👨",
  },
  {
    consonant: "א",
    consonantName: "אָלֶף (Aleph)",
    vowel: "ִ",
    vowelName: "חִירִיק (Hirik)",
    combined: "אִ",
    sound: "ee",
    soundEmphasis: "ee - Aleph is silent, hirik makes 'ee'",
    exampleWord: "אִמָּא",
    exampleTranslation: "mom",
    emoji: "👩",
  },
  // Bet (ב)
  {
    consonant: "ב",
    consonantName: "בֵּית (Bet)",
    vowel: "ַ",
    vowelName: "פַּתַח (Patah)",
    combined: "בַּ",
    sound: "bah",
    soundEmphasis: "bah - B sound + ah vowel",
    exampleWord: "בַּיִת",
    exampleTranslation: "house",
    emoji: "🏠",
  },
  {
    consonant: "ב",
    consonantName: "בֵּית (Bet)",
    vowel: "ֵ",
    vowelName: "צֵרֵי (Tzere)",
    combined: "בֵּ",
    sound: "beh",
    soundEmphasis: "beh - B sound + eh vowel",
    exampleWord: "בֵּן",
    exampleTranslation: "son",
    emoji: "👦",
  },
  // Gimel (ג)
  {
    consonant: "ג",
    consonantName: "גִּימֶל (Gimel)",
    vowel: "ַ",
    vowelName: "פַּתַח (Patah)",
    combined: "גַּ",
    sound: "gah",
    soundEmphasis: "gah - G sound + ah vowel",
    exampleWord: "גַּג",
    exampleTranslation: "roof",
    emoji: "🏠",
  },
  // Dalet (ד)
  {
    consonant: "ד",
    consonantName: "דָּלֶת (Dalet)",
    vowel: "ַ",
    vowelName: "פַּתַח (Patah)",
    combined: "דַּ",
    sound: "dah",
    soundEmphasis: "dah - D sound + ah vowel",
    exampleWord: "דַּג",
    exampleTranslation: "fish",
    emoji: "🐟",
  },
  {
    consonant: "ד",
    consonantName: "דָּלֶת (Dalet)",
    vowel: "ֶ",
    vowelName: "סֶגּוֹל (Segol)",
    combined: "דֶּ",
    sound: "deh",
    soundEmphasis: "deh - D sound + eh vowel",
    exampleWord: "דֶּלֶת",
    exampleTranslation: "door",
    emoji: "🚪",
  },
  // Mem (מ)
  {
    consonant: "מ",
    consonantName: "מֵם (Mem)",
    vowel: "ַ",
    vowelName: "פַּתַח (Patah)",
    combined: "מַ",
    sound: "mah",
    soundEmphasis: "mah - M sound + ah vowel",
    exampleWord: "מַיִם",
    exampleTranslation: "water",
    emoji: "💧",
  },
  {
    consonant: "מ",
    consonantName: "מֵם (Mem)",
    vowel: "ִ",
    vowelName: "חִירִיק (Hirik)",
    combined: "מִ",
    sound: "mee",
    soundEmphasis: "mee - M sound + ee vowel",
    exampleWord: "מִיץ",
    exampleTranslation: "juice",
    emoji: "🧃",
  },
  // Shin (ש)
  {
    consonant: "ש",
    consonantName: "שִׁין (Shin)",
    vowel: "ֶ",
    vowelName: "סֶגּוֹל (Segol)",
    combined: "שֶׁ",
    sound: "sheh",
    soundEmphasis: "sheh - SH sound + eh vowel",
    exampleWord: "שֶׁמֶשׁ",
    exampleTranslation: "sun",
    emoji: "☀️",
  },
  {
    consonant: "ש",
    consonantName: "שִׁין (Shin)",
    vowel: "ֻ",
    vowelName: "קֻבּוּץ (Kubutz)",
    combined: "שֻׁ",
    sound: "shoo",
    soundEmphasis: "shoo - SH sound + oo vowel",
    exampleWord: "שׁוּם",
    exampleTranslation: "garlic",
    emoji: "🧄",
  },
  // Lamed (ל)
  {
    consonant: "ל",
    consonantName: "לָמֶד (Lamed)",
    vowel: "ֶ",
    vowelName: "סֶגּוֹל (Segol)",
    combined: "לֶ",
    sound: "leh",
    soundEmphasis: "leh - L sound + eh vowel",
    exampleWord: "לֶחֶם",
    exampleTranslation: "bread",
    emoji: "🍞",
  },
  {
    consonant: "ל",
    consonantName: "לָמֶד (Lamed)",
    vowel: "ִ",
    vowelName: "חִירִיק (Hirik)",
    combined: "לִ",
    sound: "lee",
    soundEmphasis: "lee - L sound + ee vowel",
    exampleWord: "לִמּוֹן",
    exampleTranslation: "lemon",
    emoji: "🍋",
  },
];

/**
 * Get vowel information by its mark
 */
export const getVowelBySymbol = (symbol: string): HebrewVowel | null => {
  return Object.values(HEBREW_VOWELS).find(v => v.symbol === symbol) || null;
};

/**
 * Extract vowels from a Hebrew word with nikkud
 */
export const extractVowels = (word: string): string[] => {
  const vowelMarks = ['ָ', 'ַ', 'ֵ', 'ֶ', 'ִ', 'ֹ', 'ֻ', 'ּ', 'ׁ', 'ׂ'];
  return word.split('').filter(char => vowelMarks.includes(char));
};

/**
 * Check if a string contains nikkud
 */
export const hasNikkud = (text: string): boolean => {
  const vowelMarks = ['ָ', 'ַ', 'ֵ', 'ֶ', 'ִ', 'ֹ', 'ֻ', 'ּ', 'ׁ', 'ׂ'];
  return vowelMarks.some(mark => text.includes(mark));
};
