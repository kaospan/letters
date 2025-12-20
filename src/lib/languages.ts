/**
 * Language configuration and vocabulary data
 * Supports English and Hebrew with full translations
 */

export type Language = "en" | "he";
export type GameMode = "letters" | "words";

export interface LanguageConfig {
  code: Language;
  name: string;
  nativeName: string;
  direction: "ltr" | "rtl";
  alphabet: string[];
}

export const LANGUAGES: Record<Language, LanguageConfig> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    direction: "ltr",
    alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  },
  he: {
    code: "he",
    name: "Hebrew",
    nativeName: "עברית",
    direction: "rtl",
    alphabet: ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט", "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ", "ק", "ר", "ש", "ת"],
  },
};

// UI Translations
export interface UITranslations {
  appTitle: string;
  appSubtitle: string;
  whatIsYourName: string;
  enterNamePlaceholder: string;
  startAdventure: string;
  howToPlay: string;
  listenToSound: string;
  tapCorrectLetter: string;
  getQuestionsRight: string;
  eachRoundFaster: string;
  roundComplete: string;
  youGot: string;
  correct: string;
  perfectMessage: string;
  amazingMessage: string;
  goodJobMessage: string;
  niceTryMessage: string;
  nextRoundWillBe: string;
  lowercase: string;
  uppercase: string;
  slightlyFaster: string;
  moreChallenging: string;
  continueAdventure: string;
  adventure: string;
  round: string;
  question: string;
  of: string;
  listenAndPick: string;
  thatsRight: string;
  oopsAnswer: string;
  inARow: string;
  keepItUp: string;
  chooseGameMode: string;
  lettersGame: string;
  lettersGameDesc: string;
  wordsGame: string;
  wordsGameDesc: string;
}

export const TRANSLATIONS: Record<Language, UITranslations> = {
  en: {
    appTitle: "Alphabet Ace Adventures! 🎯",
    appSubtitle: "Master your letters with exciting sounds and games!",
    whatIsYourName: "What's your name, Ace? 🌟",
    enterNamePlaceholder: "Enter your name here...",
    startAdventure: "🎮 Start Your Adventure! 🎮",
    howToPlay: "How to Play:",
    listenToSound: "Listen to the letter sound",
    tapCorrectLetter: "Tap the correct letter button",
    getQuestionsRight: "Get 10 questions right per round!",
    eachRoundFaster: "Each round gets a little faster!",
    roundComplete: "Round {round} Complete, {name}!",
    youGot: "You got",
    correct: "correct!",
    perfectMessage: "Perfect, {name}! You're a superstar! 🌟",
    amazingMessage: "Amazing work, {name}! You're doing great! 🎉",
    goodJobMessage: "Good job, {name}! Keep practicing! 👍",
    niceTryMessage: "Nice try, {name}! Let's practice more! 💪",
    nextRoundWillBe: "Next round will be:",
    lowercase: "Lowercase",
    uppercase: "Uppercase",
    slightlyFaster: "Slightly faster speech",
    moreChallenging: "More challenging!",
    continueAdventure: "🎮 Continue Your Adventure! 🎮",
    adventure: "Adventure",
    round: "Round",
    question: "Question",
    of: "of",
    listenAndPick: "👂 Listen and pick the letter! 👂",
    thatsRight: "🎉 That's Right! 🎉",
    oopsAnswer: "❌ Oops! The answer is",
    inARow: "in a row!",
    keepItUp: "Keep it up!",
    chooseGameMode: "Choose Your Game Mode",
    lettersGame: "Letters",
    lettersGameDesc: "Learn and practice the alphabet",
    wordsGame: "Words",
    wordsGameDesc: "Spell and recognize simple words",
  },
  he: {
    appTitle: "הרפתקאות אלוף האלפבית! 🎯",
    appSubtitle: "שלוט באותיות שלך עם צלילים ומשחקים מרגשים!",
    whatIsYourName: "מה שמך, אלוף? 🌟",
    enterNamePlaceholder: "הכנס את שמך כאן...",
    startAdventure: "🎮 התחל את ההרפתקה שלך! 🎮",
    howToPlay: "איך משחקים:",
    listenToSound: "הקשב לצליל האות",
    tapCorrectLetter: "לחץ על כפתור האות הנכונה",
    getQuestionsRight: "ענה נכון על 10 שאלות בכל סיבוב!",
    eachRoundFaster: "כל סיבוב נעשה קצת יותר מהיר!",
    roundComplete: "סיבוב {round} הושלם, {name}!",
    youGot: "קיבלת",
    correct: "נכון!",
    perfectMessage: "מושלם, {name}! אתה כוכב-על! 🌟",
    amazingMessage: "עבודה מדהימה, {name}! אתה עושה נהדר! 🎉",
    goodJobMessage: "כל הכבוד, {name}! המשך להתאמן! 👍",
    niceTryMessage: "ניסיון יפה, {name}! בוא נתרגל עוד! 💪",
    nextRoundWillBe: "הסיבוב הבא יהיה:",
    lowercase: "אותיות קטנות",
    uppercase: "אותיות גדולות",
    slightlyFaster: "דיבור מעט מהיר יותר",
    moreChallenging: "מאתגר יותר!",
    continueAdventure: "🎮 המשך את ההרפתקה שלך! 🎮",
    adventure: "הרפתקה",
    round: "סיבוב",
    question: "שאלה",
    of: "מתוך",
    listenAndPick: "👂 הקשב ובחר את האות! 👂",
    thatsRight: "🎉 נכון! 🎉",
    oopsAnswer: "❌ אופס! התשובה היא",
    inARow: "ברצף!",
    keepItUp: "המשך כך!",
    chooseGameMode: "בחר את המשחק שלך",
    lettersGame: "אותיות",
    lettersGameDesc: "למד ותרגל את האלפבית",
    wordsGame: "מילים",
    wordsGameDesc: "אייות וזיהוי מילים פשוטות",
  },
};

// Helper function to replace placeholders in translations
export const translate = (text: string, replacements: Record<string, string> = {}): string => {
  let result = text;
  Object.entries(replacements).forEach(([key, value]) => {
    result = result.replace(`{${key}}`, value);
  });
  return result;
};
