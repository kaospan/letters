/**
 * Phonics data for letter sounds and example words
 * Helps ESL learners understand letter pronunciation
 */

import { HEBREW_PHONICS_DATA } from "./hebrewPhonics";
import type { Language } from "./languages";

export type PhonicsMode = "letter-name" | "letter-sound";

export interface LetterPhonics {
  letter: string;
  letterName: string; // "A", "B", "C"
  letterSound: string; // "ah", "buh", "kuh"
  letterSoundEmphasis: string; // Enhanced pronunciation for clarity
  exampleWord: string;
  emoji: string;
}

export const PHONICS_DATA: Record<string, LetterPhonics> = {
  A: {
    letter: "A",
    letterName: "A",
    letterSound: "ah",
    letterSoundEmphasis: "ahhh, like apple",
    exampleWord: "Apple",
    emoji: "🍎",
  },
  B: {
    letter: "B",
    letterName: "B",
    letterSound: "buh",
    letterSoundEmphasis: "buh buh, like ball",
    exampleWord: "Ball",
    emoji: "⚽",
  },
  C: {
    letter: "C",
    letterName: "C",
    letterSound: "kuh",
    letterSoundEmphasis: "kuh kuh, like cat",
    exampleWord: "Cat",
    emoji: "🐱",
  },
  D: {
    letter: "D",
    letterName: "D",
    letterSound: "duh",
    letterSoundEmphasis: "duh duh, like dog",
    exampleWord: "Dog",
    emoji: "🐕",
  },
  E: {
    letter: "E",
    letterName: "E",
    letterSound: "eh",
    letterSoundEmphasis: "ehhh, like elephant",
    exampleWord: "Elephant",
    emoji: "🐘",
  },
  F: {
    letter: "F",
    letterName: "F",
    letterSound: "fuh",
    letterSoundEmphasis: "fff fff, like fish",
    exampleWord: "Fish",
    emoji: "🐟",
  },
  G: {
    letter: "G",
    letterName: "G",
    letterSound: "guh",
    letterSoundEmphasis: "guh guh, like grapes",
    exampleWord: "Grapes",
    emoji: "🍇",
  },
  H: {
    letter: "H",
    letterName: "H",
    letterSound: "huh",
    letterSoundEmphasis: "hhh hhh, like hat",
    exampleWord: "Hat",
    emoji: "🎩",
  },
  I: {
    letter: "I",
    letterName: "I",
    letterSound: "ih",
    letterSoundEmphasis: "ihhh, like ice cream",
    exampleWord: "Ice cream",
    emoji: "🍦",
  },
  J: {
    letter: "J",
    letterName: "J",
    letterSound: "juh",
    letterSoundEmphasis: "juh juh, like juice",
    exampleWord: "Juice",
    emoji: "🧃",
  },
  K: {
    letter: "K",
    letterName: "K",
    letterSound: "kuh",
    letterSoundEmphasis: "kuh kuh, like kite",
    exampleWord: "Kite",
    emoji: "🪁",
  },
  L: {
    letter: "L",
    letterName: "L",
    letterSound: "luh",
    letterSoundEmphasis: "lll lll, like lion",
    exampleWord: "Lion",
    emoji: "🦁",
  },
  M: {
    letter: "M",
    letterName: "M",
    letterSound: "muh",
    letterSoundEmphasis: "mmm mmm, like monkey",
    exampleWord: "Monkey",
    emoji: "🐵",
  },
  N: {
    letter: "N",
    letterName: "N",
    letterSound: "nuh",
    letterSoundEmphasis: "nnn nnn, like nose",
    exampleWord: "Nose",
    emoji: "👃",
  },
  O: {
    letter: "O",
    letterName: "O",
    letterSound: "ah",
    letterSoundEmphasis: "ohhh, like orange",
    exampleWord: "Orange",
    emoji: "🍊",
  },
  P: {
    letter: "P",
    letterName: "P",
    letterSound: "puh",
    letterSoundEmphasis: "puh puh, like pizza",
    exampleWord: "Pizza",
    emoji: "🍕",
  },
  Q: {
    letter: "Q",
    letterName: "Q",
    letterSound: "kwuh",
    letterSoundEmphasis: "kwuh kwuh, like queen",
    exampleWord: "Queen",
    emoji: "👑",
  },
  R: {
    letter: "R",
    letterName: "R",
    letterSound: "ruh",
    letterSoundEmphasis: "rrr rrr, like rainbow",
    exampleWord: "Rainbow",
    emoji: "🌈",
  },
  S: {
    letter: "S",
    letterName: "S",
    letterSound: "suh",
    letterSoundEmphasis: "sss sss, like sun",
    exampleWord: "Sun",
    emoji: "☀️",
  },
  T: {
    letter: "T",
    letterName: "T",
    letterSound: "tuh",
    letterSoundEmphasis: "tuh tuh, like tree",
    exampleWord: "Tree",
    emoji: "🌳",
  },
  U: {
    letter: "U",
    letterName: "U",
    letterSound: "uh",
    letterSoundEmphasis: "uhhh, like umbrella",
    exampleWord: "Umbrella",
    emoji: "☂️",
  },
  V: {
    letter: "V",
    letterName: "V",
    letterSound: "vuh",
    letterSoundEmphasis: "vvv vvv, like van",
    exampleWord: "Van",
    emoji: "🚐",
  },
  W: {
    letter: "W",
    letterName: "W",
    letterSound: "wuh",
    letterSoundEmphasis: "wuh wuh, like watch",
    exampleWord: "Watch",
    emoji: "⌚",
  },
  X: {
    letter: "X",
    letterName: "X",
    letterSound: "ks",
    letterSoundEmphasis: "ks ks, like box",
    exampleWord: "Box",
    emoji: "📦",
  },
  Y: {
    letter: "Y",
    letterName: "Y",
    letterSound: "yuh",
    letterSoundEmphasis: "yuh yuh, like yo-yo",
    exampleWord: "Yo-yo",
    emoji: "🪀",
  },
  Z: {
    letter: "Z",
    letterName: "Z",
    letterSound: "zuh",
    letterSoundEmphasis: "zzz zzz, like zebra",
    exampleWord: "Zebra",
    emoji: "🦓",
  },
};

