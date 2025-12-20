import { getLetterPhonics } from "@/lib/phonics";
import type { Language } from "@/lib/languages";

interface ExampleWordProps {
    letter: string;
    show: boolean;
    language?: Language;
}

export const ExampleWord = ({ letter, show, language = "en" }: ExampleWordProps) => {
    if (!show) return null;

    const phonics = getLetterPhonics(letter, language);
    if (!phonics) return null;

    const isRTL = language === "he";
    const isForText = language === "en" ? "is for" : "זה בשביל";

    return (
        <div className="animate-bounce-in">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-4 md:p-6 shadow-xl border-2 border-primary/30">
                <div className={`flex items-center justify-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-5xl md:text-6xl animate-wiggle">
                        {phonics.emoji}
                    </span>
                    <div className={isRTL ? "text-right" : "text-left"}>
                        <p className="text-base md:text-lg text-muted-foreground font-medium">
                            {phonics.letter} {isForText}
                        </p>
                        <p className="text-2xl md:text-3xl font-bold text-foreground">
                            {phonics.exampleWord}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
