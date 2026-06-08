"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  loadTimerState,
  saveTimerState,
  type TimerStatus,
} from "@/lib/storage";

const SESSION_OPTIONS = [15, 30, 60] as const;
export type SessionMinutes = (typeof SESSION_OPTIONS)[number];

interface UsePomodoroTimerOptions {
  onComplete: () => void;
}

export function usePomodoroTimer({ onComplete }: UsePomodoroTimerOptions) {
  const [sessionMinutes, setSessionMinutes] = useState<SessionMinutes>(30);
  const [status, setStatus] = useState<TimerStatus>("idle");
  const [remainingMs, setRemainingMs] = useState(30 * 60 * 1000);
  const endTimestampRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  const hydratedRef = useRef(false);

  onCompleteRef.current = onComplete;

  const getSessionMs = useCallback(
    (minutes: number) => minutes * 60 * 1000,
    []
  );

  const persistState = useCallback(
    (
      nextStatus: TimerStatus,
      nextRemainingMs: number,
      nextEndTimestamp: number | null,
      minutesOverride?: SessionMinutes
    ) => {
      saveTimerState({
        status: nextStatus,
        sessionMinutes: minutesOverride ?? sessionMinutes,
        remainingMs: nextRemainingMs,
        endTimestamp: nextEndTimestamp,
      });
    },
    [sessionMinutes]
  );

  const handleComplete = useCallback(() => {
    endTimestampRef.current = null;
    setStatus("idle");
    setRemainingMs(getSessionMs(sessionMinutes));
    persistState("idle", getSessionMs(sessionMinutes), null);
    onCompleteRef.current();
  }, [getSessionMs, persistState, sessionMinutes]);

  const syncFromTimestamp = useCallback(() => {
    const end = endTimestampRef.current;
    if (end === null) return;

    const left = end - Date.now();
    if (left <= 0) {
      handleComplete();
    } else {
      setRemainingMs(left);
    }
  }, [handleComplete]);

  useEffect(() => {
    const stored = loadTimerState();
    if (stored) {
      const minutes = SESSION_OPTIONS.includes(
        stored.sessionMinutes as SessionMinutes
      )
        ? (stored.sessionMinutes as SessionMinutes)
        : 30;
      setSessionMinutes(minutes);

      if (stored.status === "running" && stored.endTimestamp) {
        const left = stored.endTimestamp - Date.now();
        if (left <= 0) {
          setStatus("idle");
          setRemainingMs(minutes * 60 * 1000);
          onCompleteRef.current();
        } else {
          endTimestampRef.current = stored.endTimestamp;
          setStatus("running");
          setRemainingMs(left);
        }
      } else if (stored.status === "paused") {
        endTimestampRef.current = null;
        setStatus("paused");
        setRemainingMs(stored.remainingMs);
      } else {
        setStatus("idle");
        setRemainingMs(stored.remainingMs || minutes * 60 * 1000);
      }
    }
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    if (status !== "running") return;

    const interval = setInterval(syncFromTimestamp, 200);
    return () => clearInterval(interval);
  }, [status, syncFromTimestamp]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && status === "running") {
        syncFromTimestamp();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [status, syncFromTimestamp]);

  const start = useCallback(() => {
    const ms =
      status === "paused" ? remainingMs : getSessionMs(sessionMinutes);
    const end = Date.now() + ms;
    endTimestampRef.current = end;
    setStatus("running");
    setRemainingMs(ms);
    persistState("running", ms, end);
  }, [getSessionMs, persistState, remainingMs, sessionMinutes, status]);

  const pause = useCallback(() => {
    if (status !== "running" || endTimestampRef.current === null) return;
    const left = Math.max(0, endTimestampRef.current - Date.now());
    endTimestampRef.current = null;
    setStatus("paused");
    setRemainingMs(left);
    persistState("paused", left, null);
  }, [persistState, status]);

  const reset = useCallback(() => {
    const ms = getSessionMs(sessionMinutes);
    endTimestampRef.current = null;
    setStatus("idle");
    setRemainingMs(ms);
    persistState("idle", ms, null);
  }, [getSessionMs, persistState, sessionMinutes]);

  const selectSession = useCallback(
    (minutes: SessionMinutes) => {
      if (status === "running") return;
      setSessionMinutes(minutes);
      const ms = getSessionMs(minutes);
      setRemainingMs(ms);
      setStatus("idle");
      endTimestampRef.current = null;
      persistState("idle", ms, null, minutes);
    },
    [getSessionMs, persistState, status]
  );

  return {
    sessionMinutes,
    status,
    remainingMs,
    sessionOptions: SESSION_OPTIONS,
    start,
    pause,
    reset,
    selectSession,
  };
}
