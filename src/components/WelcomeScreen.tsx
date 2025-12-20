import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mascot } from "./Mascot";
import { Globe } from "lucide-react";
import type { Language } from "@/lib/languages";
import { TRANSLATIONS, LANGUAGES } from "@/lib/languages";

interface WelcomeScreenProps {
  onStart: (userName: string) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const WelcomeScreen = ({ onStart, language, onLanguageChange }: WelcomeScreenProps) => {
  const [userName, setUserName] = useState("");
  const t = TRANSLATIONS[language];
  const isRTL = language === "he";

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
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 md:p-8 ${isRTL ? "rtl" : "ltr"}`} dir={isRTL ? "rtl" : "ltr"}>
      {/* Language Toggle */}
      <div className="fixed top-4 left-4 z-50">
        <Button
          onClick={() => onLanguageChange(language === "en" ? "he" : "en")}
          size="lg"
          variant="secondary"
          className="rounded-full px-6 py-6 shadow-xl hover:shadow-2xl transition-all hover:scale-110 flex items-center gap-2"
        >
          <Globe className="w-5 h-5" />
          <span className="font-bold">{language === "en" ? "עברית" : "English"}</span>
        </Button>
      </div>

      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="animate-bounce-in">
          <Mascot mood="happy" size="large" />
        </div>

        <div className="space-y-4 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-primary drop-shadow-lg leading-tight">
            {t.appTitle}
          </h1>
          <p className="text-xl md:text-2xl text-foreground font-medium">
            {t.appSubtitle}
          </p>
        </div>

        <div className="bg-card rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-primary/20 animate-scale-in space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-secondary">{t.whatIsYourName}</h2>
            <Input
              type="text"
              placeholder={t.enterNamePlaceholder}
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="text-lg md:text-xl p-6 text-center rounded-2xl border-4 border-primary/30 focus:border-primary shadow-lg"
              maxLength={20}
              dir={isRTL ? "rtl" : "ltr"}
            />
          </div>

          <h2 className="text-2xl font-bold text-secondary">{t.howToPlay}</h2>
          <div className="space-y-3 text-left text-lg">
            <div className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse text-right" : ""}`}>
              <span className="text-3xl">🔊</span>
              <p>{t.listenToSound}</p>
            </div>
            <div className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse text-right" : ""}`}>
              <span className="text-3xl">👆</span>
              <p>{t.tapCorrectLetter}</p>
            </div>
            <div className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse text-right" : ""}`}>
              <span className="text-3xl">⭐</span>
              <p>{t.getQuestionsRight}</p>
            </div>
            <div className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse text-right" : ""}`}>
              <span className="text-3xl">🎯</span>
              <p>{t.eachRoundFaster}</p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleStart}
          disabled={!userName.trim()}
          size="lg"
          className="text-2xl md:text-3xl px-12 py-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 font-bold animate-bounce-in disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {t.startAdventure}
        </Button>
      </div>
    </div>
  );
};
