/**
 * HTML5 Audio controller for the wedding background MP3 track.
 * Loops smoothly, attempts immediate playback when the invitation opens,
 * and falls back cleanly to the first user gesture if browser autoplay policy blocks pre-gesture audio.
 */
type Listener = (playing: boolean) => void;

class WeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private userMuted = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio('/audio/wedding-bgm.mp3');
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.72;
      el.addEventListener('play', () => this.notify());
      el.addEventListener('pause', () => this.notify());
      el.addEventListener('ended', () => this.notify());
      this.audio = el;
    }
    return this.audio;
  }

  private notify() {
    const playing = this.isPlaying();
    this.listeners.forEach((cb) => cb(playing));
  }

  subscribe(cb: Listener): () => void {
    this.listeners.add(cb);
    cb(this.isPlaying());
    return () => {
      this.listeners.delete(cb);
    };
  }

  isPlaying(): boolean {
    return Boolean(this.audio && !this.audio.paused && !this.audio.ended);
  }

  wasUserMuted(): boolean {
    return this.userMuted;
  }

  async start(fromAutoplay = false): Promise<boolean> {
    if (fromAutoplay && this.userMuted) return false;
    const el = this.ensureAudio();
    if (!el) return false;
    if (!fromAutoplay) {
      this.userMuted = false;
    }
    try {
      await el.play();
      this.notify();
      return true;
    } catch {
      // Autoplay prevented prior to user gesture; handled by gesture unlock / envelope open
      this.notify();
      return false;
    }
  }

  stop(explicitByUser = true) {
    if (explicitByUser) {
      this.userMuted = true;
    }
    if (this.audio) {
      this.audio.pause();
    }
    this.notify();
  }

  async toggle(): Promise<boolean> {
    if (this.isPlaying()) {
      this.stop(true);
      return false;
    }
    return this.start(false);
  }
}

export const weddingAudio = new WeddingAudioEngine();
