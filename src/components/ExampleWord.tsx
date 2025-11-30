import { getLetterPhonics } from "@/lib/phonics";

interface ExampleWordProps {
    letter: string;
    show: boolean;
}

export const ExampleWord = ({ letter, show }: ExampleWordProps) => {
    if (!show) return null;

    const phonics = getLetterPhonics(letter);
    if (!phonics) return null;

    return (
        <div className="animate-bounce-in">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-6 shadow-xl border-4 border-primary/30">
                <div className="flex items-center justify-center gap-4">
                    <span className="text-6xl md:text-7xl animate-wiggle">
                        {phonics.emoji}
                    </span>
                    <div className="text-left">
                        <p className="text-lg md:text-xl text-muted-foreground font-medium">
                            {phonics.letter} is for
                        </p>
                        <p className="text-3xl md:text-4xl font-bold text-foreground">
                            {phonics.exampleWord}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
