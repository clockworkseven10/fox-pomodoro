interface ControlButtonsProps {
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  isRunning: boolean;
}

export function ControlButtons({
  onStart,
  onPause,
  onReset,
  isRunning,
}: ControlButtonsProps) {
  return (
    <div className="control-buttons">
      <button
        type="button"
        className="pixel-btn pixel-btn--start"
        onClick={onStart}
        disabled={isRunning}
        aria-label="Start timer"
      />
      <button
        type="button"
        className="pixel-btn pixel-btn--pause"
        onClick={onPause}
        disabled={!isRunning}
        aria-label="Pause timer"
      />
      <button
        type="button"
        className="pixel-btn pixel-btn--reset"
        onClick={onReset}
        aria-label="Reset timer"
      />
    </div>
  );
}
