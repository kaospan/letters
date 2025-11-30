import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LetterButtonProps {
    letter: string;
    onClick: () => void;
    disabled: boolean;
    isSelected: boolean;
    isCorrect: boolean | null;
    showCorrect: boolean;
}

export const LetterButton = ({
    letter,
    onClick,
    disabled,
    isSelected,
    isCorrect,
    showCorrect,
}: LetterButtonProps) => {
    return (
        <Button
            onClick={onClick}
            disabled={disabled}
            className={cn(
                "aspect-square p-4 sm:p-5 md:p-6 lg:p-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold rounded-2xl md:rounded-3xl shadow-lg transition-all duration-300 border-4 md:border-[6px]",
                "hover:scale-110 hover:shadow-xl active:scale-95",
                !disabled && !isSelected && "bg-card text-foreground border-border hover:bg-muted",
                isSelected && isCorrect && "bg-correct text-white border-correct animate-celebrate",
                isSelected && !isCorrect && "bg-incorrect text-white border-incorrect animate-shake",
                showCorrect && "bg-highlight text-foreground border-highlight animate-bounce-in ring-4 ring-correct"
            )}
        >
            {letter}
        </Button>
    );
};
