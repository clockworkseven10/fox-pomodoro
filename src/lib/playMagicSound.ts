const MAGIC_NOTES = [523.25, 659.25, 783.99, 1046.5, 1318.51];

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) return null;

  if (!audioContext) {
    audioContext = new AudioCtx();
  }

  return audioContext;
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (ctx?.state === "suspended") {
    void ctx.resume();
  }
}

export function playMagicCompleteSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  void ctx.resume();

  const start = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.22, start);
  master.connect(ctx.destination);

  MAGIC_NOTES.forEach((frequency, index) => {
    const noteStart = start + index * 0.1;

    const tone = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const toneGain = ctx.createGain();
    const shimmerGain = ctx.createGain();

    tone.type = "triangle";
    tone.frequency.setValueAtTime(frequency, noteStart);

    shimmer.type = "sine";
    shimmer.frequency.setValueAtTime(frequency * 2, noteStart);

    toneGain.gain.setValueAtTime(0, noteStart);
    toneGain.gain.linearRampToValueAtTime(0.7, noteStart + 0.02);
    toneGain.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.55);

    shimmerGain.gain.setValueAtTime(0, noteStart);
    shimmerGain.gain.linearRampToValueAtTime(0.18, noteStart + 0.02);
    shimmerGain.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.35);

    tone.connect(toneGain);
    shimmer.connect(shimmerGain);
    toneGain.connect(master);
    shimmerGain.connect(master);

    tone.start(noteStart);
    shimmer.start(noteStart);
    tone.stop(noteStart + 0.6);
    shimmer.stop(noteStart + 0.4);
  });
}
