import { useState, useEffect } from "react";
import { GameScreen } from "./GameScreen";
import { ResultsScreen } from "./ResultsScreen";
import { WelcomeScreen } from "./WelcomeScreen";
import { GameModeSelect } from "./GameModeSelect";
import { SettingsDialog } from "./SettingsDialog";
import { useSpeech } from "@/hooks/useSpeech";
import { useSoundEffects } from "@/hooks/useSoundEffects";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { getLetterToSpeak, getPhonicsData } from "@/lib/phonics";
import {
    DEFAULT_SETTINGS,
    DEFAULT_STATS,
    ACHIEVEMENTS,
    checkAchievement,
    type GameSettings,
    type UserStats,
} from "@/lib/gameTypes";
import { LANGUAGES, type Language, type GameMode } from "@/lib/languages";
import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon } from "lucide-react";

export type GameState = "welcome" | "mode-select" | "playing" | "results";

export interface GameConfig {
    round: number;
    questionsPerRound: number;
    currentQuestion: number;
    score: number;
    isUppercase: boolean;
    baseDelay: number; // milliseconds before showing correct answer
    speechRate: number; // speech speed multiplier
}

const INITIAL_CONFIG: GameConfig = {
    round: 1,
    questionsPerRound: 10,
    currentQuestion: 1,
    score: 0,
    isUppercase: true,
    baseDelay: 5000,
    speechRate: 0.5, // Slower, clearer speech for better comprehension
};

