interface MelodyStep {
  bass: number;
  arp: number;
  melody?: number;
}

class WeddingVinylAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private readonly audioSrc = 'src/services/Untitled Session 1_mixdown.mp3'; // ჩააგდე ფაილი public/audio/marry-you.mp3-ზე

  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private useFallbackSynth = false;
  private step = 0;

  // Fallback სინთეზატორის მელოდია, თუ MP3 ვერ ჩაიტვირთა
  private readonly phrase: MelodyStep[] = [
    { bass: 130.81, arp: 261.63, melody: 523.25 },
    { bass: 130.81, arp: 329.63 },
    { bass: 130.81, arp: 392.0, melody: 523.25 },
    { bass: 130.81, arp: 329.63, melody: 493.88 },
    { bass: 123.47, arp: 246.94, melody: 440.0 },
    { bass: 123.47, arp: 392.0 },
    { bass: 123.47, arp: 293.66, melody: 392.0 },
    { bass: 123.47, arp: 392.0, melody: 440.0 },
    { bass: 110.0, arp: 220.0, melody: 523.25 },
    { bass: 110.0, arp: 261.63 },
    { bass: 110.0, arp: 329.63, melody: 440.0 },
    { bass: 110.0, arp: 392.0, melody: 392.0 },
    { bass: 174.61, arp: 261.63, melody: 349.23 },
    { bass: 174.61, arp: 329.63 },
    { bass: 174.61, arp: 440.0, melody: 329.63 },
    { bass: 174.61, arp: 392.0 },
  ];

  private ensureAudioElement(): HTMLAudioElement {
    if (!this.audio) {
      this.audio = new Audio(this.audioSrc);
      this.audio.loop = true;
      this.audio.preload = 'auto';
    }
    return this.audio;
  }

  private triggerVoice(freq: number, peakGain: number, durationSec: number, type: OscillatorType) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  private playStep(item: MelodyStep) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (this.step % 4 === 0) {
      this.triggerVoice(item.bass, 0.055, 1.5, 'sine');
    }
    this.triggerVoice(item.arp, 0.045, 0.95, 'triangle');
    if (item.melody) {
      this.triggerVoice(item.melody, 0.065, 1.25, 'sine');
    }
  }

  private async startFallbackSynth(): Promise<void> {
    this.useFallbackSynth = true;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) {
        this.isPlaying = true;
        return;
      }
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      this.isPlaying = true;
      this.playStep(this.phrase[this.step % this.phrase.length]);
      this.step += 1;

      if (this.timerId !== null) {
        window.clearInterval(this.timerId);
      }
      this.timerId = window.setInterval(() => {
        if (!this.isPlaying) return;
        this.playStep(this.phrase[this.step % this.phrase.length]);
        this.step += 1;
      }, 360);
    } catch {
      this.isPlaying = true;
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    await this.start();
    return this.isPlaying;
  }

  public async start(): Promise<void> {
    if (this.isPlaying) return;
    this.useFallbackSynth = false;

    try {
      const player = this.ensureAudioElement();
      await player.play();
      this.isPlaying = true;
    } catch {
      // თუ MP3 ფაილი ჯერ არ დევს ან ბრაუზერმა/iframe-მა დაბლოკა, ჩაირთვება fallback სინთეზი
      await this.startFallbackSynth();
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
    }
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.useFallbackSynth = false;
  }
}

export const weddingAudio = new WeddingVinylAudioPlayer();