"use client";

import { useCallback, useState } from "react";
import { useFoxCount } from "@/hooks/useFoxCount";
import { usePomodoroTimer } from "@/hooks/usePomodoroTimer";
import { playMagicCompleteSound, unlockAudio } from "@/lib/playMagicSound";
import { TamagotchiDevice } from "./TamagotchiDevice";

export function PomodoroApp() {
  const [celebrating, setCelebrating] = useState(false);
  const [pendingFox, setPendingFox] = useState(false);
  const { foxCount, addFox, resetFoxes } = useFoxCount();

  const handleSessionComplete = useCallback(() => {
    playMagicCompleteSound();
    setCelebrating(true);
    setPendingFox(true);
  }, []);

  const {
    sessionMinutes,
    status,
    remainingMs,
    sessionOptions,
    start,
    pause,
    reset,
    selectSession,
  } = usePomodoroTimer({ onComplete: handleSessionComplete });

  const handleCelebrationComplete = useCallback(() => {
    setCelebrating(false);
    if (pendingFox) {
      addFox();
      setPendingFox(false);
    }
  }, [addFox, pendingFox]);

  const handleStart = useCallback(() => {
    unlockAudio();
    start();
  }, [start]);

  return (
    <TamagotchiDevice
      remainingMs={remainingMs}
      foxCount={foxCount}
      sessionMinutes={sessionMinutes}
      sessionOptions={sessionOptions}
      isRunning={status === "running"}
      celebrating={celebrating}
      onStart={handleStart}
      onPause={pause}
      onResetTimer={reset}
      onSelectSession={selectSession}
      onResetFoxes={resetFoxes}
      onCelebrationComplete={handleCelebrationComplete}
    />
  );
}
