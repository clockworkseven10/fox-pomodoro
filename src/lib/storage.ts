const FOX_COUNT_KEY = "fox-tamagotch-fox-count";
const TIMER_STATE_KEY = "fox-tamagotch-timer-state";

export type TimerStatus = "idle" | "running" | "paused";

export interface PersistedTimerState {
  status: TimerStatus;
  sessionMinutes: number;
  remainingMs: number;
  endTimestamp: number | null;
}

export function loadFoxCount(): number {
  if (typeof window === "undefined") return 1;
  const stored = localStorage.getItem(FOX_COUNT_KEY);
  if (!stored) return 1;
  const count = parseInt(stored, 10);
  return count >= 1 && count <= 3 ? count : 1;
}

export function saveFoxCount(count: number): void {
  localStorage.setItem(FOX_COUNT_KEY, String(Math.min(3, Math.max(1, count))));
}

export function loadTimerState(): PersistedTimerState | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(TIMER_STATE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as PersistedTimerState;
  } catch {
    return null;
  }
}

export function saveTimerState(state: PersistedTimerState): void {
  localStorage.setItem(TIMER_STATE_KEY, JSON.stringify(state));
}

export function clearTimerState(): void {
  localStorage.removeItem(TIMER_STATE_KEY);
}
