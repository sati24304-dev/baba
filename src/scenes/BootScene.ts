import Phaser from 'phaser';
import { gameAudio } from '../audio';
import { bakeCardTextures } from '../cardTextures';
import { ANIMAL_LIST, ANIMALS, FONT_FAMILY, PALETTE } from '../config';
import { hydrateStats } from '../storage';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload(): void {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor(PALETTE.woodBg);

    const loadingText = this.add
      .text(width / 2, height / 2, 'もりパチババ抜き\nじゅんびちゅう...', {
        fontFamily: FONT_FAMILY,
        fontSize: '26px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
        align: 'center',
      })
      .setOrigin(0.5);

    this.load.on('complete', () => {
      loadingText.destroy();
    });

    // Background
    this.load.image('bg_forest_table', 'assets/backgrounds/forest_table.png');

    // 4 animal expression spritesheets (4 frames in 1 row: 0=neutral, 1=nervous, 2=shocked, 3=joyful)
    for (const id of ANIMAL_LIST) {
      const meta = ANIMALS[id];
      this.load.spritesheet(meta.spriteKey, meta.spritePath, {
        frameWidth: meta.frameWidth,
        frameHeight: meta.frameHeight,
      });
    }

    // Raw card art used to bake power-of-two card textures
    this.load.image('raw_card_back', 'assets/sprites/card_back.png');
    this.load.image('raw_card_animals', 'assets/sprites/card_animals_4x4.png');
    this.load.image('raw_card_lion', 'assets/sprites/card_lion.png');
    this.load.image('raw_card_joker', 'assets/sprites/card_joker.png');
  }

  async create(): Promise<void> {
    bakeCardTextures(this);

    // Kick off audio preload and persistent stats hydration in parallel
    await Promise.all([gameAudio.preload().catch(() => {}), hydrateStats()]);

    this.scene.start('TitleScene');
  }
}
