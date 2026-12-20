import Phaser from 'phaser';
import { AcornSpinner } from '../acornSpinner';
import { gameAudio } from '../audio';
import {
  CARD_FRAME_BACK,
  CARD_FRAME_JOKER,
  CARD_RECT,
  CARD_SHEET_KEY,
  CARD_TEX_SIZE,
} from '../cardTextures';
import { ANIMAL_LIST, ANIMALS, FONT_FAMILY, PALETTE } from '../config';
import {
  countActivePlayers,
  createDeck,
  dealDeckToFour,
  extractPairs,
  findPairIndex,
  getNextActiveSeat,
  shuffleArray,
} from '../deck';
import { getCachedStats, recordMatchResult } from '../storage';
import type { AnimalId, CardData, ExpressionIndex, PlayerState, SeatIndex } from '../types';

type TurnPhase =
  | 'dealing'
  | 'initial_pairs'
  | 'acorn_spin'
  | 'waiting_human_draw'
  | 'cpu_thinking'
  | 'animating'
  | 'gameover';

interface SeatVisuals {
  badgeContainer: Phaser.GameObjects.Container;
  badgeBg: Phaser.GameObjects.Graphics;
  portrait: Phaser.GameObjects.Sprite;
  sweatDrop: Phaser.GameObjects.Image;
  nameText: Phaser.GameObjects.Text;
  countText: Phaser.GameObjects.Text;
  statusTag: Phaser.GameObjects.Text;
  turnGlow: Phaser.GameObjects.Graphics;
}

interface TableLayout {
  w: number;
  h: number;
  compact: boolean;
  cardScaleHuman: number;
  cardScaleCpu: number;
  centerX: number;
  centerY: number;
  seats: Record<
    SeatIndex,
    {
      badgeX: number;
      badgeY: number;
      badgeW: number;
      badgeH: number;
      handX: number;
      handY: number;
      vertical: boolean;
      maxSpan: number;
    }
  >;
}

export class GameScene extends Phaser.Scene {
  private selectedAnimal: AnimalId = 'rabbit';
  private players: PlayerState[] = [];
  private currentTurn: SeatIndex = 0;
  private drawTargetSeat: SeatIndex | null = null;
  private phase: TurnPhase = 'dealing';
  private turnCount = 0;
  private nextFinishRank = 1;
  private totalPairsDiscarded = 0;
  private score = 0;

  private hoveredCardIndex = -1;
  private kbdSelectedIndex = 0;
  private lastGamepadDir = 0;
  private lastGamepadConfirm = false;

  private layout!: TableLayout;

  // Display objects
  private bgImage!: Phaser.GameObjects.Image;
  private seatVisuals: SeatVisuals[] = [];
  private handSprites: Phaser.GameObjects.Image[][] = [[], [], [], []];
  private discardSprites: Phaser.GameObjects.Image[] = [];
  private discardLabel!: Phaser.GameObjects.Text;

  // HUD
  private bannerContainer!: Phaser.GameObjects.Container;
  private bannerBg!: Phaser.GameObjects.Graphics;
  private bannerText!: Phaser.GameObjects.Text;
  private targetArrow!: Phaser.GameObjects.Text;

  private shuffleBtn!: Phaser.GameObjects.Container;
  private shuffleBg!: Phaser.GameObjects.Graphics;
  private shuffleText!: Phaser.GameObjects.Text;

  private muteBtn!: Phaser.GameObjects.Container;
  private muteBg!: Phaser.GameObjects.Graphics;
  private muteText!: Phaser.GameObjects.Text;

  // Toast / floating feedback
  private toastText!: Phaser.GameObjects.Text;

  // Joker dramatic overlay
  private jokerDimOverlay!: Phaser.GameObjects.Rectangle;
  private jokerSpotlight!: Phaser.GameObjects.Graphics;
  private jokerBanner!: Phaser.GameObjects.Text;

  // Result overlay
  private resultContainer: Phaser.GameObjects.Container | null = null;

  // 3D Acorn first-turn spinner
  private acornSpinner: AcornSpinner | null = null;
  private acornWinnerSeat: SeatIndex | null = null;

  // Sweat animation timer
  private sweatTimer = 0;
  private isShuttingDown = false;

  constructor() {
    super('GameScene');
  }

  init(data?: { selectedAnimal?: AnimalId }): void {
    this.selectedAnimal = data?.selectedAnimal ?? 'rabbit';
    this.players = [];
    this.currentTurn = 0;
    this.drawTargetSeat = null;
    this.phase = 'dealing';
    this.turnCount = 0;
    this.nextFinishRank = 1;
    this.totalPairsDiscarded = 0;
    this.score = 0;
    this.hoveredCardIndex = -1;
    this.kbdSelectedIndex = 0;
    this.seatVisuals = [];
    this.handSprites = [[], [], [], []];
    this.discardSprites = [];
    this.resultContainer = null;
    this.acornSpinner = null;
    this.acornWinnerSeat = null;
    this.sweatTimer = 0;
    this.isShuttingDown = false;
  }

