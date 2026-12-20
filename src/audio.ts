import { createAudio } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_forest.mp3',
  draw: 'assets/audio/sfx_draw.wav',
  tick: 'assets/audio/sfx_tick.wav',
  click: 'assets/audio/sfx_click.wav',
  pair: 'assets/audio/sfx_pair.wav',
  shuffle: 'assets/audio/sfx_shuffle.wav',
  joker: 'assets/audio/sfx_joker.wav',
  agari: 'assets/audio/sfx_agari.wav',
  fanfare: 'assets/audio/sfx_fanfare.wav',
  acornSpin: 'assets/audio/sfx_acorn_spin.wav',
  acornClack: 'assets/audio/sfx_acorn_clack.wav',
};

export type SfxKey =
  | 'draw'
  | 'tick'
  | 'click'
  | 'pair'
  | 'shuffle'
  | 'joker'
  | 'agari'
  | 'fanfare'
  | 'acornSpin'
  | 'acornClack';

class GameAudio {
  private readonly mgr = createAudio({
    bgmVolume: 0.36,
    sfxVolume: 0.78,
    muteStorageKey: 'moripachi_mute_v1',
    defaultSfxMinGapMs: 40,
  });
  private loaded = false;
  private bgmStarted = false;
  private duckTimer: number | null = null;

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load(TRACKS);
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  playSfx(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.mgr.unlock();
    this.mgr.playSfx(key, opts);
  }

  playJokerShock(): void {
    this.mgr.unlock();
    // Briefly duck BGM so the comical shock lands with punch
    if (!this.mgr.isMuted()) {
      this.mgr.setBgmVolume(0.08);
      if (this.duckTimer !== null) {
        window.clearTimeout(this.duckTimer);
      }
      this.duckTimer = window.setTimeout(() => {
        this.mgr.setBgmVolume(0.36);
        this.duckTimer = null;
      }, 1250);
    }
    this.mgr.playSfx('joker', { volume: 0.95 });
  }

  toggleMute(): boolean {
    this.mgr.unlock();
    return this.mgr.toggleMute();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}

export const gameAudio = new GameAudio();
