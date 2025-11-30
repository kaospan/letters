import { cn } from "@/lib/utils";

interface MascotProps {
    mood: "happy" | "sad" | "neutral" | "listening";
    size?: "small" | "medium" | "large";
}

export const Mascot = ({ mood, size = "medium" }: MascotProps) => {
    const sizeClasses = {
        small: "text-6xl",
        medium: "text-8xl md:text-9xl",
        large: "text-9xl md:text-[12rem]",
    };

    const getMascotEmoji = () => {
        switch (mood) {
            case "happy":
                return "🐻";
            case "sad":
                return "🐻";
            case "neutral":
                return "🐻";
            case "listening":
                return "🐻";
        }
    };

    const getAnimation = () => {
        switch (mood) {
            case "happy":
                return "animate-celebrate";
            case "sad":
                return "animate-shake";
            case "listening":
                return "animate-float";
            default:
                return "";
        }
    };

    const getBackgroundColor = () => {
        switch (mood) {
            case "happy":
                return "bg-accent/10";
            case "sad":
                return "bg-destructive/10";
            default:
                return "bg-secondary/10";
        }
    };

    return (
        <div
            className={cn(
                "inline-flex items-center justify-center rounded-full p-6 md:p-8 border-4 border-border shadow-2xl",
                sizeClasses[size],
                getAnimation(),
                getBackgroundColor()
            )}
        >
            <span className="filter drop-shadow-lg">{getMascotEmoji()}</span>
        </div>
    );
};