/**
 * Get the text to speak based on phonics mode
 * Includes enhanced pronunciation for better audio clarity
 */
export const getLetterToSpeak = (
  letter: string,
  mode: PhonicsMode,
  useEnhanced: boolean = false
): string => {
  const phonics = PHONICS_DATA[letter.toUpperCase()];
  if (!phonics) return letter;

  if (mode === "letter-sound") {
    // Use emphasis version for tricky letters to help distinguish similar sounds
    return useEnhanced ? phonics.letterSoundEmphasis : phonics.letterSound;
  }
  
  return phonics.letterName;
};

/**
 * Get phonics information for a letter
 */
export const getLetterPhonics = (letter: string, language: Language = "en"): LetterPhonics | null => {
  const data = language === "he" ? HEBREW_PHONICS_DATA : PHONICS_DATA;
  return data[letter.toUpperCase()] || data[letter] || null;
};

/**
 * Get phonics data for the specified language
 */
export const getPhonicsData = (language: Language = "en"): Record<string, LetterPhonics> => {
  return language === "he" ? HEBREW_PHONICS_DATA : PHONICS_DATA;
};

/**
 * Check if two letters sound similar and might be confusing
 * Returns true for pairs like B/D, P/T, M/N, etc.
 */
export const areSimilarSoundingLetters = (letter1: string, letter2: string): boolean => {
  const similarPairs = [
    ['B', 'D', 'P', 'T'], // Plosive sounds
    ['M', 'N'], // Nasal sounds
    ['F', 'V'], // Fricative sounds
    ['C', 'K', 'Q'], // Hard K sounds
    ['E', 'I'], // Short vowels
    ['S', 'Z'], // Sibilant sounds
    ['G', 'J'], // Soft sounds
  ];
  
  const upper1 = letter1.toUpperCase();
  const upper2 = letter2.toUpperCase();
  
  return similarPairs.some(group => 
    group.includes(upper1) && group.includes(upper2)
  );
};
