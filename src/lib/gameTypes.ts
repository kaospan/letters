/**
 * Game settings and user statistics types
 */

import type { PhonicsMode } from "./phonics";

export interface GameSettings {
  volume: number; // 0.0 to 1.0
  soundEffectsEnabled: boolean;
  phonicsMode: PhonicsMode;
  voiceName: string | null;
  showExampleWords: boolean;
  colorblindMode: boolean;
  hapticFeedback: boolean;
  enhancedClarity: boolean; // Extra emphasis for similar-sounding letters
}

export const DEFAULT_SETTINGS: GameSettings = {
  volume: 0.5,
  soundEffectsEnabled: true,
  phonicsMode: "letter-name",
  voiceName: null,
  showExampleWords: true,
  colorblindMode: false,
  hapticFeedback: true,
  enhancedClarity: true,
};

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface UserStats {
  userName: string;
  totalGamesPlayed: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  highestRound: number;
  perfectRounds: number;
  currentStreak: number;
  longestStreak: number;
  lastPlayedDate: string;
  letterAccuracy: Record<string, { correct: number; total: number }>;
  achievements: Achievement[];
}

export const DEFAULT_STATS: UserStats = {
  userName: "",
  totalGamesPlayed: 0,
  totalQuestionsAnswered: 0,
  totalCorrectAnswers: 0,
  highestRound: 0,
  perfectRounds: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastPlayedDate: new Date().toISOString(),
  letterAccuracy: {},
  achievements: [],
};

export const ACHIEVEMENTS: Omit<Achievement, "earned" | "earnedDate">[] = [
  {
    id: "first-game",
    name: "First Steps",
    description: "Complete your first game!",
    icon: "🎯",
  },
  {
    id: "perfect-round",
    name: "Perfect Round",
    description: "Get all answers correct in one round!",
    icon: "⭐",
  },
  {
    id: "five-perfect",
    name: "Ace Master",
    description: "Complete 5 perfect rounds!",
    icon: "🏆",
  },
  {
    id: "streak-10",
    name: "On Fire!",
    description: "Get 10 correct answers in a row!",
    icon: "🔥",
  },
  {
    id: "round-5",
    name: "Rising Star",
    description: "Reach round 5!",
    icon: "🌟",
  },
  {
    id: "round-10",
    name: "Alphabet Champion",
    description: "Reach round 10!",
    icon: "👑",
  },
  {
    id: "100-games",
    name: "Dedicated Learner",
    description: "Play 100 games!",
    icon: "📚",
  },
  {
    id: "1000-questions",
    name: "Knowledge Seeker",
    description: "Answer 1000 questions!",
    icon: "🧠",
  },
];

/**
 * Calculate overall accuracy percentage
 */
export const calculateAccuracy = (stats: UserStats): number => {
  if (stats.totalQuestionsAnswered === 0) return 0;
  return Math.round(
    (stats.totalCorrectAnswers / stats.totalQuestionsAnswered) * 100
  );
};

/**
 * Check if an achievement should be unlocked
 */
export const checkAchievement = (
  achievementId: string,
  stats: UserStats
): boolean => {
  switch (achievementId) {
    case "first-game":
      return stats.totalGamesPlayed >= 1;
    case "perfect-round":
      return stats.perfectRounds >= 1;
    case "five-perfect":
      return stats.perfectRounds >= 5;
    case "streak-10":
      return stats.longestStreak >= 10;
    case "round-5":
      return stats.highestRound >= 5;
    case "round-10":
      return stats.highestRound >= 10;
    case "100-games":
      return stats.totalGamesPlayed >= 100;
    case "1000-questions":
      return stats.totalQuestionsAnswered >= 1000;
    default:
      return false;
  }
};
