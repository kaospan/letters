/**
 * Word game vocabulary with progressive difficulty levels
 * Includes phonics information for vowels and consonants
 */

import type { Language } from "./languages";

export type WordDifficulty = "first-letter" | "last-letter" | "middle-vowel";

export interface VowelSound {
  grapheme: string; // Written form: "ea", "ee", "oo", "u"
  phoneme: string; // Sound: /iː/, /uː/, etc.
  pronunciation: string; // "long e", "long u"
  hebrewEquivalent?: string; // Hebrew vowel marking
}

export interface WordChallenge {
  word: string;
  difficulty: WordDifficulty;
  missingPart: string;
  displayWord: string; // Word with blank: "_at", "ca_", "b__k"
  options: string[]; // Multiple choice options
  emoji: string;
  category: string;
  vowelInfo?: VowelSound; // For middle-vowel challenges
}

// Common vowel sounds with Hebrew equivalents
export const VOWEL_SOUNDS: Record<string, VowelSound> = {
  "a": {
    grapheme: "a",
    phoneme: "/æ/",
    pronunciation: "short a (cat)",
    hebrewEquivalent: "ַ (patach)",
  },
  "e": {
    grapheme: "e",
    phoneme: "/ɛ/",
    pronunciation: "short e (bed)",
    hebrewEquivalent: "ֶ (segol)",
  },
  "i": {
    grapheme: "i",
    phoneme: "/ɪ/",
    pronunciation: "short i (sit)",
    hebrewEquivalent: "ִ (hiriq)",
  },
  "o": {
    grapheme: "o",
    phoneme: "/ɒ/",
    pronunciation: "short o (hot)",
    hebrewEquivalent: "ָ (kamatz)",
  },
  "u": {
    grapheme: "u",
    phoneme: "/ʌ/",
    pronunciation: "short u (cup)",
    hebrewEquivalent: "ֻ (kubutz)",
  },
  "ee": {
    grapheme: "ee",
    phoneme: "/iː/",
    pronunciation: "long e (bee)",
    hebrewEquivalent: "ִי (hiriq + yod)",
  },
  "ea": {
    grapheme: "ea",
    phoneme: "/iː/",
    pronunciation: "long e (sea)",
    hebrewEquivalent: "ִי (hiriq + yod)",
  },
  "oo": {
    grapheme: "oo",
    phoneme: "/uː/",
    pronunciation: "long u (moon)",
    hebrewEquivalent: "וּ (vav + dagesh)",
  },
  "oa": {
    grapheme: "oa",
    phoneme: "/oʊ/",
    pronunciation: "long o (boat)",
    hebrewEquivalent: "וֹ (holam)",
  },
  "ai": {
    grapheme: "ai",
    phoneme: "/eɪ/",
    pronunciation: "long a (rain)",
    hebrewEquivalent: "ֵי (tzere + yod)",
  },
  "ay": {
    grapheme: "ay",
    phoneme: "/eɪ/",
    pronunciation: "long a (day)",
    hebrewEquivalent: "ֵי (tzere + yod)",
  },
};