export const AlphabetGame = () => {
    const [gameState, setGameState] = useState<GameState>("welcome");
    const [config, setConfig] = useState<GameConfig>(INITIAL_CONFIG);
    const [currentLetter, setCurrentLetter] = useState("");
    const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [userName, setUserName] = useState("");
    const [language, setLanguage] = useState<Language>("en");
    const [gameMode, setGameMode] = useState<GameMode>("letters");
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [currentStreak, setCurrentStreak] = useState(0);

    // Persistent storage
    const [settings, setSettings] = useLocalStorage<GameSettings>(
        "alphabet-ace-settings",
        DEFAULT_SETTINGS
    );
    const [stats, setStats] = useLocalStorage<UserStats>(
        "alphabet-ace-stats",
        DEFAULT_STATS
    );

    // Hooks
    const { speak, isSupported, voices, setVoice } = useSpeech();
    const { playSound, setVolume } = useSoundEffects();

    // Sync settings with hooks
    useEffect(() => {
        setVolume(settings.volume);
        setVoice(settings.voiceName);
    }, [settings.volume, settings.voiceName, setVolume, setVoice]);

    // Trigger haptic feedback
    const triggerHaptic = (pattern: number | number[] = 50) => {
        if (settings.hapticFeedback && "vibrate" in navigator) {
            navigator.vibrate(pattern);
        }
    };

    // Generate random letter based on current language
    const generateNewLetter = () => {
        const alphabet = LANGUAGES[language].alphabet;
        const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
        setCurrentLetter(randomLetter);
        setSelectedLetter(null);
        setIsCorrect(null);
        return randomLetter;
    };

    // Handle name submission - go to mode select
    const handleNameSubmit = (name: string) => {
        setUserName(name);
        setGameState("mode-select");
    };

    // Start game with selected mode
    const startGame = (mode: GameMode) => {
        setGameMode(mode);
        setConfig(INITIAL_CONFIG);
        setGameState("playing");
        setCurrentStreak(0);

        // Update stats
        setStats(prev => ({
            ...prev,
            userName: name,
            totalGamesPlayed: prev.totalGamesPlayed + 1,
            lastPlayedDate: new Date().toISOString(),
        }));

        const letter = generateNewLetter();
        const textToSpeak = getLetterToSpeak(letter, settings.phonicsMode, settings.enhancedClarity);
        setTimeout(() => speak(textToSpeak, config.speechRate, settings.volume), 300); if (settings.soundEffectsEnabled) {
            playSound("woosh");
        }
    };

    // Handle answer selection
    const handleLetterSelect = (letter: string) => {
        if (selectedLetter) return; // Prevent multiple selections

        setSelectedLetter(letter);
        const correct = letter.toUpperCase() === currentLetter.toUpperCase();
        setIsCorrect(correct);

        // Update stats
        const letterKey = currentLetter.toUpperCase();
        setStats(prev => {
            const letterAccuracy = prev.letterAccuracy[letterKey] || { correct: 0, total: 0 };
            return {
                ...prev,
                totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
                totalCorrectAnswers: correct ? prev.totalCorrectAnswers + 1 : prev.totalCorrectAnswers,
                currentStreak: correct ? prev.currentStreak + 1 : 0,
                longestStreak: correct ? Math.max(prev.longestStreak, prev.currentStreak + 1) : prev.longestStreak,
                letterAccuracy: {
                    ...prev.letterAccuracy,
                    [letterKey]: {
                        correct: correct ? letterAccuracy.correct + 1 : letterAccuracy.correct,
                        total: letterAccuracy.total + 1,
                    },
                },
            };
        });

        if (correct) {
            setConfig((prev) => ({ ...prev, score: prev.score + 1 }));
            setCurrentStreak(prev => prev + 1);
            if (settings.soundEffectsEnabled) {
                playSound("correct");
            }
            triggerHaptic([50, 30, 50]);
        } else {
            setCurrentStreak(0);
            if (settings.soundEffectsEnabled) {
                playSound("incorrect");
            }
            triggerHaptic(200);
        }

        // Move to next question after delay
        setTimeout(() => {
            if (config.currentQuestion < config.questionsPerRound) {
                setConfig((prev) => ({
                    ...prev,
                    currentQuestion: prev.currentQuestion + 1,
                }));
                const nextLetter = generateNewLetter();
                const textToSpeak = getLetterToSpeak(nextLetter, settings.phonicsMode, settings.enhancedClarity);
                speak(textToSpeak, config.speechRate, settings.volume);
            } else {
                // Check for perfect round
                if (config.score === config.questionsPerRound - 1 && correct) {
                    setStats(prev => ({ ...prev, perfectRounds: prev.perfectRounds + 1 }));
                }
                setGameState("results");
            }
        }, settings.showExampleWords && correct ? 3000 : 2000);
    };

    // Replay current letter
    const replayLetter = () => {
        const textToSpeak = getLetterToSpeak(currentLetter, settings.phonicsMode, settings.enhancedClarity);
        speak(textToSpeak, config.speechRate, settings.volume);
        if (settings.soundEffectsEnabled) {
            playSound("click");
        }
        triggerHaptic(30);
    };

    // Start next round with increased difficulty
    const startNextRound = () => {
        const newRound = config.round + 1;
        // Gradually increase speed but keep it slow and clear (max 0.8 for clarity)
        const newSpeechRate = Math.min(config.speechRate + 0.05, 0.8);
        const newBaseDelay = Math.max(config.baseDelay - 500, 2000);

        // Update stats
        setStats(prev => ({
            ...prev,
            highestRound: Math.max(prev.highestRound, newRound),
        }));

        setConfig({
            round: newRound,
            questionsPerRound: 10,
            currentQuestion: 1,
            score: 0,
            isUppercase: newRound % 2 === 1, // Alternate between upper and lower case
            baseDelay: newBaseDelay,
            speechRate: newSpeechRate,
        });
        setGameState("playing");
        const letter = generateNewLetter();
        const textToSpeak = getLetterToSpeak(letter, settings.phonicsMode, settings.enhancedClarity);
        setTimeout(() => speak(textToSpeak, newSpeechRate, settings.volume), 300);

        if (settings.soundEffectsEnabled) {
            playSound("woosh");
        }
    };

    if (!isSupported) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background p-4">
                <div className="text-center max-w-md">
                    <h1 className="text-3xl font-bold text-destructive mb-4">
                        Browser Not Supported
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Sorry! Your browser doesn't support text-to-speech. Please try using Chrome, Safari, or Edge.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Settings Button - Always visible */}
            <div className="fixed top-4 right-4 z-50">
                <Button
                    onClick={() => setSettingsOpen(true)}
                    size="lg"
                    variant="secondary"
                    className="rounded-full w-14 h-14 shadow-xl hover:shadow-2xl transition-all hover:scale-110"
                >
                    <SettingsIcon className="w-6 h-6" />
                </Button>
            </div>

            {/* Settings Dialog */}
            <SettingsDialog
                isOpen={settingsOpen}
                onClose={() => setSettingsOpen(false)}
                settings={settings}
                onSettingsChange={setSettings}
                availableVoices={voices}
            />

            {gameState === "welcome" && <WelcomeScreen onStart={startGame} />}

            {gameState === "playing" && (
                <GameScreen
                    config={config}
                    userName={userName}
                    currentLetter={currentLetter}
                    selectedLetter={selectedLetter}
                    isCorrect={isCorrect}
                    onLetterSelect={handleLetterSelect}
                    onReplay={replayLetter}
                    settings={settings}
                />
            )}

            {gameState === "results" && (
                <ResultsScreen
                    score={config.score}
                    total={config.questionsPerRound}
                    round={config.round}
                    userName={userName}
                    onNextRound={startNextRound}
                    stats={stats}
                    currentStreak={currentStreak}
                />
            )}
        </div>
    );
};
