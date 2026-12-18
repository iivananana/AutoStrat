export type SoundCue = 'activate' | 'tick' | 'confirm' | 'ready' | 'complete' | 'warn';

class SoundEngine {
  private enabled = false;
  private volume = 0.35;
  private cache = new Map<SoundCue, HTMLAudioElement>();
  private lastTickTime = 0;

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  setVolume(volume: number): void {
    this.volume = Math.min(1, Math.max(0, volume));
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  getVolume(): number {
    return this.volume;
  }

  play(cue: SoundCue): void {
    if (!this.enabled || typeof window === 'undefined' || this.volume <= 0) return;

    const now = performance.now();
    if (cue === 'tick' && now - this.lastTickTime < 45) return;
    if (cue === 'tick') this.lastTickTime = now;

    try {
      let base = this.cache.get(cue);
      if (!base) {
        base = new Audio(`/audio/${cue}.wav`);
        base.preload = 'auto';
        this.cache.set(cue, base);
      }
      const instance = base.cloneNode() as HTMLAudioElement;
      instance.volume = this.volume;
      void instance.play().catch(() => {
        // Ignore browser autoplay restrictions silently
      });
    } catch {
      // Ignore audio errors cleanly
    }
  }
}

export const soundEngine = new SoundEngine();
