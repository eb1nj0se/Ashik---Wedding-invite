// Native Web Audio API Synthesizer for Romantic Music Box Chime
// Generates gentle acoustic bell-like music box tones without requiring external audio files.

let audioCtx: AudioContext | null = null;
let isPlaying = false;
let sequenceTimer: number | null = null;

// Gentle romantic melodic sequence (Pachelbel Canon / Wedding theme notes in Hz)
const MELODY_NOTES: Array<{ freq: number; dur: number; delay: number }> = [
  { freq: 587.33, dur: 1.2, delay: 0 },    // D5
  { freq: 440.0, dur: 1.1, delay: 600 },   // A4
  { freq: 493.88, dur: 1.2, delay: 1200 }, // B4
  { freq: 369.99, dur: 1.1, delay: 1800 }, // F#4
  { freq: 392.0, dur: 1.2, delay: 2400 },  // G4
  { freq: 293.66, dur: 1.1, delay: 3000 }, // D4
  { freq: 392.0, dur: 1.2, delay: 3600 },  // G4
  { freq: 440.0, dur: 1.4, delay: 4200 },  // A4
  // Second phrase
  { freq: 587.33, dur: 1.1, delay: 4900 }, // D5
  { freq: 659.25, dur: 1.1, delay: 5400 }, // E5
  { freq: 739.99, dur: 1.5, delay: 6000 }, // F#5
  { freq: 587.33, dur: 1.8, delay: 6800 }, // D5
];

const LOOP_LENGTH = 8400; // ms

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playMusicBoxChime(ctx: AudioContext, frequency: number, duration: number) {
  const osc = ctx.createOscillator();
  const oscOvertone = ctx.createOscillator();
  const gainNode = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  const now = ctx.currentTime;

  // Primary tone (sine with subtle bright shimmer)
  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, now);

  // Gentle overtone for music box shimmer
  oscOvertone.type = 'triangle';
  oscOvertone.frequency.setValueAtTime(frequency * 2, now);

  // Soft lowpass filter to warm the acoustics
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2200, now);
  filter.frequency.exponentialRampToValueAtTime(800, now + duration);

  // Delicate envelope: instant bell attack, gentle exponential decay
  gainNode.gain.setValueAtTime(0.001, now);
  gainNode.gain.linearRampToValueAtTime(0.07, now + 0.015);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  oscOvertone.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(now);
  oscOvertone.start(now);
  osc.stop(now + duration + 0.1);
  oscOvertone.stop(now + duration + 0.1);
}

export function startWeddingMusic(onStateChange?: (playing: boolean) => void) {
  try {
    const ctx = getAudioContext();
    isPlaying = true;
    onStateChange?.(true);

    const playLoop = () => {
      if (!isPlaying) return;
      MELODY_NOTES.forEach((note) => {
        window.setTimeout(() => {
          if (isPlaying) {
            playMusicBoxChime(ctx, note.freq, note.dur);
          }
        }, note.delay);
      });

      sequenceTimer = window.setTimeout(() => {
        if (isPlaying) playLoop();
      }, LOOP_LENGTH);
    };

    playLoop();
  } catch (err) {
    console.warn('Audio playback not supported or user gesture needed:', err);
    isPlaying = false;
    onStateChange?.(false);
  }
}

export function stopWeddingMusic(onStateChange?: (playing: boolean) => void) {
  isPlaying = false;
  if (sequenceTimer) {
    window.clearTimeout(sequenceTimer);
    sequenceTimer = null;
  }
  onStateChange?.(false);
}

export function toggleWeddingMusic(onStateChange?: (playing: boolean) => void): boolean {
  if (isPlaying) {
    stopWeddingMusic(onStateChange);
    return false;
  } else {
    startWeddingMusic(onStateChange);
    return true;
  }
}
