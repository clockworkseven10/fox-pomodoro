import type { SessionMinutes } from "@/hooks/usePomodoroTimer";

interface SessionSelectorProps {
  selected: SessionMinutes;
  options: readonly SessionMinutes[];
  disabled: boolean;
  onSelect: (minutes: SessionMinutes) => void;
}

export function SessionSelector({
  selected,
  options,
  disabled,
  onSelect,
}: SessionSelectorProps) {
  return (
    <div className="session-selector">
      {options.map((minutes) => (
        <button
          key={minutes}
          type="button"
          className={`session-btn ${selected === minutes ? "session-btn--active" : ""}`}
          disabled={disabled}
          onClick={() => onSelect(minutes)}
          aria-label={`${minutes} minute session`}
          aria-pressed={selected === minutes}
        >
          {minutes}
        </button>
      ))}
    </div>
  );
}