  create(): void {
    this.cameras.main.setBackgroundColor(PALETTE.woodBg);
    gameAudio.unlockAndStartBgm();

    // 1. Background table
    this.bgImage = this.add.image(0, 0, 'bg_forest_table').setOrigin(0.5).setDepth(0);

    // 2. Setup 4 players (Seat 0 = Human, Seats 1..3 = remaining 3 animals clockwise)
    const others = ANIMAL_LIST.filter((id) => id !== this.selectedAnimal);
    const seatAnimals: AnimalId[] = [this.selectedAnimal, others[0], others[1], others[2]];
    this.players = seatAnimals.map((animalId, i) => ({
      seat: i as SeatIndex,
      animalId,
      name: ANIMALS[animalId].name,
      isHuman: i === 0,
      hand: [],
      finishedRank: null,
      expression: 0,
      pairsDiscarded: 0,
    }));

    // 3. Center discard pile label
    this.discardLabel = this.add
      .text(0, 0, '', {
        fontFamily: FONT_FAMILY,
        fontSize: '13px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
        backgroundColor: 'rgba(255, 248, 236, 0.85)',
        padding: { x: 10, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(25)
      .setVisible(false);

    // 4. Create 4 seat portrait badges
    for (let i = 0; i < 4; i++) {
      const p = this.players[i];
      const meta = ANIMALS[p.animalId];
      const badgeContainer = this.add.container(0, 0).setDepth(40);
      const turnGlow = this.add.graphics();
      const badgeBg = this.add.graphics();
      const portrait = this.add.sprite(0, 0, meta.spriteKey, 0).setOrigin(0.5, 1);
      const sweatDrop = this.add.image(0, 0, 'ui_sweat_drop').setVisible(false);
      const nameText = this.add
        .text(0, 0, p.isHuman ? `${p.name} (あなた)` : p.name, {
          fontFamily: FONT_FAMILY,
          fontSize: '14px',
          fontStyle: 'bold',
          color: PALETTE.brownInkHex,
        })
        .setOrigin(0.5);
      const countText = this.add
        .text(0, 0, '0まい', {
          fontFamily: FONT_FAMILY,
          fontSize: '12px',
          fontStyle: 'bold',
          color: PALETTE.softBrownHex,
        })
        .setOrigin(0.5);
      const statusTag = this.add
        .text(0, 0, '', {
          fontFamily: FONT_FAMILY,
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#ffffff',
          backgroundColor: '#e8b55d',
          padding: { x: 8, y: 2 },
        })
        .setOrigin(0.5)
        .setVisible(false);

      badgeContainer.add([turnGlow, badgeBg, portrait, sweatDrop, nameText, countText, statusTag]);
      this.seatVisuals.push({
        badgeContainer,
        badgeBg,
        portrait,
        sweatDrop,
        nameText,
        countText,
        statusTag,
        turnGlow,
      });
    }

    // 5. Top turn banner
    this.bannerContainer = this.add.container(0, 0).setDepth(80);
    this.bannerBg = this.add.graphics();
    this.bannerText = this.add
      .text(0, 0, 'カードをくばっています...', {
        fontFamily: FONT_FAMILY,
        fontSize: '18px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
      })
      .setOrigin(0.5);
    this.bannerContainer.add([this.bannerBg, this.bannerText]);

    // 6. Bouncing target arrow
    this.targetArrow = this.add
      .text(0, 0, '▼ ここを引く！', {
        fontFamily: FONT_FAMILY,
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#ffffff',
        backgroundColor: PALETTE.coralHex,
        padding: { x: 10, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(90)
      .setVisible(false);

    this.tweens.add({
      targets: this.targetArrow,
      scaleX: 1.06,
      scaleY: 1.06,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // 7. Bottom-right Shuffle button
    this.shuffleBtn = this.add.container(0, 0).setDepth(85);
    this.shuffleBg = this.add.graphics();
    this.shuffleText = this.add
      .text(0, 0, '🔀 シャッフル', {
        fontFamily: FONT_FAMILY,
        fontSize: '15px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
      })
      .setOrigin(0.5);
    const shuffleZone = this.add.zone(0, 0, 126, 46).setInteractive({ useHandCursor: true });
    this.shuffleBtn.add([this.shuffleBg, this.shuffleText, shuffleZone]);
    shuffleZone.on('pointerdown', () => this.shuffleHumanHand());
    shuffleZone.on('pointerover', () => {
      this.tweens.add({ targets: this.shuffleBtn, scale: 1.05, duration: 80 });
    });
    shuffleZone.on('pointerout', () => {
      this.tweens.add({ targets: this.shuffleBtn, scale: 1.0, duration: 80 });
    });

    // 8. Top-right Mute button
    this.muteBtn = this.add.container(0, 0).setDepth(85);
    this.muteBg = this.add.graphics();
    this.muteText = this.add
      .text(0, 0, gameAudio.isMuted() ? '🔇 オフ' : '🔊 おと', {
        fontFamily: FONT_FAMILY,
        fontSize: '14px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
      })
      .setOrigin(0.5);
    const muteZone = this.add.zone(0, 0, 92, 44).setInteractive({ useHandCursor: true });
    this.muteBtn.add([this.muteBg, this.muteText, muteZone]);
    muteZone.on('pointerdown', () => {
      const muted = gameAudio.toggleMute();
      this.muteText.setText(muted ? '🔇 オフ' : '🔊 おと');
      if (!muted) gameAudio.playSfx('click');
      this.syncWindowGame();
    });

    // 9. Center toast text (Pair match / Agari!)
    this.toastText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_FAMILY,
        fontSize: '30px',
        fontStyle: 'bold',
        color: '#fff8ec',
        stroke: PALETTE.brownInkHex,
        strokeThickness: 7,
      })
      .setOrigin(0.5)
      .setDepth(260)
      .setAlpha(0);

    // 10. Dramatic Joker draw overlay (dim + spotlight + shock text)
    this.jokerDimOverlay = this.add
      .rectangle(0, 0, 100, 100, 0x1a0e24, 0.7)
      .setOrigin(0.5)
      .setDepth(400)
      .setAlpha(0);
    this.jokerSpotlight = this.add.graphics().setDepth(401).setAlpha(0);
    this.jokerBanner = this.add
      .text(0, 0, '', {
        fontFamily: FONT_FAMILY,
        fontSize: '34px',
        fontStyle: 'bold',
        color: '#ffe57f',
        stroke: '#3a1c54',
        strokeThickness: 8,
      })
      .setOrigin(0.5)
      .setDepth(420)
      .setAlpha(0);

    // Keyboard shortcuts
    this.input.keyboard?.on('keydown-LEFT', () => this.moveKeyboardCardCursor(-1));
    this.input.keyboard?.on('keydown-A', () => this.moveKeyboardCardCursor(-1));
    this.input.keyboard?.on('keydown-RIGHT', () => this.moveKeyboardCardCursor(1));
    this.input.keyboard?.on('keydown-D', () => this.moveKeyboardCardCursor(1));
    this.input.keyboard?.on('keydown-UP', () => this.moveKeyboardCardCursor(-1));
    this.input.keyboard?.on('keydown-DOWN', () => this.moveKeyboardCardCursor(1));
    this.input.keyboard?.on('keydown-ENTER', () => this.confirmKeyboardDraw());
    this.input.keyboard?.on('keydown-SPACE', () => this.confirmKeyboardDraw());
    this.input.keyboard?.on('keydown-S', () => this.shuffleHumanHand());

    // 11. 3D Acorn first-turn spinner
    this.acornSpinner = new AcornSpinner(this);

    // Initial layout & resize listener
    this.layoutScene(this.scale.width, this.scale.height);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      if (this.isShuttingDown) return;
      this.layoutScene(gameSize.width, gameSize.height);
      this.rebuildAllHandSprites();
      if (this.phase === 'gameover') {
        this.showResultOverlay();
      }
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.isShuttingDown = true;
      this.scale.off('resize', onResize);
      this.acornSpinner?.destroy();
      this.acornSpinner = null;
    });

    this.syncWindowGame();
    this.startMatchSequence();
  }

  update(_time: number, delta: number): void {
    if (this.isShuttingDown) return;

    if (this.acornSpinner?.isActive()) {
      this.acornSpinner.update(delta);
    }

    // Micro-expressions & periodic nervous sweat drop animation
    this.sweatTimer += delta;
    const pulse = Math.sin(this.sweatTimer * 0.006);
    const dropOffset = ((this.sweatTimer % 1200) / 1200) * 10;

    for (let i = 0; i < 4; i++) {
      const p = this.players[i];
      const vis = this.seatVisuals[i];
      if (!p || !vis) continue;

      const hasJoker = p.hand.some((c) => c.isJoker);
      const isTargeted =
        this.phase === 'waiting_human_draw' && this.drawTargetSeat === (i as SeatIndex);
      const hoveringJoker =
        isTargeted &&
        this.hoveredCardIndex >= 0 &&
        this.hoveredCardIndex < p.hand.length &&
        p.hand[this.hoveredCardIndex]?.isJoker;

      const showSweat = p.finishedRank === null && (hasJoker || isTargeted);
      vis.sweatDrop.setVisible(showSweat);
      if (showSweat) {
        const baseY = -this.layout.seats[i as SeatIndex].badgeH * 0.24;
        const baseX = this.layout.seats[i as SeatIndex].badgeW * 0.25;
        vis.sweatDrop.setPosition(baseX, baseY + dropOffset);
        const s = hoveringJoker ? 0.36 + Math.abs(pulse) * 0.1 : 0.26 + Math.abs(pulse) * 0.04;
        vis.sweatDrop.setScale(s);
        vis.sweatDrop.setAlpha(1 - (dropOffset / 10) * 0.35);

        // Subtle nervous tremble when hovering their Joker!
        if (hoveringJoker) {
          vis.portrait.x = Math.sin(this.sweatTimer * 0.045) * 3.5;
        } else {
          vis.portrait.x = 0;
        }
      } else {
        vis.portrait.x = 0;
      }
    }

    // Hardware gamepad support during human turn
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad && this.phase === 'waiting_human_draw') {
      const axisX = pad.axes[0] ?? 0;
      const dpadLeft = pad.buttons[14]?.pressed;
      const dpadRight = pad.buttons[15]?.pressed;
      const dir = axisX < -0.5 || dpadLeft ? -1 : axisX > 0.5 || dpadRight ? 1 : 0;
      if (dir !== 0 && dir !== this.lastGamepadDir) {
        this.moveKeyboardCardCursor(dir);
      }
      this.lastGamepadDir = dir;

      const confirm = Boolean(pad.buttons[0]?.pressed);
      if (confirm && !this.lastGamepadConfirm) {
        this.confirmKeyboardDraw();
      }
      this.lastGamepadConfirm = confirm;
    }
  }

  private computeLayout(w: number, h: number): TableLayout {
    const compact = h < 480 || w < 680;
    const minDim = Math.min(w, h);

    const cardScaleHuman = Phaser.Math.Clamp((minDim / 720) * 0.56, 0.33, 0.6);
    const cardScaleCpu = Phaser.Math.Clamp((minDim / 720) * 0.39, 0.24, 0.43);

    const badgeW = compact ? 104 : 132;
    const badgeH = compact ? 92 : 122;

    const topBannerBottom = compact ? 52 : 66;
    const centerX = w * 0.5;
    const centerY = h * 0.5;

    return {
      w,
      h,
      compact,
      cardScaleHuman,
      cardScaleCpu,
      centerX,
      centerY,
      seats: {
        // Bottom: Human
        0: {
          badgeX: Math.max(badgeW / 2 + 12, w * 0.11),
          badgeY: h - badgeH / 2 - 12,
          badgeW,
          badgeH,
          handX: w * 0.5,
          handY: h - (CARD_TEX_SIZE * cardScaleHuman) * 0.54 - 10,
          vertical: false,
          maxSpan: Math.min(w * 0.54, 540),
        },
        // Left: CPU 1
        1: {
          badgeX: Math.max(badgeW / 2 + 12, w * 0.085),
          badgeY: h * 0.44,
          badgeW,
          badgeH,
          handX: Math.max(badgeW + 58, w * 0.22),
          handY: h * 0.47,
          vertical: true,
          maxSpan: Math.min(h * 0.36, 230),
        },
        // Top: CPU 2
        2: {
          badgeX: w * 0.33,
          badgeY: topBannerBottom + badgeH / 2 + 4,
          badgeW,
          badgeH,
          handX: w * 0.56,
          handY: topBannerBottom + badgeH * 0.52 + 4,
          vertical: false,
          maxSpan: Math.min(w * 0.32, 270),
        },
        // Right: CPU 3
        3: {
          badgeX: Math.min(w - badgeW / 2 - 12, w * 0.915),
          badgeY: h * 0.44,
          badgeW,
          badgeH,
          handX: Math.min(w - badgeW - 58, w * 0.78),
          handY: h * 0.47,
          vertical: true,
          maxSpan: Math.min(h * 0.36, 230),
        },
      },
    };
  }

  private layoutScene(w: number, h: number): void {
    this.layout = this.computeLayout(w, h);
    const { compact } = this.layout;

    // Cover background
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);

    // Top banner (keep clear of top-right mute button)
    const bannerW = Math.min(w - 220, compact ? 360 : 470);
    const bannerH = compact ? 36 : 44;
    this.bannerContainer.setPosition(w / 2, compact ? 24 : 32);
    this.bannerText.setFontSize(compact ? 14 : 18);
    this.bannerBg.clear();
    this.bannerBg.fillStyle(0x4e3629, 0.16);
    this.bannerBg.fillRoundedRect(-bannerW / 2 + 2, -bannerH / 2 + 4, bannerW, bannerH, 18);
    this.bannerBg.fillStyle(PALETTE.cream, 0.95);
    this.bannerBg.fillRoundedRect(-bannerW / 2, -bannerH / 2, bannerW, bannerH, 18);
    this.bannerBg.lineStyle(2.5, PALETTE.brownInk, 1);
    this.bannerBg.strokeRoundedRect(-bannerW / 2, -bannerH / 2, bannerW, bannerH, 18);

    // Mute button top-right
    this.muteBtn.setPosition(w - 58, compact ? 24 : 32);
    this.muteBg.clear();
    this.muteBg.fillStyle(PALETTE.cream, 0.94);
    this.muteBg.fillRoundedRect(-46, -20, 92, 40, 14);
    this.muteBg.lineStyle(2.5, PALETTE.brownInk, 1);
    this.muteBg.strokeRoundedRect(-46, -20, 92, 40, 14);

    // Shuffle button bottom-right
    this.shuffleBtn.setPosition(Math.min(w - 74, w * 0.89), h - 38);
    this.shuffleText.setFontSize(compact ? 13 : 15);
    this.shuffleBg.clear();
    this.shuffleBg.fillStyle(0x4e3629, 0.2);
    this.shuffleBg.fillRoundedRect(-63, -20, 126, 46, 18);
    this.shuffleBg.fillStyle(PALETTE.parchment, 0.96);
    this.shuffleBg.fillRoundedRect(-63, -23, 126, 46, 18);
    this.shuffleBg.lineStyle(2.5, PALETTE.brownInk, 1);
    this.shuffleBg.strokeRoundedRect(-63, -23, 126, 46, 18);

    // Discard pile label
    this.discardLabel.setPosition(
      this.layout.centerX,
      this.layout.centerY + CARD_TEX_SIZE * this.layout.cardScaleCpu * 0.62,
    );

    // Toast & Joker dramatic overlay
    this.toastText.setPosition(w / 2, h * 0.44).setFontSize(compact ? 24 : 32);
    this.jokerDimOverlay.setPosition(w / 2, h / 2).setSize(w + 20, h + 20);
    this.jokerSpotlight.clear();
    this.jokerSpotlight.fillStyle(0xffeeb0, 0.24);
    this.jokerSpotlight.fillCircle(w / 2, h * 0.48, Math.min(w, h) * 0.26);
    this.jokerSpotlight.fillStyle(0xfff8dc, 0.18);
    this.jokerSpotlight.fillCircle(w / 2, h * 0.48, Math.min(w, h) * 0.17);
    this.jokerBanner.setPosition(w / 2, h * 0.26).setFontSize(compact ? 24 : 36);

    // Layout 4 seat portrait badges
    for (let i = 0; i < 4; i++) {
      const seat = i as SeatIndex;
      const cfg = this.layout.seats[seat];
      const vis = this.seatVisuals[seat];
      const p = this.players[seat];
      const meta = ANIMALS[p.animalId];

      vis.badgeContainer.setPosition(cfg.badgeX, cfg.badgeY);
      const portraitH = cfg.badgeH * 0.56;
      const pScale = portraitH / meta.opaqueHeightPx;
      vis.portrait.setPosition(0, cfg.badgeH * 0.14).setScale(pScale);

      vis.nameText.setPosition(0, cfg.badgeH * 0.25).setFontSize(compact ? 11 : 13);
      vis.countText.setPosition(0, cfg.badgeH * 0.41).setFontSize(compact ? 11 : 12);
      vis.statusTag.setPosition(0, -cfg.badgeH / 2 + 2).setFontSize(compact ? 11 : 13);

      this.redrawSeatBadge(seat);
    }

    // Re-position discard sprites around center
    this.discardSprites.forEach((sp, idx) => {
      const jitterX = ((idx % 5) - 2) * 4;
      const jitterY = (((idx * 3) % 5) - 2) * 3;
      sp.setPosition(this.layout.centerX + jitterX, this.layout.centerY + jitterY).setScale(
        this.layout.cardScaleCpu,
      );
    });

    // Position 3D acorn spinner at table center
    this.acornSpinner?.setLayout(this.layout.centerX, this.layout.centerY, Math.min(w, h));
  }

  private redrawSeatBadge(seat: SeatIndex): void {
    const cfg = this.layout.seats[seat];
    const vis = this.seatVisuals[seat];
    const p = this.players[seat];
    const meta = ANIMALS[p.animalId];
    const isAcornWinner = this.phase === 'acorn_spin' && this.acornWinnerSeat === seat;
    const isTurn =
      (this.currentTurn === seat &&
        this.phase !== 'gameover' &&
        this.phase !== 'dealing' &&
        this.phase !== 'initial_pairs' &&
        this.phase !== 'acorn_spin') ||
      isAcornWinner;
    const isTarget = this.phase === 'waiting_human_draw' && this.drawTargetSeat === seat;

    vis.turnGlow.clear();
    if (isTurn || isTarget) {
      vis.turnGlow.fillStyle(
        isAcornWinner ? PALETTE.coral : isTarget ? PALETTE.coral : PALETTE.honey,
        isAcornWinner ? 0.52 : 0.38,
      );
      vis.turnGlow.fillRoundedRect(
        -cfg.badgeW / 2 - 6,
        -cfg.badgeH / 2 - 6,
        cfg.badgeW + 12,
        cfg.badgeH + 12,
        20,
      );
    }

    vis.badgeBg.clear();
    vis.badgeBg.fillStyle(0x4e3629, 0.16);
    vis.badgeBg.fillRoundedRect(-cfg.badgeW / 2 + 2, -cfg.badgeH / 2 + 4, cfg.badgeW, cfg.badgeH, 16);
    vis.badgeBg.fillStyle(p.finishedRank !== null ? 0xf3f8ef : PALETTE.cream, 0.95);
    vis.badgeBg.fillRoundedRect(-cfg.badgeW / 2, -cfg.badgeH / 2, cfg.badgeW, cfg.badgeH, 16);
    vis.badgeBg.lineStyle(
      isTurn || isTarget ? 3.5 : 2.5,
      isTarget ? PALETTE.coral : isTurn ? meta.accentColor : PALETTE.brownInk,
      1,
    );
    vis.badgeBg.strokeRoundedRect(-cfg.badgeW / 2, -cfg.badgeH / 2, cfg.badgeW, cfg.badgeH, 16);

    vis.countText.setText(p.finishedRank !== null ? 'あがり！' : `${p.hand.length}まい`);

    if (p.finishedRank !== null) {
      const isLoser = p.finishedRank === 4;
      vis.statusTag
        .setText(isLoser ? 'ババ…' : `${p.finishedRank}位 あがり！`)
        .setStyle({
          backgroundColor: isLoser ? PALETTE.lavenderHex : PALETTE.honeyHex,
        })
        .setVisible(true);
    } else {
      vis.statusTag.setVisible(false);
    }
  }

  private updateSeatExpression(seat: SeatIndex, override?: ExpressionIndex): void {
    const p = this.players[seat];
    const vis = this.seatVisuals[seat];
    if (!p || !vis) return;

    let expr: ExpressionIndex = 0;
    if (override !== undefined) {
      expr = override;
    } else if (p.finishedRank !== null) {
      expr = p.finishedRank === 4 ? 2 : 3;
    } else if (
      p.hand.some((c) => c.isJoker) ||
      (this.phase === 'waiting_human_draw' && this.drawTargetSeat === seat)
    ) {
      expr = 1;
    }

    p.expression = expr;
    vis.portrait.setFrame(expr);
  }

  private refreshAllBadges(): void {
    for (let i = 0; i < 4; i++) {
      this.redrawSeatBadge(i as SeatIndex);
      this.updateSeatExpression(i as SeatIndex);
    }
  }

  private setBanner(text: string): void {
    this.bannerText.setText(text);
  }

  private showToast(text: string, color = '#fff8ec'): void {
    this.tweens.killTweensOf(this.toastText);
    this.toastText.setText(text).setColor(color).setAlpha(1).setScale(0.75);
    this.tweens.add({
      targets: this.toastText,
      scale: 1.05,
      duration: 180,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: this.toastText,
          alpha: 0,
          y: this.layout.h * 0.4,
          delay: 650,
          duration: 320,
          onComplete: () => {
            this.toastText.setY(this.layout.h * 0.44);
          },
        });
      },
    });
  }

  private spawnSparkles(x: number, y: number, count = 10): void {
    for (let i = 0; i < count; i++) {
      const sp = this.add.image(x, y, 'ui_sparkle').setDepth(250).setScale(0.25);
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 35 + Math.random() * 55;
      this.tweens.add({
        targets: sp,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        scale: 0.55,
        angle: 180,
        alpha: 0,
        duration: 460 + Math.random() * 200,
        ease: 'Cubic.easeOut',
        onComplete: () => sp.destroy(),
      });
    }
  }

  private startMatchSequence(): void {
    this.phase = 'dealing';
    this.setBanner('カードをくばっています...');
    gameAudio.playSfx('shuffle');

    const deck = createDeck();
    const dealt = dealDeckToFour(deck);
    for (let i = 0; i < 4; i++) {
      this.players[i].hand = dealt[i];
    }

    this.rebuildAllHandSprites();
    this.refreshAllBadges();
    this.syncWindowGame();

    // Pause briefly so player sees dealt hands, then auto-discard initial pairs
    this.time.delayedCall(650, () => {
      if (this.isShuttingDown) return;
      this.discardInitialPairs();
    });
  }

  private discardInitialPairs(): void {
    this.phase = 'initial_pairs';
    this.setBanner('さいしょのペアをすてるよ！');

    let initialPairsCount = 0;
    for (let i = 0; i < 4; i++) {
      const p = this.players[i];
      const { pairs, remaining } = extractPairs(p.hand);
      if (pairs.length > 0) {
        initialPairsCount += pairs.length;
        p.hand = remaining;
        p.pairsDiscarded += pairs.length;
        if (p.isHuman) {
          this.score += pairs.length * 100;
        }
        this.totalPairsDiscarded += pairs.length;
        // Show top card of each pair on the center pile
        for (const [a] of pairs) {
          this.addToDiscardPile(a);
        }
      }
    }

    if (initialPairsCount > 0) {
      gameAudio.playSfx('pair');
      this.spawnSparkles(this.layout.centerX, this.layout.centerY, 14);
      this.showToast(`ペアをすてたよ！（${initialPairsCount}組）`);
    }

    // Check if anyone finished on initial deal (rare but possible!)
    for (let i = 0; i < 4; i++) {
      this.checkPlayerFinished(i as SeatIndex);
    }

    this.rebuildAllHandSprites();
    this.refreshAllBadges();
    this.syncWindowGame();

    this.time.delayedCall(900, () => {
      if (this.isShuttingDown) return;
      if (this.checkGameOver()) return;
      this.startAcornFirstTurnDecider();
    });
  }

  private startAcornFirstTurnDecider(): void {
    if (this.isShuttingDown) return;

    const activeSeats = this.players
      .filter((p) => p.finishedRank === null && p.hand.length > 0)
      .map((p) => p.seat);
    if (activeSeats.length === 0) {
      this.checkGameOver();
      return;
    }

    const winnerSeat = activeSeats[Math.floor(Math.random() * activeSeats.length)];
    this.phase = 'acorn_spin';
    this.acornWinnerSeat = null;
    this.setBanner('ドングリで さいしょの番をきめるよ！');
    this.refreshAllBadges();
    this.syncWindowGame();

    this.acornSpinner?.setLayout(
      this.layout.centerX,
      this.layout.centerY,
      Math.min(this.layout.w, this.layout.h),
    );
    this.acornSpinner?.start(winnerSeat, {
      onLanded: (seat) => {
        if (this.isShuttingDown) return;
        this.acornWinnerSeat = seat;
        this.currentTurn = seat;

        const winner = this.players[seat];
        const startMsg = winner.isHuman ? 'あなたからスタート！' : `${winner.name}からスタート！`;
        this.setBanner(`★ ${startMsg}`);
        this.toastText.setY(Math.max(this.layout.compact ? 82 : 112, this.layout.centerY - (this.layout.compact ? 88 : 122)));
        this.showToast(startMsg, '#ffe88a');

        this.updateSeatExpression(seat, 3);
        this.redrawSeatBadge(seat);

        const seatCfg = this.layout.seats[seat];
        this.spawnSparkles(seatCfg.badgeX, seatCfg.badgeY, 14);

        const vis = this.seatVisuals[seat];
        if (vis) {
          this.tweens.killTweensOf(vis.badgeContainer);
          this.tweens.add({
            targets: vis.badgeContainer,
            scale: 1.12,
            duration: 180,
            yoyo: true,
            repeat: 1,
            ease: 'Back.easeOut',
          });
        }

        this.syncWindowGame();
      },
      onComplete: (seat) => {
        if (this.isShuttingDown) return;
        this.acornWinnerSeat = null;
        this.beginTurn(seat);
      },
    });
  }

  private addToDiscardPile(card: CardData): void {
    const idx = this.discardSprites.length;
    const jitterX = ((idx % 5) - 2) * 4;
    const jitterY = (((idx * 3) % 5) - 2) * 3;
    const sp = this.add
      .image(this.layout.centerX + jitterX, this.layout.centerY + jitterY, CARD_SHEET_KEY, card.textureKey)
      .setScale(this.layout.cardScaleCpu)
      .setAngle(Phaser.Math.Between(-16, 16))
      .setDepth(10 + Math.min(idx, 14));
    this.discardSprites.push(sp);
    // Keep at most 8 visible sprites in the stack to keep draw calls lean
    if (this.discardSprites.length > 8) {
      const oldest = this.discardSprites.shift();
      oldest?.destroy();
    }
    this.discardLabel.setText(`ペア成立: ${this.totalPairsDiscarded}組`).setVisible(true);
  }

  private rebuildAllHandSprites(): void {
    for (let i = 0; i < 4; i++) {
      this.rebuildHandForSeat(i as SeatIndex);
    }
  }

  private getCardSlotTransform(
    seat: SeatIndex,
    index: number,
    total: number,
  ): { x: number; y: number; angle: number; scale: number } {
    const cfg = this.layout.seats[seat];
    const scale = seat === 0 ? this.layout.cardScaleHuman : this.layout.cardScaleCpu;
    const mid = (total - 1) / 2;
    const offset = index - mid;
    const idealStep = seat === 0 ? 58 * (scale / 0.52) : 28 * (scale / 0.36);
    const step = total > 1 ? Math.min(idealStep, cfg.maxSpan / (total - 1)) : 0;
    const norm = mid > 0 ? offset / mid : 0; // -1 .. +1
    const normSq = norm * norm;

    if (cfg.vertical) {
      const dir = seat === 1 ? 1 : -1;
      const maxArch = Math.min(12, total * 1.5);
      const arch = normSq * -maxArch * dir;
      const maxHalfAngle = Math.min(10, total * 1.8);
      return {
        x: cfg.handX + arch,
        y: cfg.handY + offset * step,
        angle: (seat === 1 ? 90 : -90) + norm * maxHalfAngle * dir,
        scale,
      };
    } else {
      const maxArchY = seat === 0 ? Math.min(16, total * 2.0) : Math.min(9, total * 1.4);
      const archY = normSq * (seat === 0 ? maxArchY : -maxArchY);
      const maxHalfAngle = seat === 0 ? Math.min(12, total * 2.2) : Math.min(10, total * 1.8);
      return {
        x: cfg.handX + offset * step,
        y: cfg.handY + archY,
        angle: norm * (seat === 0 ? maxHalfAngle : -maxHalfAngle),
        scale,
      };
    }
  }

  private rebuildHandForSeat(seat: SeatIndex): void {
    // Destroy old card sprites for this seat
    for (const sp of this.handSprites[seat]) {
      sp.destroy();
    }
    this.handSprites[seat] = [];

    const p = this.players[seat];
    if (!p || p.hand.length === 0) return;

    const isDrawTarget =
      this.phase === 'waiting_human_draw' && this.drawTargetSeat === seat;

    p.hand.forEach((card, idx) => {
      const slot = this.getCardSlotTransform(seat, idx, p.hand.length);
      const frameName = seat === 0 ? card.textureKey : CARD_FRAME_BACK;
      const sp = this.add
        .image(slot.x, slot.y, CARD_SHEET_KEY, frameName)
        .setScale(slot.scale)
        .setAngle(slot.angle)
        .setDepth(50 + idx);

      if (isDrawTarget) {
        // Make target CPU's cards comfortably clickable/tappable
        sp.setInteractive(
          new Phaser.Geom.Rectangle(CARD_RECT.x - 10, CARD_RECT.y - 6, CARD_RECT.w + 20, CARD_RECT.h + 12),
          Phaser.Geom.Rectangle.Contains,
        );
        if (sp.input) {
          sp.input.cursor = 'pointer';
        }

        sp.on('pointerover', () => {
          if (this.phase !== 'waiting_human_draw') return;
          this.setHoveredTargetCard(idx);
        });
        sp.on('pointerout', () => {
          if (this.phase !== 'waiting_human_draw') return;
          if (this.hoveredCardIndex === idx) {
            this.setHoveredTargetCard(-1);
          }
        });
        sp.on('pointerdown', () => {
          if (this.phase !== 'waiting_human_draw') return;
          this.executeDraw(0, seat, idx);
        });
      } else if (seat === 0) {
        // Gentle hover-peek on human's own hand so cards in a 13-14 card fan are easy to inspect
        sp.setInteractive(
          new Phaser.Geom.Rectangle(CARD_RECT.x, CARD_RECT.y, CARD_RECT.w, CARD_RECT.h),
          Phaser.Geom.Rectangle.Contains,
        );
        sp.on('pointerover', () => {
          this.tweens.killTweensOf(sp);
          sp.setDepth(72);
          this.tweens.add({
            targets: sp,
            y: slot.y - 18,
            scale: slot.scale * 1.08,
            duration: 90,
            ease: 'Quad.easeOut',
          });
        });
        sp.on('pointerout', () => {
          this.tweens.killTweensOf(sp);
          sp.setDepth(50 + idx);
          this.tweens.add({
            targets: sp,
            y: slot.y,
            scale: slot.scale,
            duration: 90,
            ease: 'Quad.easeOut',
          });
        });
      }

      this.handSprites[seat].push(sp);
    });

    // If keyboard/gamepad cursor is active on target hand, highlight it
    if (isDrawTarget && this.hoveredCardIndex >= 0 && this.hoveredCardIndex < p.hand.length) {
      this.applyHoverVisuals(seat, this.hoveredCardIndex);
    }
  }

  private setHoveredTargetCard(idx: number): void {
    if (this.drawTargetSeat === null) return;
    if (this.hoveredCardIndex !== idx && idx >= 0) {
      gameAudio.playSfx('tick', { volume: 0.45, rate: 1.05 });
    }
    this.hoveredCardIndex = idx;
    if (idx >= 0) this.kbdSelectedIndex = idx;
    this.applyHoverVisuals(this.drawTargetSeat, idx);
  }

  private applyHoverVisuals(seat: SeatIndex, activeIdx: number): void {
    const sprites = this.handSprites[seat];
    const total = sprites.length;
    const cfg = this.layout.seats[seat];

    sprites.forEach((sp, i) => {
      const slot = this.getCardSlotTransform(seat, i, total);
      const isHovered = i === activeIdx;
      const pull = isHovered ? 24 : 0;
      let tx = slot.x;
      let ty = slot.y;
      if (cfg.vertical) {
        tx += seat === 1 ? pull : -pull;
      } else {
        ty += seat === 2 ? pull : -pull;
      }

      this.tweens.killTweensOf(sp);
      this.tweens.add({
        targets: sp,
        x: tx,
        y: ty,
        scale: isHovered ? slot.scale * 1.18 : slot.scale,
        duration: 110,
        ease: 'Quad.easeOut',
      });
      sp.setDepth(isHovered ? 75 : 50 + i);
      if (isHovered) {
        sp.setTint(0xfff6d6);
      } else {
        sp.clearTint();
      }
    });
  }

  private moveKeyboardCardCursor(delta: number): void {
    if (this.phase !== 'waiting_human_draw' || this.drawTargetSeat === null) return;
    const targetHand = this.players[this.drawTargetSeat].hand;
    if (targetHand.length === 0) return;
    this.kbdSelectedIndex =
      (this.kbdSelectedIndex + delta + targetHand.length) % targetHand.length;
    this.setHoveredTargetCard(this.kbdSelectedIndex);
  }

  private confirmKeyboardDraw(): void {
    if (this.phase !== 'waiting_human_draw' || this.drawTargetSeat === null) return;
    const targetHand = this.players[this.drawTargetSeat].hand;
    if (targetHand.length === 0) return;
    const idx =
      this.hoveredCardIndex >= 0 && this.hoveredCardIndex < targetHand.length
        ? this.hoveredCardIndex
        : Math.min(this.kbdSelectedIndex, targetHand.length - 1);
    this.executeDraw(0, this.drawTargetSeat, idx);
  }

  private beginTurn(seat: SeatIndex): void {
    if (this.isShuttingDown) return;
    if (this.checkGameOver()) return;

    this.currentTurn = seat;
    this.turnCount++;
    const target = getNextActiveSeat(this.players, seat);
    if (target === null) {
      this.checkGameOver();
      return;
    }
    this.drawTargetSeat = target;
    this.hoveredCardIndex = -1;
    this.kbdSelectedIndex = 0;

    const drawer = this.players[seat];
    const victim = this.players[target];

    if (drawer.isHuman) {
      this.phase = 'waiting_human_draw';
      this.setBanner(`あなたの番！ ${victim.name}から 1まいえらんでね`);
      this.rebuildHandForSeat(target);
      this.positionTargetArrow(target);
      this.targetArrow.setVisible(true);
    } else {
      this.phase = 'cpu_thinking';
      this.targetArrow.setVisible(false);
      this.setBanner(`${drawer.name}の番…（${victim.name}から引くよ）`);
      this.time.delayedCall(680, () => {
        if (this.isShuttingDown || this.phase !== 'cpu_thinking') return;
        const pickIdx = Math.floor(Math.random() * victim.hand.length);
        this.executeDraw(seat, target, pickIdx);
      });
    }

    this.refreshAllBadges();
    this.syncWindowGame();
  }

  private positionTargetArrow(targetSeat: SeatIndex): void {
    const cfg = this.layout.seats[targetSeat];
    const topSafeY = this.layout.compact ? 58 : 76;
    const count = this.players[targetSeat]?.hand.length ?? 1;
    const idealStep = 28 * (this.layout.cardScaleCpu / 0.36);
    const actualSpan = count > 1 ? Math.min(idealStep * (count - 1), cfg.maxSpan) : 0;
    const halfCardH = (CARD_RECT.w * this.layout.cardScaleCpu) * 0.5;
    this.targetArrow.setFontSize(this.layout.compact ? 12 : 15);
    if (targetSeat === 1 || targetSeat === 3) {
      const arrowY = Math.max(topSafeY, cfg.handY - actualSpan * 0.5 - halfCardH - 16);
      const xNudge = this.layout.compact ? (targetSeat === 1 ? -22 : 22) : 0;
      this.targetArrow.setText('▼ ここを引く！').setPosition(cfg.handX + xNudge, arrowY);
    } else if (targetSeat === 2) {
      const arrowY = cfg.handY + (CARD_RECT.h * this.layout.cardScaleCpu) * 0.5 + 18;
      this.targetArrow.setText('▲ ここを引く！').setPosition(cfg.handX, arrowY);
    }
  }

  private executeDraw(drawerSeat: SeatIndex, victimSeat: SeatIndex, cardIndex: number): void {
    if (this.isShuttingDown) return;
    const drawer = this.players[drawerSeat];
    const victim = this.players[victimSeat];
    if (cardIndex < 0 || cardIndex >= victim.hand.length) return;

    this.phase = 'animating';
    this.hoveredCardIndex = -1;
    this.targetArrow.setVisible(false);

    // Get start position from victim's card sprite
    const victimSprite = this.handSprites[victimSeat][cardIndex];
    const startX = victimSprite ? victimSprite.x : this.layout.seats[victimSeat].handX;
    const startY = victimSprite ? victimSprite.y : this.layout.seats[victimSeat].handY;
    const startScale = victimSprite ? victimSprite.scale : this.layout.cardScaleCpu;

    // Remove card from victim's hand
    const [drawnCard] = victim.hand.splice(cardIndex, 1);
    gameAudio.playSfx('draw');

    // Refresh victim's remaining hand immediately
    this.rebuildHandForSeat(victimSeat);
    this.checkPlayerFinished(victimSeat);
    this.refreshAllBadges();

    // Create flying card sprite
    const showFaceImmediately = drawer.isHuman || drawnCard.isJoker;
    const flyingCard = this.add
      .image(startX, startY, CARD_SHEET_KEY, showFaceImmediately ? drawnCard.textureKey : CARD_FRAME_BACK)
      .setScale(startScale)
      .setDepth(410);

    // Fly to center spotlight first if Joker or human draw, otherwise fly toward drawer
    if (drawnCard.isJoker) {
      this.triggerJokerSequence(drawerSeat, drawnCard, flyingCard);
      return;
    }

    const pairIdx = findPairIndex(drawer.hand, drawnCard);
    const destCfg = this.layout.seats[drawerSeat];

    if (pairIdx >= 0) {
      // Pair match! Fly drawn card to center, show both cards, sparkle & discard
      const [matchedCard] = drawer.hand.splice(pairIdx, 1);
      drawer.pairsDiscarded += 1;
      if (drawer.isHuman) {
        this.score += 100;
      }
      this.totalPairsDiscarded += 1;

      const matchStartSprite = this.handSprites[drawerSeat][pairIdx];
      const mStartX = matchStartSprite ? matchStartSprite.x : destCfg.handX;
      const mStartY = matchStartSprite ? matchStartSprite.y : destCfg.handY;
      this.rebuildHandForSeat(drawerSeat);

      const flyingMatch = this.add
        .image(mStartX, mStartY, CARD_SHEET_KEY, matchedCard.textureKey)
        .setScale(drawer.isHuman ? this.layout.cardScaleHuman : this.layout.cardScaleCpu)
        .setDepth(210);

      flyingCard.setFrame(drawnCard.textureKey).setDepth(211);

      this.tweens.add({
        targets: flyingCard,
        x: this.layout.centerX - 32,
        y: this.layout.centerY,
        scale: this.layout.cardScaleHuman * 0.9,
        angle: -8,
        duration: 320,
        ease: 'Back.easeOut',
      });
      this.tweens.add({
        targets: flyingMatch,
        x: this.layout.centerX + 32,
        y: this.layout.centerY,
        scale: this.layout.cardScaleHuman * 0.9,
        angle: 8,
        duration: 320,
        ease: 'Back.easeOut',
        onComplete: () => {
          if (this.isShuttingDown) return;
          gameAudio.playSfx('pair');
          this.spawnSparkles(this.layout.centerX, this.layout.centerY, 14);
          this.showToast(`ペア成立！（${drawnCard.rankLabel}・${drawnCard.animalName}）`, '#fff5b8');

          this.time.delayedCall(420, () => {
            if (this.isShuttingDown) return;
            flyingCard.destroy();
            flyingMatch.destroy();
            this.addToDiscardPile(drawnCard);
            this.checkPlayerFinished(drawerSeat);
            this.finishTurn(drawerSeat);
          });
        },
      });
    } else {
      // No pair — slide into drawer's hand
      const midX = drawer.isHuman ? this.layout.centerX : (startX + destCfg.handX) / 2;
      const midY = drawer.isHuman ? this.layout.centerY : (startY + destCfg.handY) / 2;

      this.tweens.add({
        targets: flyingCard,
        x: midX,
        y: midY,
        scale: drawer.isHuman ? this.layout.cardScaleHuman * 1.1 : this.layout.cardScaleCpu * 1.15,
        duration: 240,
        ease: 'Quad.easeOut',
        onComplete: () => {
          if (this.isShuttingDown) return;
          this.tweens.add({
            targets: flyingCard,
            x: destCfg.handX,
            y: destCfg.handY,
            scale: drawer.isHuman ? this.layout.cardScaleHuman : this.layout.cardScaleCpu,
            delay: drawer.isHuman ? 260 : 80,
            duration: 260,
            ease: 'Quad.easeInOut',
            onComplete: () => {
              if (this.isShuttingDown) return;
              flyingCard.destroy();
              drawer.hand.push(drawnCard);
              if (!drawer.isHuman) {
                drawer.hand = shuffleArray(drawer.hand);
              }
              this.rebuildHandForSeat(drawerSeat);
              this.finishTurn(drawerSeat);
            },
          });
        },
      });
    }
  }

  private triggerJokerSequence(
    drawerSeat: SeatIndex,
    jokerCard: CardData,
    flyingCard: Phaser.GameObjects.Image,
  ): void {
    const drawer = this.players[drawerSeat];
    const destCfg = this.layout.seats[drawerSeat];

    // Dramatic screen dimming + spotlight + comical shock sound!
    gameAudio.playJokerShock();
    this.updateSeatExpression(drawerSeat, 2); // Shocked expression!
    this.cameras.main.shake(220, 0.008);

    this.tweens.add({
      targets: [this.jokerDimOverlay, this.jokerSpotlight],
      alpha: 1,
      duration: 200,
      ease: 'Quad.easeOut',
    });

    this.jokerBanner
      .setText(drawer.isHuman ? 'ぎゃー！ババを引いちゃった！！' : `${drawer.name}が ババを引いた！！`)
      .setScale(0.6)
      .setAlpha(1);
    this.tweens.add({
      targets: this.jokerBanner,
      scale: 1.0,
      duration: 220,
      ease: 'Back.easeOut',
    });

    // Fly Joker to center spotlight with comical wobble
    flyingCard.setFrame(CARD_FRAME_JOKER);
    this.tweens.add({
      targets: flyingCard,
      x: this.layout.centerX,
      y: this.layout.h * 0.5,
      scale: this.layout.cardScaleHuman * 1.25,
      angle: 0,
      duration: 260,
      ease: 'Back.easeOut',
      onComplete: () => {
        if (this.isShuttingDown) return;
        this.tweens.add({
          targets: flyingCard,
          angle: { from: -9, to: 9 },
          duration: 90,
          yoyo: true,
          repeat: 3,
        });
      },
    });

    // Hold dramatic beat, then fade spotlight & slide Joker into drawer's hand
    this.time.delayedCall(1180, () => {
      if (this.isShuttingDown) return;

      this.tweens.add({
        targets: [this.jokerDimOverlay, this.jokerSpotlight, this.jokerBanner],
        alpha: 0,
        duration: 260,
      });

      // If CPU drew it, flip back face-down as it enters their hand
      if (!drawer.isHuman) {
        flyingCard.setFrame(CARD_FRAME_BACK);
      }

      this.tweens.add({
        targets: flyingCard,
        x: destCfg.handX,
        y: destCfg.handY,
        scale: drawer.isHuman ? this.layout.cardScaleHuman : this.layout.cardScaleCpu,
        angle: 0,
        duration: 300,
        ease: 'Quad.easeInOut',
        onComplete: () => {
          if (this.isShuttingDown) return;
          flyingCard.destroy();
          drawer.hand.push(jokerCard);
          if (!drawer.isHuman) {
            drawer.hand = shuffleArray(drawer.hand);
          }
          this.rebuildHandForSeat(drawerSeat);
          this.finishTurn(drawerSeat);
        },
      });
    });
  }

  private checkPlayerFinished(seat: SeatIndex): boolean {
    const p = this.players[seat];
    if (!p || p.finishedRank !== null || p.hand.length > 0) return false;

    p.finishedRank = this.nextFinishRank;
    this.nextFinishRank++;
    if (p.isHuman) {
      const rankBonus = p.finishedRank === 1 ? 500 : p.finishedRank === 2 ? 300 : 150;
      this.score += rankBonus;
    }

    gameAudio.playSfx('agari');
    const cfg = this.layout.seats[seat];
    this.spawnSparkles(cfg.badgeX, cfg.badgeY, 16);
    this.showToast(`${p.name} あがり！（${p.finishedRank}位）`, '#ffe88a');
    this.updateSeatExpression(seat, 3);
    this.redrawSeatBadge(seat);
    return true;
  }

  private finishTurn(prevSeat: SeatIndex): void {
    this.refreshAllBadges();
    this.syncWindowGame();

    if (this.checkGameOver()) return;

    const nextSeat = getNextActiveSeat(this.players, prevSeat);
    if (nextSeat === null) {
      this.checkGameOver();
      return;
    }

    this.time.delayedCall(260, () => {
      if (this.isShuttingDown) return;
      this.beginTurn(nextSeat);
    });
  }

  private checkGameOver(): boolean {
    const active = countActivePlayers(this.players);
    if (active > 1) return false;

    this.phase = 'gameover';
    this.targetArrow.setVisible(false);

    // Assign 4th place (ババ) to the last remaining player
    const loser = this.players.find((p) => p.finishedRank === null);
    if (loser) {
      loser.finishedRank = 4;
      this.updateSeatExpression(loser.seat, 2);
      this.redrawSeatBadge(loser.seat);
    }

    const humanRank = this.players[0].finishedRank ?? 4;
    if (humanRank === 4) {
      gameAudio.playJokerShock();
    } else {
      gameAudio.playSfx('fanfare');
    }

    this.setBanner('ゲームしゅうりょう！');
    this.syncWindowGame();

    void recordMatchResult(humanRank).then(() => {
      if (!this.isShuttingDown && this.phase === 'gameover') {
        this.showResultOverlay();
      }
    });

    return true;
  }

  private shuffleHumanHand(): void {
    if (
      this.phase === 'dealing' ||
      this.phase === 'initial_pairs' ||
      this.phase === 'acorn_spin' ||
      this.phase === 'animating' ||
      this.phase === 'gameover'
    ) {
      return;
    }
    const human = this.players[0];
    if (!human || human.hand.length <= 1) return;

    gameAudio.playSfx('shuffle');
    human.hand = shuffleArray(human.hand);
    this.rebuildHandForSeat(0);

    // Little pop feedback on human's cards
    this.handSprites[0].forEach((sp, i) => {
      this.tweens.add({
        targets: sp,
        y: sp.y - 12,
        duration: 90,
        yoyo: true,
        delay: i * 25,
      });
    });
  }

  private showResultOverlay(): void {
    if (this.resultContainer) {
      this.resultContainer.destroy(true);
      this.resultContainer = null;
    }

    const { w, h, compact } = this.layout;
    const container = this.add.container(0, 0).setDepth(500);
    this.resultContainer = container;

    const backdrop = this.add
      .rectangle(w / 2, h / 2, w + 20, h + 20, 0x2b1d15, 0.58)
      .setInteractive();
    container.add(backdrop);

    const panelW = Math.min(w - 32, compact ? 520 : 600);
    const panelH = Math.min(h - 24, compact ? 350 : 480);
    const panel = this.add.graphics();
    panel.fillStyle(0x4e3629, 0.28);
    panel.fillRoundedRect(w / 2 - panelW / 2 + 5, h / 2 - panelH / 2 + 7, panelW, panelH, 26);
    panel.fillStyle(PALETTE.cream, 0.98);
    panel.fillRoundedRect(w / 2 - panelW / 2, h / 2 - panelH / 2, panelW, panelH, 26);
    panel.lineStyle(4, PALETTE.brownInk, 1);
    panel.strokeRoundedRect(w / 2 - panelW / 2, h / 2 - panelH / 2, panelW, panelH, 26);
    container.add(panel);

    const topY = h / 2 - panelH / 2;
    const humanRank = this.players[0].finishedRank ?? 4;
    const headline =
      humanRank === 1
        ? '🎉 おめでとう！ 1位あがり！'
        : humanRank === 4
          ? '😱 ババが残っちゃった…！'
          : `✨ ${humanRank}位であがり！`;

    const title = this.add
      .text(w / 2, topY + (compact ? 28 : 38), '結果発表！', {
        fontFamily: FONT_FAMILY,
        fontSize: compact ? '22px' : '30px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
      })
      .setOrigin(0.5);
    const sub = this.add
      .text(w / 2, topY + (compact ? 56 : 74), headline, {
        fontFamily: FONT_FAMILY,
        fontSize: compact ? '16px' : '21px',
        fontStyle: 'bold',
        color: humanRank === 4 ? PALETTE.lavenderHex : PALETTE.coralHex,
      })
      .setOrigin(0.5);
    container.add([title, sub]);

    // Sorted rankings 1..4
    const sorted = [...this.players].sort((a, b) => (a.finishedRank ?? 4) - (b.finishedRank ?? 4));
    const rowStartY = topY + (compact ? 94 : 126);
    const rowStep = compact ? 42 : 58;

    sorted.forEach((p, idx) => {
      const ry = rowStartY + idx * rowStep;
      const meta = ANIMALS[p.animalId];
      const rank = p.finishedRank ?? 4;
      const isLoser = rank === 4;

      const rowBg = this.add.graphics();
      rowBg.fillStyle(p.isHuman ? 0xfff1d6 : PALETTE.parchment, 1);
      rowBg.fillRoundedRect(w / 2 - panelW * 0.44, ry - rowStep * 0.4, panelW * 0.88, rowStep * 0.82, 14);
      rowBg.lineStyle(p.isHuman ? 2.5 : 1.5, p.isHuman ? PALETTE.coral : PALETTE.softBrown, 0.7);
      rowBg.strokeRoundedRect(w / 2 - panelW * 0.44, ry - rowStep * 0.4, panelW * 0.88, rowStep * 0.82, 14);
      container.add(rowBg);

      const rankLabel = isLoser ? 'ババ' : `${rank}位`;
      const rankText = this.add
        .text(w / 2 - panelW * 0.36, ry, rankLabel, {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? '16px' : '20px',
          fontStyle: 'bold',
          color: isLoser ? PALETTE.lavenderHex : rank === 1 ? '#d48b1c' : PALETTE.brownInkHex,
        })
        .setOrigin(0.5);

      const portraitH = compact ? 32 : 44;
      const portrait = this.add
        .sprite(w / 2 - panelW * 0.22, ry + portraitH * 0.45, meta.spriteKey, isLoser ? 2 : 3)
        .setOrigin(0.5, 1)
        .setScale(portraitH / meta.opaqueHeightPx);

      const nameTxt = this.add
        .text(w / 2 - panelW * 0.12, ry, p.isHuman ? `${p.name}（あなた）` : p.name, {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? '15px' : '18px',
          fontStyle: 'bold',
          color: PALETTE.brownInkHex,
        })
        .setOrigin(0, 0.5);

      const noteTxt = this.add
        .text(w / 2 + panelW * 0.38, ry, isLoser ? 'ジョーカー所持' : `ペア ${p.pairsDiscarded}組`, {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? '12px' : '14px',
          fontStyle: 'bold',
          color: PALETTE.softBrownHex,
        })
        .setOrigin(1, 0.5);

      container.add([rankText, portrait, nameTxt, noteTxt]);
    });

    // Lifetime stats summary
    const stats = getCachedStats();
    const statsLine = this.add
      .text(
        w / 2,
        topY + panelH - (compact ? 68 : 96),
        `通算：${stats.gamesPlayed}戦 ${stats.wins}勝 ・ ババ ${stats.jokerLosses}回`,
        {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? '12px' : '14px',
          fontStyle: 'bold',
          color: PALETTE.softBrownHex,
        },
      )
      .setOrigin(0.5);
    container.add(statsLine);

    // Action buttons: 「もういちど遊ぶ」 & 「キャラをかえる」
    const btnY = topY + panelH - (compact ? 32 : 44);
    const btnW = compact ? 180 : 210;
    const btnH = compact ? 42 : 48;

    const replayBtn = this.makeModalButton(
      w / 2 - btnW * 0.56,
      btnY,
      btnW,
      btnH,
      'もういちど遊ぶ',
      PALETTE.coral,
      '#ffffff',
      () => {
        gameAudio.playSfx('click');
        this.scene.restart({ selectedAnimal: this.selectedAnimal });
      },
    );
    const titleBtn = this.makeModalButton(
      w / 2 + btnW * 0.56,
      btnY,
      btnW,
      btnH,
      'キャラをかえる',
      PALETTE.parchment,
      PALETTE.brownInkHex,
      () => {
        gameAudio.playSfx('click');
        this.scene.start('TitleScene', { selectedAnimal: this.selectedAnimal });
      },
    );

    container.add([replayBtn, titleBtn]);
  }

  private makeModalButton(
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    fillColor: number,
    textColor: string,
    onClick: () => void,
  ): Phaser.GameObjects.Container {
    const c = this.add.container(x, y);
    const g = this.add.graphics();
    g.fillStyle(0x4e3629, 0.22);
    g.fillRoundedRect(-w / 2, -h / 2 + 4, w, h, 20);
    g.fillStyle(fillColor, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 20);
    g.lineStyle(3, PALETTE.brownInk, 1);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 20);

    const t = this.add
      .text(0, 0, label, {
        fontFamily: FONT_FAMILY,
        fontSize: this.layout.compact ? '15px' : '18px',
        fontStyle: 'bold',
        color: textColor,
      })
      .setOrigin(0.5);

    const z = this.add.zone(0, 0, w, h).setInteractive({ useHandCursor: true });
    z.on('pointerdown', onClick);
    z.on('pointerover', () => this.tweens.add({ targets: c, scale: 1.04, duration: 80 }));
    z.on('pointerout', () => this.tweens.add({ targets: c, scale: 1.0, duration: 80 }));

    c.add([g, t, z]);
    return c;
  }

  private syncWindowGame(): void {
    if (!window.game) return;
    const human = this.players[0];
    window.game.state = {
      screen: this.phase === 'gameover' ? 'gameover' : 'playing',
      score: this.score,
      lives: human?.finishedRank === 4 ? 0 : 1,
      player: {
        animalId: this.selectedAnimal,
        name: human?.name ?? ANIMALS[this.selectedAnimal].name,
        handCount: human?.hand.length ?? 0,
        hasJoker: Boolean(human?.hand.some((c) => c.isJoker)),
        finishedRank: human?.finishedRank ?? null,
      },
      currentTurn: this.currentTurn,
      turnCount: this.turnCount,
      activePlayers: countActivePlayers(this.players),
      phase: this.phase,
      muted: gameAudio.isMuted(),
    };
  }
}
