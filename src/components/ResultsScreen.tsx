import { Button } from "@/components/ui/button";
import { Mascot } from "./Mascot";
import type { UserStats } from "@/lib/gameTypes";

interface ResultsScreenProps {
    score: number;
    total: number;
    round: number;
    userName: string;
    onNextRound: () => void;
    stats: UserStats;
    currentStreak: number;
}

export const ResultsScreen = ({
    score,
    total,
    round,
    userName,
    onNextRound,
    stats,
    currentStreak,
}: ResultsScreenProps) => {
    const percentage = (score / total) * 100;
    const getMessage = () => {
        if (percentage === 100) return `Perfect, ${userName}! You're a superstar! 🌟`;
        if (percentage >= 80) return `Amazing work, ${userName}! You're doing great! 🎉`;
        if (percentage >= 60) return `Good job, ${userName}! Keep practicing! 👍`;
        return `Nice try, ${userName}! Let's practice more! 💪`;
    };

    const getMood = () => {
        if (percentage >= 80) return "happy";
        if (percentage >= 60) return "neutral";
        return "sad";
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
            <div className="max-w-2xl w-full space-y-8">
                <div className="animate-bounce-in">
                    <Mascot mood={getMood()} size="large" />
                </div>

                <div className="bg-card rounded-3xl p-6 md:p-10 shadow-2xl border-4 border-primary/20 space-y-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary">
                        Round {round} Complete, {userName}!
                    </h2>

                    <div className="bg-primary/10 rounded-2xl p-6 border-2 border-primary">
                        <p className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                            You got
                        </p>
                        <p className="text-6xl md:text-8xl font-black text-primary">
                            {score}/{total}
                        </p>
                        <p className="text-xl md:text-2xl font-bold text-foreground mt-2">
                            correct!
                        </p>
                    </div>

                    <p className="text-2xl md:text-3xl font-bold text-accent animate-wiggle">
                        {getMessage()}
                    </p>

                    {/* Streak Display */}
                    {currentStreak >= 3 && (
                        <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl p-4 border-2 border-orange-500">
                            <p className="text-xl md:text-2xl font-bold">
                                🔥 {currentStreak} in a row! Keep it up!
                            </p>
                        </div>
                    )}

                    {score === total && (
                        <div className="flex justify-center gap-4 text-5xl animate-celebrate">
                            🎊 🎉 🎈 ⭐ 🏆
                        </div>
                    )}

                    <div className="space-y-3 text-left text-lg bg-muted rounded-2xl p-4">
                        <p className="font-semibold">Next round will be:</p>
                        <ul className="space-y-2 ml-4">
                            <li>✨ {round % 2 === 1 ? "Lowercase" : "Uppercase"} letters</li>
                            <li>⚡ Slightly faster speech</li>
                            <li>🎯 More challenging!</li>
                        </ul>
                    </div>

                    <Button
                        onClick={onNextRound}
                        size="lg"
                        className="w-full text-2xl md:text-3xl py-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all hover:scale-105 font-bold"
                    >
                        🎮 Continue Your Adventure! 🎮
                    </Button>
                </div>
            </div>
        </div>
    );
};
