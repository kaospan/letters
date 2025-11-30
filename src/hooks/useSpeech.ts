import { useState, useEffect } from "react";

export const useSpeech = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string | null>(null);

  useEffect(() => {
    // Check if browser supports speech synthesis
    if ("speechSynthesis" in window) {
      setIsSupported(true);

      // Load available voices
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
      };

      loadVoices();

      // Chrome loads voices asynchronously
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  const speak = (text: string, rate: number = 0.5, volume: number = 1.0) => {
    if (!isSupported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Use selected voice if set
    if (selectedVoiceName) {
      const selectedVoice = voices.find(v => v.name === selectedVoiceName);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
    } else {
      // Prioritize high-quality, clear female English voices
      // Premium voices often include "Premium", "Enhanced", or specific high-quality names
      const premiumVoice = voices.find(
        (voice) =>
          (voice.lang.startsWith("en-US") || voice.lang.startsWith("en-GB")) &&
          (voice.name.toLowerCase().includes("premium") ||
           voice.name.toLowerCase().includes("enhanced") ||
           voice.name.toLowerCase().includes("samantha") ||
           voice.name.toLowerCase().includes("victoria") ||
           voice.name.toLowerCase().includes("karen") ||
           voice.name.toLowerCase().includes("susan") ||
           voice.name.toLowerCase().includes("zira") ||
           voice.name.toLowerCase().includes("hazel") ||
           voice.name.toLowerCase().includes("neural") ||
           voice.name.toLowerCase().includes("natural"))
      );

      // Fallback to any clear English voice
      const englishVoice = voices.find(
        (voice) =>
          voice.lang.startsWith("en-US") ||
          voice.lang.startsWith("en-GB") ||
          voice.lang.startsWith("en")
      );

      if (premiumVoice) {
        utterance.voice = premiumVoice;
      } else if (englishVoice) {
        utterance.voice = englishVoice;
      }
    }

    // Enhanced speech settings for clarity and warmth
    utterance.rate = rate; // Slow and clear (default 0.5 = half speed)
    utterance.pitch = 1.15; // Slightly higher pitch for cheerful, warm tone (audible smile!)
    utterance.volume = volume; // Configurable volume for clarity
    
    // Add slight pause before speaking for better audio initialization
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  const setVoice = (voiceName: string | null) => {
    setSelectedVoiceName(voiceName);
  };

  return { speak, isSupported, voices, setVoice };
};
