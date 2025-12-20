import { Button } from "@/components/ui/button";
import { Mascot } from "./Mascot";
import type { GameMode, Language } from "@/lib/languages";
import { TRANSLATIONS, translate } from "@/lib/languages";

interface GameModeSelectProps {
  userName: string;
  language: Language;
  onSelectMode: (mode: GameMode) => void;
}

export const GameModeSelect = ({ userName, language, onSelectMode }: GameModeSelectProps) => {
  const t = TRANSLATIONS[language];
  const isRTL = language === "he";

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 md:p-8 ${isRTL ? "rtl" : "ltr"}`}>
      <div className="max-w-4xl w-full text-center space-y-8">
        <div className="animate-bounce-in">
          <Mascot mood="happy" size="large" />
        </div>

        <div className="space-y-4 animate-fade-in">
          <h1 className="text-3xl md:text-5xl font-bold text-primary drop-shadow-lg leading-tight">
            {translate(t.chooseGameMode)}
          </h1>
          <p className="text-xl md:text-2xl text-foreground font-medium">
            {translate("Hello, {name}! 👋", { name: userName })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 animate-scale-in">
          {/* Letters Game */}
          <Button
            onClick={() => onSelectMode("letters")}
            className="relative h-auto p-0 overflow-hidden group"
          >
            <div className="bg-gradient-to-br from-primary to-secondary p-8 md:p-12 w-full h-full rounded-3xl border-4 border-primary/30 shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-105">
              <div className="flex flex-col items-center gap-4">
                <div className="text-6xl md:text-8xl font-black text-white drop-shadow-lg">
                  1
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white">
                  {t.lettersGame}
                </div>
                <div className="text-5xl md:text-6xl">
                  {language === "en" ? "🔤" : "אבג"}
                </div>
                <p className="text-lg md:text-xl text-white/90 font-medium">
                  {t.lettersGameDesc}
                </p>
              </div>
            </div>
          </Button>

          {/* Words Game */}
          <Button
            onClick={() => onSelectMode("words")}
            className="relative h-auto p-0 overflow-hidden group"
          >
            <div className="bg-gradient-to-br from-secondary to-accent p-8 md:p-12 w-full h-full rounded-3xl border-4 border-secondary/30 shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-105">
              <div className="flex flex-col items-center gap-4">
                <div className="text-6xl md:text-8xl font-black text-white drop-shadow-lg">
                  2
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white">
                  {t.wordsGame}
                </div>
                <div className="text-5xl md:text-6xl">
                  {language === "en" ? "📝" : "מילים"}
                </div>
                <p className="text-lg md:text-xl text-white/90 font-medium">
                  {t.wordsGameDesc}
                </p>
              </div>
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
};
