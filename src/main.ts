import Phaser from 'phaser';
import { PALETTE } from './config';
import { BootScene } from './scenes/BootScene';
import { GameScene } from './scenes/GameScene';
import { TitleScene } from './scenes/TitleScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: PALETTE.woodBg,
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.NO_CENTER,
    width: window.innerWidth,
    height: window.innerHeight,
  },
  render: {
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    maxTextures: 1,
  },
  scene: [BootScene, TitleScene, GameScene],
};

const game = new Phaser.Game(config);

// Handle WebGL context loss gracefully
game.events.once('ready', () => {
  const canvas = game.canvas;
  if (canvas) {
    canvas.addEventListener('webglcontextlost', (ev) => {
      ev.preventDefault();
    });
  }
});

// Expose typed deterministic debug/playtest handle on window.game
window.game = {
  state: {
    screen: 'title',
    score: 0,
    lives: 1,
    player: {
      animalId: 'rabbit',
      name: 'うさみ',
      handCount: 0,
      hasJoker: false,
      finishedRank: null,
    },
    currentTurn: 0,
    turnCount: 0,
    activePlayers: 4,
    phase: 'boot',
    muted: false,
  },
  sim(seconds: number) {
    const steps = Math.max(1, Math.round(seconds * 60));
    const dt = 1000 / 60;
    let now = performance.now();
    for (let i = 0; i < steps; i++) {
      now += dt;
      game.step(now, dt);
    }
  },
  pause() {
    game.loop.sleep();
  },
  resume() {
    game.loop.wake();
  },
};
