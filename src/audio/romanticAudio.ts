/**
 * Pure Web Audio API romantic music box & sound effect engine.
 * Never autoplays before explicit user interaction.
 */

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private isPlaying = false;
  private isMuted = false;
  private stepIndex = 0;

  // Delicate F-major / D-minor fairytale waltz notes (Hz)
  private readonly melody: Array<number | null> = [
    523.25, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25, null,
    440.0, 523.25, 659.25, 587.33, 523.25, 493.88, 440.0, null,
    349.23, 440.0, 523.25, 698.46, 659.25, 587.33, 523.25, null,
    392.0, 493.88, 587.33, 659.25, 523.25, null, null, null,
  ];

  private readonly bass: Array<number | null> = [
    174.61, null, null, null, 220.0, null, null, null,
    146.83, null, null, null, 196.0, null, null, null,
    174.61, null, null, null, 220.0, null, null, null,
    196.0, null, null, null, 130.81, null, null, null,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.34;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public startMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;
    this.isPlaying = true;
    this.isMuted = false;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.34, ctx.currentTime, 0.25);
    }

    const playTick = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const note = this.melody[this.stepIndex % this.melody.length];
      const bassNote = this.bass[this.stepIndex % this.bass.length];

      if (note) {
        this.playMusicBoxTone(note, now, 1.9, 0.19);
        this.playMusicBoxTone(note * 2, now + 0.01, 0.85, 0.035);
      }
      if (bassNote) {
        this.playWarmPad(bassNote, now, 2.8, 0.1);
        this.playWarmPad(bassNote * 1.5, now + 0.06, 2.6, 0.055);
      }
      this.stepIndex += 1;
    };

    playTick();
    this.musicTimer = window.setInterval(playTick, 560);
  }

  public stopMusic(): void {
    this.isPlaying = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.18);
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  private playMusicBoxTone(freq: number, startTime: number, duration: number, volume: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private playWarmPad(freq: number, startTime: number, duration: number, volume: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  public playBookOpen(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const arp = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    arp.forEach((freq, idx) => {
      this.playMusicBoxTone(freq, now + idx * 0.085, 2.2, 0.14);
    });
    this.playPageTurn();
  }

  public playPageTurn(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const length = Math.floor(ctx.sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const env = Math.sin((i / length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.28;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + 0.18);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  public playRoseChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((f, i) => {
      this.playMusicBoxTone(f, now + i * 0.11, 2.1, 0.14);
    });
  }

  public playBirthdayCelebration(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    // Sparkling celebratory chime fanfare
    const notes = [
      { f: 523.25, t: 0 },
      { f: 587.33, t: 0.14 },
      { f: 659.25, t: 0.28 },
      { f: 783.99, t: 0.42 },
      { f: 1046.5, t: 0.58 },
      { f: 880.0, t: 0.78 },
      { f: 1046.5, t: 0.96 },
      { f: 1318.51, t: 1.18 },
    ];
    notes.forEach((n) => {
      this.playMusicBoxTone(n.f, now + n.t, 2.0, 0.16);
      this.playMusicBoxTone(n.f * 0.5, now + n.t, 1.5, 0.08);
    });
  }
}

export const romanticAudio = new RomanticAudioEngine();
