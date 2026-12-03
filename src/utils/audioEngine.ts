export type InstrumentMode = 'piano' | 'violin';

/**
 * Romantic Web Audio API engine generating warm pentatonic acoustic piano
 * and expressive legato violin melodies without relying on external audio files.
 * Only initializes/resumes AudioContext upon explicit user interaction.
 */
class WeddingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private instrument: InstrumentMode = 'piano';
  private timerId: number | null = null;
  private stepIndex = 0;

  // Gentle D-major / pentatonic romantic progression (Hz)
  private readonly melodyNotes = [
    293.66, 369.99, 440.0, 587.33, 523.25, 440.0, 369.99, 329.63,
    246.94, 293.66, 369.99, 440.0, 392.0, 369.99, 329.63, 293.66,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playPianoNote(freq: number, startTime: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, startTime);
    filter.frequency.exponentialRampToValueAtTime(420, startTime + 1.4);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.32, startTime + 0.025);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + 1.85);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.18;

    osc1.connect(filter);
    osc2.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + 1.9);
    osc2.stop(startTime + 1.9);
  }

  private playViolinNote(freq: number, startTime: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);

    // Subtle expressive vibrato
    lfo.frequency.setValueAtTime(5.2, startTime);
    lfoGain.gain.setValueAtTime(2.6, startTime);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(980, startTime);
    filter.Q.setValueAtTime(1.1, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.18, startTime + 0.35);
    env.gain.linearRampToValueAtTime(0.14, startTime + 1.15);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + 1.85);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    lfo.start(startTime);
    osc.stop(startTime + 1.9);
    lfo.stop(startTime + 1.9);
  }

  private scheduleStep = () => {
    if (!this.isPlaying || !this.ctx) return;
    const freq = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
    const now = this.ctx.currentTime + 0.05;

    if (this.instrument === 'piano') {
      this.playPianoNote(freq, now);
      if (this.stepIndex % 2 === 0) {
        this.playPianoNote(freq * 0.5, now);
      }
    } else {
      this.playViolinNote(freq, now);
      if (this.stepIndex % 4 === 0) {
        this.playViolinNote(freq * 0.5, now);
      }
    }

    this.stepIndex += 1;
    this.timerId = window.setTimeout(this.scheduleStep, 820);
  };

  start(mode?: InstrumentMode) {
    if (mode) this.instrument = mode;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleStep();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  setInstrument(mode: InstrumentMode) {
    this.instrument = mode;
  }

  getState() {
    return { isPlaying: this.isPlaying, instrument: this.instrument };
  }
}

export const weddingAudio = new WeddingAudioEngine();
