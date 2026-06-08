interface ResetFoxesButtonProps {
  onReset: () => void;
}

export function ResetFoxesButton({ onReset }: ResetFoxesButtonProps) {
  return (
    <button
      type="button"
      className="reset-foxes-btn"
      onClick={onReset}
      aria-label="Reset foxes"
    >
      Reset Foxes
    </button>
  );
}
