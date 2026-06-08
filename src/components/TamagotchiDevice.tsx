"use client";

import Image from "next/image";
import { formatTime } from "@/lib/formatTime";
import type { SessionMinutes } from "@/hooks/usePomodoroTimer";
import { FoxRow } from "./FoxRow";
import { SessionSelector } from "./SessionSelector";
import { ControlButtons } from "./ControlButtons";
import { ResetFoxesButton } from "./ResetFoxesButton";
import { CelebrationStars } from "./CelebrationStars";

interface TamagotchiDeviceProps {
  remainingMs: number;
  foxCount: number;
  sessionMinutes: SessionMinutes;
  sessionOptions: readonly SessionMinutes[];
  isRunning: boolean;
  celebrating: boolean;
  onStart: () => void;
  onPause: () => void;
  onResetTimer: () => void;
  onSelectSession: (minutes: SessionMinutes) => void;
  onResetFoxes: () => void;
  onCelebrationComplete: () => void;
}

export function TamagotchiDevice({
  remainingMs,
  foxCount,
  sessionMinutes,
  sessionOptions,
  isRunning,
  celebrating,
  onStart,
  onPause,
  onResetTimer,
  onSelectSession,
  onResetFoxes,
  onCelebrationComplete,
}: TamagotchiDeviceProps) {
  return (
    <div className="app-container">
      <div className="device-wrapper">
        <ResetFoxesButton onReset={onResetFoxes} />

        <div className="device-frame">
          <Image
            src="/images/tamagotch_fox_ver01.png"
            alt="Tamagotchi fox timer device"
            width={320}
            height={320}
            priority
            className="device-image"
          />

          <div className="screen-overlay">
            <p className="timer-display" aria-live="polite">
              {formatTime(remainingMs)}
            </p>
            <FoxRow count={foxCount} />
          </div>

          <SessionSelector
            selected={sessionMinutes}
            options={sessionOptions}
            disabled={isRunning}
            onSelect={onSelectSession}
          />

          <ControlButtons
            onStart={onStart}
            onPause={onPause}
            onReset={onResetTimer}
            isRunning={isRunning}
          />

          <CelebrationStars
            active={celebrating}
            onComplete={onCelebrationComplete}
          />
        </div>
      </div>
    </div>
  );
}
