import { WEDDING_CONFIG } from '../data/weddingConfig';

/**
 * HTML5 Audio controller for the wedding invitation background song
 * (Johann Pachelbel - Canon in D, Jacob's Piano).
 * Preloads the track and starts playback synchronously inside the
 * "Open Invitation" tap gesture for reliable iOS Safari & mobile playback.
 */
class WeddingMusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private listeners = new Set<(isPlaying: boolean) => void>();

  constructor() {
    if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
      this.ensureAudio();
    }
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (this.audio) return this.audio;
    if (typeof Audio === 'undefined') return null;

    const audio = new Audio(WEDDING_CONFIG.music.trackUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.85;

    audio.addEventListener('play', () => {
      if (!this.playing) {
        this.playing = true;
        this.notify();
      }
    });

    audio.addEventListener('pause', () => {
      if (this.playing) {
        this.playing = false;
        this.notify();
      }
    });

    audio.addEventListener('error', () => {
      this.playing = false;
      this.notify();
    });

    this.audio = audio;
    return audio;
  }

  public play(): boolean {
    const audio = this.ensureAudio();
    if (!audio) return false;

    try {
      const playPromise = audio.play();
      this.playing = true;
      this.notify();

      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          this.playing = false;
          this.notify();
        });
      }
      return true;
    } catch {
      this.playing = false;
      this.notify();
      return false;
    }
  }

  public pause(): void {
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    if (this.playing) {
      this.playing = false;
      this.notify();
    }
  }

  public toggle(): boolean {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public subscribe(listener: (isPlaying: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.playing));
  }
}

export const weddingMusic = new WeddingMusicPlayer();
