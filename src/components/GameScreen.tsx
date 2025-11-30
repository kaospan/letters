import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";
import { Mascot } from "./Mascot";
import { LetterButton } from "./LetterButton";
import { ExampleWord } from "./ExampleWord";
import type { GameConfig } from "./AlphabetGame";
import type { GameSettings } from "@/lib/gameTypes";

interface GameScreenProps {
    config: GameConfig;
    userName: string;
    currentLetter: string;
    selectedLetter: string | null;
    isCorrect: boolean | null;
    onLetterSelect: (letter: string) => void;
    onReplay: () => void;
    settings: GameSettings;
}

export const GameScreen = ({
    config,
    userName,
    currentLetter,
    selectedLetter,
    isCorrect,
    onLetterSelect,
    onReplay,
    settings,
}: GameScreenProps) => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const displayLetters = config.isUppercase
        ? letters
        : letters.map((l) => l.toLowerCase());

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="bg-card rounded-3xl p-4 md:p-6 shadow-xl border-4 border-secondary/20">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-center md:text-left">
                            <h2 className="text-2xl md:text-3xl font-bold text-secondary">
                                {userName}'s Adventure
                            </h2>
                            <p className="text-lg md:text-xl text-muted-foreground font-medium">
                                Round {config.round} - Question {config.currentQuestion} of {config.questionsPerRound}
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="bg-primary/10 rounded-full px-6 py-3 border-2 border-primary">
                                <span className="text-2xl md:text-3xl font-bold text-primary">
                                    ⭐ {config.score}
                                </span>
                            </div>
                            <Button
                                onClick={onReplay}
                                size="lg"
                                variant="secondary"
                                className="rounded-full w-14 h-14 md:w-16 md:h-16 shadow-lg hover:shadow-xl transition-all hover:scale-110"
                            >
                                <Volume2 className="w-6 h-6 md:w-8 md:h-8" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mascot */}
                <div className="flex justify-center">
                    <Mascot
                        mood={
                            isCorrect === null
                                ? "listening"
                                : isCorrect
                                    ? "happy"
                                    : "sad"
                        }
                        size="medium"
                    />
                </div>

                {/* Example Word - Show after correct answer if enabled */}
                {isCorrect && settings.showExampleWords && (
                    <ExampleWord letter={currentLetter} show={true} />
                )}

                {/* Instruction */}
                <div className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-foreground bg-card rounded-full px-8 py-4 inline-block shadow-lg border-4 border-highlight/30">
                        {selectedLetter
                            ? isCorrect
                                ? "🎉 That's Right! 🎉"
                                : `❌ Oops! The answer is ${config.isUppercase ? currentLetter : currentLetter.toLowerCase()}`
                            : "👂 Listen and pick the letter! 👂"}
                    </p>
                </div>

                {/* Letter Grid */}
                <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                    {displayLetters.map((letter) => (
                        <LetterButton
                            key={letter}
                            letter={letter}
                            onClick={() => onLetterSelect(letter)}
                            disabled={selectedLetter !== null}
                            isSelected={selectedLetter === letter}
                            isCorrect={
                                selectedLetter === letter ? isCorrect : null
                            }
                            showCorrect={
                                selectedLetter !== null &&
                                !isCorrect &&
                                letter.toUpperCase() === currentLetter
                            }
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
