import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mascot } from "./Mascot";

interface WelcomeScreenProps {
  onStart: (userName: string) => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  const [userName, setUserName] = useState("");

  const handleStart = () => {
    if (userName.trim()) {
      onStart(userName.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && userName.trim()) {
      handleStart();
    }
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="animate-bounce-in">
          <Mascot mood="happy" size="large" />
        </div>

        <div className="space-y-4 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-primary drop-shadow-lg leading-tight">
            Alphabet Ace Adventures! 🎯
          </h1>
          <p className="text-xl md:text-2xl text-foreground font-medium">
            Master your letters with exciting sounds and games!
          </p>
        </div>

        <div className="bg-card rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-primary/20 animate-scale-in space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-secondary">What's your name, Ace? 🌟</h2>
            <Input
              type="text"
              placeholder="Enter your name here..."
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="text-lg md:text-xl p-6 text-center rounded-2xl border-4 border-primary/30 focus:border-primary shadow-lg"
              maxLength={20}
            />
          </div>

          <h2 className="text-2xl font-bold text-secondary">How to Play:</h2>
          <div className="space-y-3 text-left text-lg">
            <div className="flex items-start gap-3">
              <span className="text-3xl">🔊</span>
              <p>Listen to the letter sound</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl">👆</span>
              <p>Tap the correct letter button</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl">⭐</span>
              <p>Get 10 questions right per round!</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl">🎯</span>
              <p>Each round gets a little faster!</p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleStart}
          disabled={!userName.trim()}
          size="lg"
          className="text-2xl md:text-3xl px-12 py-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 font-bold animate-bounce-in disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          🎮 Start Your Adventure! 🎮
        </Button>
      </div>
    </div>
  );
};
