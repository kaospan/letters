/**
 * Sound effects hook using Web Audio API
 * Provides engaging audio feedback for game interactions
 */

import { useCallback, useRef } from "react";

type SoundType = "correct" | "incorrect" | "click" | "celebration" | "woosh";

export const useSoundEffects = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const volumeRef = useRef<number>(0.5);

  // Initialize AudioContext lazily
  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  // Play a beep with specified frequency and duration
  const playTone = useCallback(
    (frequency: number, duration: number, type: OscillatorType = "sine") => {
      try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(volumeRef.current, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
          0.01,
          ctx.currentTime + duration
        );

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
      } catch (error) {
        console.error("Sound effect error:", error);
      }
    },
    [getAudioContext]
  );

  // Correct answer sound - cheerful ascending tones
  const playCorrect = useCallback(() => {
    playTone(523.25, 0.1); // C5
    setTimeout(() => playTone(659.25, 0.1), 100); // E5
    setTimeout(() => playTone(783.99, 0.15), 200); // G5
  }, [playTone]);

  // Incorrect answer sound - gentle descending tone
  const playIncorrect = useCallback(() => {
    playTone(392, 0.15, "triangle"); // G4
    setTimeout(() => playTone(329.63, 0.2, "triangle"), 150); // E4
  }, [playTone]);

  // Button click sound - short pop
  const playClick = useCallback(() => {
    playTone(800, 0.05, "square");
  }, [playTone]);

  // Celebration sound - happy melody
  const playCelebration = useCallback(() => {
    const melody = [
      { freq: 523.25, time: 0 }, // C5
      { freq: 659.25, time: 150 }, // E5
      { freq: 783.99, time: 300 }, // G5
      { freq: 1046.5, time: 450 }, // C6
    ];

    melody.forEach(({ freq, time }) => {
      setTimeout(() => playTone(freq, 0.15), time);
    });
  }, [playTone]);

  // Woosh sound - UI transition
  const playWoosh = useCallback(() => {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(400, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      100,
      ctx.currentTime + 0.3
    );

    gainNode.gain.setValueAtTime(volumeRef.current * 0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  }, [getAudioContext]);

  // Play sound by type
  const playSound = useCallback(
    (type: SoundType) => {
      switch (type) {
        case "correct":
          playCorrect();
          break;
        case "incorrect":
          playIncorrect();
          break;
        case "click":
          playClick();
          break;
        case "celebration":
          playCelebration();
          break;
        case "woosh":
          playWoosh();
          break;
      }
    },
    [playCorrect, playIncorrect, playClick, playCelebration, playWoosh]
  );

  // Set volume (0.0 to 1.0)
  const setVolume = useCallback((volume: number) => {
    volumeRef.current = Math.max(0, Math.min(1, volume));
  }, []);

  return {
    playSound,
    setVolume,
    playCorrect,
    playIncorrect,
    playClick,
    playCelebration,
    playWoosh,
  };
};