// English word database with progressive difficulty
export const ENGLISH_WORDS = {
  "first-letter": [
    { word: "cat", missing: "c", emoji: "🐱", category: "animals" },
    { word: "dog", missing: "d", emoji: "🐕", category: "animals" },
    { word: "bat", missing: "b", emoji: "🦇", category: "animals" },
    { word: "sun", missing: "s", emoji: "☀️", category: "nature" },
    { word: "hat", missing: "h", emoji: "🎩", category: "clothes" },
    { word: "pen", missing: "p", emoji: "🖊️", category: "objects" },
    { word: "mug", missing: "m", emoji: "☕", category: "objects" },
    { word: "fan", missing: "f", emoji: "🪭", category: "objects" },
    { word: "net", missing: "n", emoji: "🥅", category: "objects" },
    { word: "rug", missing: "r", emoji: "🧺", category: "objects" },
    { word: "van", missing: "v", emoji: "🚐", category: "vehicles" },
    { word: "web", missing: "w", emoji: "🕸️", category: "nature" },
    { word: "zip", missing: "z", emoji: "🤐", category: "objects" },
    { word: "jam", missing: "j", emoji: "🍯", category: "food" },
    { word: "key", missing: "k", emoji: "🔑", category: "objects" },
  ],
  "last-letter": [
    { word: "car", missing: "r", emoji: "🚗", category: "vehicles" },
    { word: "bed", missing: "d", emoji: "🛏️", category: "furniture" },
    { word: "bus", missing: "s", emoji: "🚌", category: "vehicles" },
    { word: "fox", missing: "x", emoji: "🦊", category: "animals" },
    { word: "map", missing: "p", emoji: "🗺️", category: "objects" },
    { word: "bag", missing: "g", emoji: "👜", category: "objects" },
    { word: "pin", missing: "n", emoji: "📌", category: "objects" },
    { word: "box", missing: "x", emoji: "📦", category: "objects" },
    { word: "cup", missing: "p", emoji: "☕", category: "objects" },
    { word: "rat", missing: "t", emoji: "🐀", category: "animals" },
    { word: "hen", missing: "n", emoji: "🐔", category: "animals" },
    { word: "pan", missing: "n", emoji: "🍳", category: "objects" },
    { word: "bin", missing: "n", emoji: "🗑️", category: "objects" },
    { word: "pig", missing: "g", emoji: "🐷", category: "animals" },
    { word: "log", missing: "g", emoji: "🪵", category: "nature" },
  ],
  "middle-vowel": [
    { word: "bee", missing: "ee", vowel: "ee", emoji: "🐝", category: "animals" },
    { word: "tea", missing: "ea", vowel: "ea", emoji: "🍵", category: "food" },
    { word: "sea", missing: "ea", vowel: "ea", emoji: "🌊", category: "nature" },
    { word: "moon", missing: "oo", vowel: "oo", emoji: "🌙", category: "nature" },
    { word: "book", missing: "oo", vowel: "oo", emoji: "📖", category: "objects" },
    { word: "boat", missing: "oa", vowel: "oa", emoji: "⛵", category: "vehicles" },
    { word: "coat", missing: "oa", vowel: "oa", emoji: "🧥", category: "clothes" },
    { word: "rain", missing: "ai", vowel: "ai", emoji: "🌧️", category: "nature" },
    { word: "day", missing: "ay", vowel: "ay", emoji: "☀️", category: "time" },
    { word: "tree", missing: "ee", vowel: "ee", emoji: "🌳", category: "nature" },
    { word: "feet", missing: "ee", vowel: "ee", emoji: "👣", category: "body" },
    { word: "food", missing: "oo", vowel: "oo", emoji: "🍔", category: "food" },
    { word: "goat", missing: "oa", vowel: "oa", emoji: "🐐", category: "animals" },
    { word: "play", missing: "ay", vowel: "ay", emoji: "🎮", category: "activity" },
    { word: "stay", missing: "ay", vowel: "ay", emoji: "🏠", category: "action" },
  ],
};

// Hebrew word database
export const HEBREW_WORDS = {
  "first-letter": [
    { word: "אבא", missing: "א", emoji: "👨", category: "family" }, // abba (father)
    { word: "בית", missing: "ב", emoji: "🏠", category: "places" }, // bayit (house)
    { word: "גמל", missing: "ג", emoji: "🐫", category: "animals" }, // gamal (camel)
    { word: "דלת", missing: "ד", emoji: "🚪", category: "objects" }, // delet (door)
    { word: "הר", missing: "ה", emoji: "⛰️", category: "nature" }, // har (mountain)
    { word: "ורד", missing: "ו", emoji: "🌹", category: "nature" }, // vered (rose)
    { word: "זאב", missing: "ז", emoji: "🐺", category: "animals" }, // ze'ev (wolf)
    { word: "חתול", missing: "ח", emoji: "🐱", category: "animals" }, // chatul (cat)
    { word: "יד", missing: "י", emoji: "✋", category: "body" }, // yad (hand)
    { word: "כלב", missing: "כ", emoji: "🐕", category: "animals" }, // kelev (dog)
  ],
  "last-letter": [
    { word: "לחם", missing: "ם", emoji: "🍞", category: "food" }, // lechem (bread)
    { word: "מים", missing: "ם", emoji: "💧", category: "food" }, // mayim (water)
    { word: "נר", missing: "ר", emoji: "🕯️", category: "objects" }, // ner (candle)
    { word: "סוס", missing: "ס", emoji: "🐴", category: "animals" }, // sus (horse)
    { word: "עין", missing: "ן", emoji: "👁️", category: "body" }, // ayin (eye)
    { word: "פיל", missing: "ל", emoji: "🐘", category: "animals" }, // pil (elephant)
    { word: "קוף", missing: "ף", emoji: "🐵", category: "animals" }, // kof (monkey)
    { word: "רכבת", missing: "ת", emoji: "🚂", category: "vehicles" }, // rakevet (train)
    { word: "שמש", missing: "ש", emoji: "☀️", category: "nature" }, // shemesh (sun)
  ],
  "middle-vowel": [
    { word: "בית", missing: "ִי", vowel: "i", emoji: "🏠", category: "places" }, // bayit
    { word: "כוס", missing: "וֹ", vowel: "o", emoji: "🥤", category: "objects" }, // kos
    { word: "עוף", missing: "וּ", vowel: "u", emoji: "🐔", category: "animals" }, // of
    { word: "שור", missing: "וֹ", vowel: "o", emoji: "🐂", category: "animals" }, // shor
  ],
};

