/**
 * Hebrew Phonics Data - Syllable-Based System
 * פוֹנֶטִיקָה עִבְרִית
 * 
 * Hebrew uses a consonant + vowel (nikkud) system to produce sounds.
 * The nikkud (vowel marks) determine the sound, not the consonant alone.
 * 
 * For game simplicity, we provide example syllables for each consonant.
 */

import type { LetterPhonics } from "./phonics";

/**
 * Hebrew consonants with their most common syllable examples
 * Each includes a syllable with nikkud showing how consonant + vowel = sound
 */
export const HEBREW_PHONICS_DATA: Record<string, LetterPhonics> = {
  "א": {
    letter: "א",
    letterName: "אָלֶף",
    letterSound: "ah",
    letterSoundEmphasis: "ah - אַ (Aleph is silent, patah vowel makes 'ah')",
    exampleWord: "אַבָּא",
    emoji: "👨",
  },
  "ב": {
    letter: "ב",
    letterName: "בֵּית",
    letterSound: "buh",
    letterSoundEmphasis: "buh - בַּ (Bet + patah = 'ba')",
    exampleWord: "בַּיִת",
    emoji: "🏠",
  },
  "ג": {
    letter: "ג",
    letterName: "גִּימֶל",
    letterSound: "guh",
    letterSoundEmphasis: "guh - גַּ (Gimel + kamatz = 'ga')",
    exampleWord: "גָּמָל",
    emoji: "🐫",
  },
  "ד": {
    letter: "ד",
    letterName: "דָּלֶת",
    letterSound: "duh",
    letterSoundEmphasis: "duh - דֶּ (Dalet + segol = 'de')",
    exampleWord: "דֶּלֶת",
    emoji: "🚪",
  },
  "ה": {
    letter: "ה",
    letterName: "הֵא",
    letterSound: "huh",
    letterSoundEmphasis: "huh - הַ (Hey + patah = 'ha')",
    exampleWord: "הַר",
    emoji: "⛰️",
  },
  "ו": {
    letter: "ו",
    letterName: "וָו",
    letterSound: "vuh",
    letterSoundEmphasis: "vuh - וָ (Vav + kamatz = 'va')",
    exampleWord: "וָרֹד",
    emoji: "🌹",
  },
  "ז": {
    letter: "ז",
    letterName: "זַיִן",
    letterSound: "zuh",
    letterSoundEmphasis: "zuh - זְ (Zayin + shva = 'ze')",
    exampleWord: "זְאֵב",
    emoji: "🐺",
  },
  "ח": {
    letter: "ח",
    letterName: "חֵית",
    letterSound: "khuh",
    letterSoundEmphasis: "khuh - חָ (Chet + kamatz = 'kha')",
    exampleWord: "חָתוּל",
    emoji: "🐱",
  },
  "ט": {
    letter: "ט",
    letterName: "טֵית",
    letterSound: "tuh",
    letterSoundEmphasis: "tuh - טֶ (Tet + segol = 'te')",
    exampleWord: "טֶלֶפוֹן",
    emoji: "📱",
  },
  "י": {
    letter: "י",
    letterName: "יוֹד",
    letterSound: "yuh",
    letterSoundEmphasis: "yuh - יָ (Yud + kamatz = 'ya')",
    exampleWord: "יָד",
    emoji: "✋",
  },
  "כ": {
    letter: "כ",
    letterName: "כַּף",
    letterSound: "kuh",
    letterSoundEmphasis: "kuh - כֶּ (Kaf + segol = 'ke')",
    exampleWord: "כֶּלֶב",
    emoji: "🐕",
  },
  "ל": {
    letter: "ל",
    letterName: "לָמֶד",
    letterSound: "luh",
    letterSoundEmphasis: "luh - לֶ (Lamed + segol = 'le')",
    exampleWord: "לֶחֶם",
    emoji: "🍞",
  },
  "מ": {
    letter: "מ",
    letterName: "מֵם",
    letterSound: "muh",
    letterSoundEmphasis: "muh - מַ (Mem + patah = 'ma')",
    exampleWord: "מַיִם",
    emoji: "💧",
  },
  "נ": {
    letter: "נ",
    letterName: "נוּן",
    letterSound: "nuh",
    letterSoundEmphasis: "nuh - נֵ (Nun + tzere = 'ne')",
    exampleWord: "נֵר",
    emoji: "🕯️",
  },
  "ס": {
    letter: "ס",
    letterName: "סָמֶךְ",
    letterSound: "suh",
    letterSoundEmphasis: "suh - סוּ (Samech + shuruk = 'su')",
    exampleWord: "סוּס",
    emoji: "🐴",
  },
  "ע": {
    letter: "ע",
    letterName: "עַיִן",
    letterSound: "ah",
    letterSoundEmphasis: "ah - עַ (Ayin is silent/guttural, patah makes 'a')",
    exampleWord: "עַיִן",
    emoji: "👁️",
  },
  "פ": {
    letter: "פ",
    letterName: "פֵּא",
    letterSound: "puh",
    letterSoundEmphasis: "puh - פִּ (Pey + hirik = 'pi')",
    exampleWord: "פִּיל",
    emoji: "🐘",
  },
  "צ": {
    letter: "צ",
    letterName: "צָדִי",
    letterSound: "tsuh",
    letterSoundEmphasis: "tsuh - צִ (Tzadi + hirik = 'tzi')",
    exampleWord: "צִפּוֹר",
    emoji: "🐦",
  },
  "ק": {
    letter: "ק",
    letterName: "קוֹף",
    letterSound: "kuh",
    letterSoundEmphasis: "kuh - קוֹ (Kuf + holam = 'ko')",
    exampleWord: "קוֹף",
    emoji: "🐵",
  },
  "ר": {
    letter: "ר",
    letterName: "רֵישׁ",
    letterSound: "ruh",
    letterSoundEmphasis: "ruh - רַ (Resh + patah = 'ra')",
    exampleWord: "רַכֶּבֶת",
    emoji: "🚂",
  },
  "ש": {
    letter: "ש",
    letterName: "שִׁין",
    letterSound: "shuh",
    letterSoundEmphasis: "shuh - שֶׁ (Shin + segol = 'she')",
    exampleWord: "שֶׁמֶשׁ",
    emoji: "☀️",
  },
  "ת": {
    letter: "ת",
    letterName: "תָּו",
    letterSound: "tuh",
    letterSoundEmphasis: "tuh - תַּ (Tav + patah = 'ta')",
    exampleWord: "תַּפּוּחַ",
    emoji: "🍎",
  },
};
