import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";
import { Mascot } from "./Mascot";
import { LetterButton } from "./LetterButton";
import { ExampleWord } from "./ExampleWord";
import type { GameConfig } from "./AlphabetGame";
import type { GameSettings } from "@/lib/gameTypes";
import type { Language } from "@/lib/languages";
import { LANGUAGES, TRANSLATIONS, translate } from "@/lib/languages";

interface GameScreenProps {
    config: GameConfig;
    userName: string;
    currentLetter: string;
    selectedLetter: string | null;
    isCorrect: boolean | null;
    onLetterSelect: (letter: string) => void;
    onReplay: () => void;
    settings: GameSettings;
    language: Language;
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
    language,
}: GameScreenProps) => {
    const t = TRANSLATIONS[language];
    const isRTL = language === "he";
    const alphabet = LANGUAGES[language].alphabet;
    const displayLetters = config.isUppercase
        ? alphabet
        : alphabet.map((l) => l.toLowerCase());

    return (
        <div className={`h-screen flex flex-col p-4 md:p-6 ${isRTL ? "rtl" : "ltr"}`} dir={isRTL ? "rtl" : "ltr"}>
            <div className="max-w-7xl mx-auto w-full h-full flex flex-col gap-3 md:gap-4">
                {/* Header - Compact */}
                <div className="bg-card rounded-2xl p-3 md:p-4 shadow-xl border-2 border-secondary/20 flex-shrink-0">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                        <div className="text-center sm:text-left">
                            <h2 className="text-lg md:text-xl font-bold text-secondary">
                                {translate(`{name}'s ${t.adventure}`, { name: userName })}
                            </h2>
                            <p className="text-sm md:text-base text-muted-foreground font-medium">
                                {t.round} {config.round} - {t.question} {config.currentQuestion} {t.of} {config.questionsPerRound}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 rounded-full px-4 py-2 border-2 border-primary">
                                <span className="text-xl md:text-2xl font-bold text-primary">
                                    ⭐ {config.score}
                                </span>
                            </div>
                            <Button
                                onClick={onReplay}
                                size="sm"
                                variant="secondary"
                                className="rounded-full w-10 h-10 md:w-12 md:h-12 shadow-lg hover:shadow-xl transition-all hover:scale-110"
                            >
                                <Volume2 className="w-4 h-4 md:w-5 md:h-5" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mascot - Compact */}
                <div className="flex justify-center flex-shrink-0">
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
                    <div className="flex-shrink-0">
                        <ExampleWord letter={currentLetter} show={true} language={language} />
                    </div>
                )}

                {/* Instruction - Compact */}
                <div className="text-center flex-shrink-0">
                    <p className="text-lg md:text-2xl font-bold text-foreground bg-card rounded-full px-6 py-3 inline-block shadow-lg border-2 border-highlight/30">
                        {selectedLetter
                            ? isCorrect
                                ? t.thatsRight
                                : `${t.oopsAnswer} ${config.isUppercase ? currentLetter : currentLetter.toLowerCase()}`
                            : t.listenAndPick}
                    </p>
                </div>

                {/* Letter Grid - Takes remaining space with scroll */}
                <div className={`flex-1 min-h-0 overflow-auto pb-2 ${language === "he" ? "grid grid-cols-5 sm:grid-cols-7 md:grid-cols-8 lg:grid-cols-11" : "grid grid-cols-5 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9"
                    } gap-2 sm:gap-3 md:gap-4 content-start`}>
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