/**
 * Generate a word challenge for the specified difficulty
 */
export const generateWordChallenge = (
  difficulty: WordDifficulty,
  language: Language
): WordChallenge => {
  const wordList = language === "en" ? ENGLISH_WORDS : HEBREW_WORDS;
  const words = wordList[difficulty];
  const randomWord = words[Math.floor(Math.random() * words.length)];

  let displayWord: string;
  let options: string[];
  let vowelInfo: VowelSound | undefined;

  if (difficulty === "first-letter") {
    displayWord = "_" + randomWord.word.slice(1);
    options = generateLetterOptions(randomWord.missing, language);
  } else if (difficulty === "last-letter") {
    displayWord = randomWord.word.slice(0, -1) + "_";
    options = generateLetterOptions(randomWord.missing, language);
  } else {
    // middle-vowel
    const vowelKey = randomWord.vowel || randomWord.missing;
    vowelInfo = VOWEL_SOUNDS[vowelKey];
    const vowelIndex = randomWord.word.indexOf(randomWord.missing);
    displayWord = 
      randomWord.word.substring(0, vowelIndex) +
      "_".repeat(randomWord.missing.length) +
      randomWord.word.substring(vowelIndex + randomWord.missing.length);
    
    if (language === "en") {
      options = generateVowelOptions(randomWord.missing);
    } else {
      options = generateHebrewVowelOptions(randomWord.missing);
    }
  }

  return {
    word: randomWord.word,
    difficulty,
    missingPart: randomWord.missing,
    displayWord,
    options,
    emoji: randomWord.emoji,
    category: randomWord.category,
    vowelInfo,
  };
};

/**
 * Generate letter options for multiple choice
 */
const generateLetterOptions = (correct: string, language: Language): string[] => {
  const alphabet = language === "en" 
    ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")
    : ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט", "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ", "ק", "ר", "ש", "ת"];
  
  const options = new Set([correct.toUpperCase()]);
  
  while (options.size < 4) {
    const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
    options.add(randomLetter);
  }
  
  return Array.from(options).sort(() => Math.random() - 0.5);
};

/**
 * Generate vowel sound options for English
 */
const generateVowelOptions = (correct: string): string[] => {
  const allVowels = ["a", "e", "i", "o", "u", "ee", "ea", "oo", "oa", "ai", "ay"];
  const options = new Set([correct]);
  
  // Add similar-looking or similar-sounding vowels
  while (options.size < 4) {
    const randomVowel = allVowels[Math.floor(Math.random() * allVowels.length)];
    options.add(randomVowel);
  }
  
  return Array.from(options).sort(() => Math.random() - 0.5);
};

/**
 * Generate Hebrew vowel options
 */
const generateHebrewVowelOptions = (correct: string): string[] => {
  const hebrewVowels = ["ַ", "ָ", "ֶ", "ֵ", "ִ", "ֹ", "ֻ", "ִי", "וֹ", "וּ"];
  const options = new Set([correct]);
  
  while (options.size < 4) {
    const randomVowel = hebrewVowels[Math.floor(Math.random() * hebrewVowels.length)];
    options.add(randomVowel);
  }
  
  return Array.from(options).sort(() => Math.random() - 0.5);
};
