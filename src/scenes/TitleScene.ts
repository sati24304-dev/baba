import Phaser from 'phaser';
import { gameAudio } from '../audio';
import { ANIMAL_LIST, ANIMALS, FONT_FAMILY, PALETTE } from '../config';
import { getCachedStats } from '../storage';
import type { AnimalId } from '../types';

interface CharCardUI {
  id: AnimalId;
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Graphics;
  portrait: Phaser.GameObjects.Sprite;
  nameText: Phaser.GameObjects.Text;
  speciesText: Phaser.GameObjects.Text;
  checkBadge: Phaser.GameObjects.Text;
  cardW: number;
  cardH: number;
}

export class TitleScene extends Phaser.Scene {
  private selectedAnimal: AnimalId = 'rabbit';
  private starting = false;

  private bgImage!: Phaser.GameObjects.Image;
  private decorCards: Phaser.GameObjects.Image[] = [];
  private titleContainer!: Phaser.GameObjects.Container;
  private titleRibbon!: Phaser.GameObjects.Graphics;
  private titleText!: Phaser.GameObjects.Text;
  private subtitleText!: Phaser.GameObjects.Text;
  private promptText!: Phaser.GameObjects.Text;
  private statsText!: Phaser.GameObjects.Text;

  private charCards: CharCardUI[] = [];
  private startBtnContainer!: Phaser.GameObjects.Container;
  private startBtnBg!: Phaser.GameObjects.Graphics;
  private startBtnText!: Phaser.GameObjects.Text;
  private startBtnHit!: Phaser.GameObjects.Zone;

  private muteContainer!: Phaser.GameObjects.Container;
  private muteBg!: Phaser.GameObjects.Graphics;
  private muteText!: Phaser.GameObjects.Text;

  private lastGamepadDir = 0;
  private lastGamepadConfirm = false;

  constructor() {
    super('TitleScene');
  }

  init(data?: { selectedAnimal?: AnimalId }): void {
    this.starting = false;
    if (data?.selectedAnimal) {
      this.selectedAnimal = data.selectedAnimal;
    }
  }

  create(): void {
    this.cameras.main.setBackgroundColor(PALETTE.woodBg);
    this.charCards = [];
    this.decorCards = [];

    // 1. Live cozy forest table background
    this.bgImage = this.add.image(0, 0, 'bg_forest_table').setOrigin(0.5);

    // 2. Gently floating decorative cards around outer corners
    const decorFrames = ['face_heart_1', 'face_spade_13', 'face_diamond_7', 'joker'];
    for (let i = 0; i < decorFrames.length; i++) {
      const card = this.add.image(0, 0, 'cards_sheet', decorFrames[i]).setAlpha(0.88);
      this.decorCards.push(card);
      this.tweens.add({
        targets: card,
        y: '+=8',
        angle: i % 2 === 0 ? '+=4' : '-=4',
        duration: 2400 + i * 350,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    // 3. Title ribbon & header
    this.titleContainer = this.add.container(0, 0);
    this.titleRibbon = this.add.graphics();
    this.titleText = this.add
      .text(0, -10, 'もりパチババ抜き', {
        fontFamily: FONT_FAMILY,
        fontSize: '42px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
        stroke: '#fff8ec',
        strokeThickness: 6,
      })
      .setOrigin(0.5);
    this.subtitleText = this.add
      .text(0, 26, '森のなかまと 4人対戦カードゲーム', {
        fontFamily: FONT_FAMILY,
        fontSize: '16px',
        fontStyle: 'bold',
        color: PALETTE.softBrownHex,
      })
      .setOrigin(0.5);
    this.titleContainer.add([this.titleRibbon, this.titleText, this.subtitleText]);

    // 4. Character selection prompt
    this.promptText = this.add
      .text(0, 0, 'キャラクターをえらんでね', {
        fontFamily: FONT_FAMILY,
        fontSize: '18px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
        backgroundColor: 'rgba(255, 248, 236, 0.88)',
        padding: { x: 16, y: 6 },
      })
      .setOrigin(0.5);

    // 5. Four character selection cards
    for (const id of ANIMAL_LIST) {
      const meta = ANIMALS[id];
      const container = this.add.container(0, 0);
      const bg = this.add.graphics();
      const portrait = this.add.sprite(0, 0, meta.spriteKey, 0).setOrigin(0.5, 1);
      const nameText = this.add
        .text(0, 0, meta.name, {
          fontFamily: FONT_FAMILY,
          fontSize: '20px',
          fontStyle: 'bold',
          color: PALETTE.brownInkHex,
        })
        .setOrigin(0.5);
      const speciesText = this.add
        .text(0, 0, meta.species, {
          fontFamily: FONT_FAMILY,
          fontSize: '13px',
          fontStyle: 'bold',
          color: PALETTE.softBrownHex,
        })
        .setOrigin(0.5);
      const checkBadge = this.add
        .text(0, 0, 'えらんだ！', {
          fontFamily: FONT_FAMILY,
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#ffffff',
          backgroundColor: meta.accentHex,
          padding: { x: 8, y: 3 },
        })
        .setOrigin(0.5);

      container.add([bg, portrait, nameText, speciesText, checkBadge]);

      const cardUI: CharCardUI = {
        id,
        container,
        bg,
        portrait,
        nameText,
        speciesText,
        checkBadge,
        cardW: 150,
        cardH: 185,
      };
      this.charCards.push(cardUI);
    }

    // 6. Start button
    this.startBtnContainer = this.add.container(0, 0);
    this.startBtnBg = this.add.graphics();
    this.startBtnText = this.add
      .text(0, 0, 'ゲームスタート！', {
        fontFamily: FONT_FAMILY,
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#7a3b2e',
        strokeThickness: 4,
      })
      .setOrigin(0.5);
    this.startBtnHit = this.add.zone(0, 0, 260, 58).setInteractive({ useHandCursor: true });
    this.startBtnContainer.add([this.startBtnBg, this.startBtnText, this.startBtnHit]);

    this.startBtnHit.on('pointerover', () => {
      this.tweens.add({ targets: this.startBtnContainer, scale: 1.05, duration: 100 });
    });
    this.startBtnHit.on('pointerout', () => {
      this.tweens.add({ targets: this.startBtnContainer, scale: 1.0, duration: 100 });
    });
    this.startBtnHit.on('pointerdown', () => {
      this.triggerStart();
    });

    // 7. Lifetime stats line (shown if played at least once)
    const stats = getCachedStats();
    const statsLabel =
      stats.gamesPlayed > 0
        ? `これまでのきろく：${stats.gamesPlayed}戦 ${stats.wins}勝（最高 ${stats.bestRank ?? '-'}位）`
        : '4人対戦 ・ 自分以外はCPU！';
    this.statsText = this.add
      .text(0, 0, statsLabel, {
        fontFamily: FONT_FAMILY,
        fontSize: '14px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
        backgroundColor: 'rgba(255, 248, 236, 0.82)',
        padding: { x: 12, y: 4 },
      })
      .setOrigin(0.5);

    // 8. Top-right audio mute button
    this.muteContainer = this.add.container(0, 0);
    this.muteBg = this.add.graphics();
    this.muteText = this.add
      .text(0, 0, gameAudio.isMuted() ? '🔇 オフ' : '🔊 おと', {
        fontFamily: FONT_FAMILY,
        fontSize: '15px',
        fontStyle: 'bold',
        color: PALETTE.brownInkHex,
      })
      .setOrigin(0.5);
    const muteZone = this.add.zone(0, 0, 96, 44).setInteractive({ useHandCursor: true });
    this.muteContainer.add([this.muteBg, this.muteText, muteZone]);
    muteZone.on('pointerdown', () => {
      gameAudio.unlockAndStartBgm();
      const muted = gameAudio.toggleMute();
      this.muteText.setText(muted ? '🔇 オフ' : '🔊 おと');
      if (!muted) gameAudio.playSfx('click');
    });

    // Keyboard controls
    this.input.keyboard?.on('keydown-LEFT', () => this.cycleSelection(-1));
    this.input.keyboard?.on('keydown-A', () => this.cycleSelection(-1));
    this.input.keyboard?.on('keydown-RIGHT', () => this.cycleSelection(1));
    this.input.keyboard?.on('keydown-D', () => this.cycleSelection(1));
    this.input.keyboard?.on('keydown-ENTER', () => this.triggerStart());
    this.input.keyboard?.on('keydown-SPACE', () => this.triggerStart());

    // First pointer unlock for BGM
    this.input.once('pointerdown', () => {
      gameAudio.unlockAndStartBgm();
    });

    // Layout & resize handling
    this.layoutScene(this.scale.width, this.scale.height);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
    });

    this.refreshSelectionVisuals();
    this.syncWindowGame();
  }

  update(): void {
    // Hardware gamepad support on title screen
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad) {
      const axisX = pad.axes[0] ?? 0;
      const dpadLeft = pad.buttons[14]?.pressed;
      const dpadRight = pad.buttons[15]?.pressed;
      const dir = axisX < -0.5 || dpadLeft ? -1 : axisX > 0.5 || dpadRight ? 1 : 0;
      if (dir !== 0 && dir !== this.lastGamepadDir) {
        this.cycleSelection(dir);
      }
      this.lastGamepadDir = dir;

      const confirm = Boolean(pad.buttons[0]?.pressed || pad.buttons[9]?.pressed);
      if (confirm && !this.lastGamepadConfirm) {
        this.triggerStart();
      }
      this.lastGamepadConfirm = confirm;
    }
  }

  private cycleSelection(delta: number): void {
    gameAudio.unlockAndStartBgm();
    const idx = ANIMAL_LIST.indexOf(this.selectedAnimal);
    const nextIdx = (idx + delta + ANIMAL_LIST.length) % ANIMAL_LIST.length;
    this.selectCharacter(ANIMAL_LIST[nextIdx]);
  }

  public selectCharacter(id: AnimalId): void {
    this.selectedAnimal = id;
    gameAudio.playSfx('tick');
    this.refreshSelectionVisuals();
    this.syncWindowGame();
  }

  public triggerStart(): void {
    if (this.starting) return;
    this.starting = true;
    gameAudio.unlockAndStartBgm();
    gameAudio.playSfx('click');

    this.tweens.add({
      targets: this.startBtnContainer,
      scale: 0.94,
      duration: 80,
      yoyo: true,
      onComplete: () => {
        this.scene.start('GameScene', { selectedAnimal: this.selectedAnimal });
      },
    });
  }

  private layoutScene(w: number, h: number): void {
    const compact = h < 460 || w < 640;

    // Cover-fit background
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);

    // Decorative corner cards
    const decorScale = compact ? 0.28 : 0.42;
    const decorCoords = [
      { x: w * 0.08, y: h * 0.22, a: -14 },
      { x: w * 0.92, y: h * 0.24, a: 15 },
      { x: w * 0.09, y: h * 0.80, a: 12 },
      { x: w * 0.91, y: h * 0.78, a: -12 },
    ];
    this.decorCards.forEach((c, i) => {
      c.setPosition(decorCoords[i].x, decorCoords[i].y)
        .setScale(decorScale)
        .setAngle(decorCoords[i].a)
        .setVisible(w >= 620);
    });

    // Title ribbon
    const titleY = compact ? h * 0.14 : h * 0.15;
    this.titleContainer.setPosition(w / 2, titleY);
    const titleFontSize = compact ? 28 : Math.min(44, Math.floor(w * 0.042));
    const subFontSize = compact ? 13 : 16;
    this.titleText.setFontSize(titleFontSize).setY(compact ? -8 : -12);
    this.subtitleText.setFontSize(subFontSize).setY(compact ? 18 : 26);

    const ribbonW = Math.min(w - 36, compact ? 370 : 520);
    const ribbonH = compact ? 68 : 96;
    this.titleRibbon.clear();
    this.titleRibbon.fillStyle(0x4e3629, 0.16);
    this.titleRibbon.fillRoundedRect(-ribbonW / 2 + 4, -ribbonH / 2 + 5, ribbonW, ribbonH, 24);
    this.titleRibbon.fillStyle(PALETTE.cream, 0.96);
    this.titleRibbon.fillRoundedRect(-ribbonW / 2, -ribbonH / 2, ribbonW, ribbonH, 24);
    this.titleRibbon.lineStyle(3.5, PALETTE.brownInk, 1);
    this.titleRibbon.strokeRoundedRect(-ribbonW / 2, -ribbonH / 2, ribbonW, ribbonH, 24);

    // Prompt label
    const promptY = compact ? h * 0.30 : h * 0.30;
    this.promptText.setPosition(w / 2, promptY).setFontSize(compact ? 14 : 18);

    // 4 Character cards
    const gap = compact ? 10 : 18;
    const maxTotalW = Math.min(w - 28, compact ? 680 : 760);
    const cardW = Math.min(compact ? 130 : 164, (maxTotalW - gap * 3) / 4);
    const cardH = compact ? Math.min(148, h * 0.37) : Math.min(205, h * 0.32);
    const cardsY = compact ? h * 0.54 : h * 0.53;
    const startX = w / 2 - ((cardW * 4 + gap * 3) / 2) + cardW / 2;

    this.charCards.forEach((card, i) => {
      card.cardW = cardW;
      card.cardH = cardH;
      card.container.setPosition(startX + i * (cardW + gap), cardsY);

      const meta = ANIMALS[card.id];
      const targetPortraitH = cardH * 0.56;
      const pScale = targetPortraitH / meta.opaqueHeightPx;
      card.portrait.setPosition(0, cardH * 0.14).setScale(pScale);

      card.nameText
        .setPosition(0, cardH * 0.27)
        .setFontSize(compact ? 15 : 20);
      card.speciesText
        .setPosition(0, cardH * 0.40)
        .setFontSize(compact ? 11 : 13);
      card.checkBadge
        .setPosition(0, -cardH / 2 + 2)
        .setFontSize(compact ? 11 : 12);

      // Interactive hit area on container
      card.container.removeInteractive();
      card.container.setInteractive(
        new Phaser.Geom.Rectangle(-cardW / 2, -cardH / 2, cardW, cardH),
        Phaser.Geom.Rectangle.Contains,
      );
      card.container.removeAllListeners('pointerdown');
      card.container.removeAllListeners('pointerover');
      card.container.removeAllListeners('pointerout');
      card.container.on('pointerdown', () => {
        gameAudio.unlockAndStartBgm();
        this.selectCharacter(card.id);
      });
      card.container.on('pointerover', () => {
        if (this.selectedAnimal !== card.id) {
          this.tweens.add({ targets: card.container, scale: 1.03, duration: 90 });
        }
      });
      card.container.on('pointerout', () => {
        if (this.selectedAnimal !== card.id) {
          this.tweens.add({ targets: card.container, scale: 1.0, duration: 90 });
        }
      });
    });

    // Start button
    const btnW = compact ? 220 : 270;
    const btnH = compact ? 48 : 60;
    const btnY = compact ? h * 0.82 : h * 0.79;
    this.startBtnContainer.setPosition(w / 2, btnY);
    this.startBtnText.setFontSize(compact ? 20 : 24);
    this.startBtnHit.setSize(btnW, btnH);

    this.startBtnBg.clear();
    this.startBtnBg.fillStyle(0x7a3b2e, 0.35);
    this.startBtnBg.fillRoundedRect(-btnW / 2, -btnH / 2 + 5, btnW, btnH, 28);
    this.startBtnBg.fillStyle(PALETTE.coral, 1);
    this.startBtnBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 28);
    this.startBtnBg.lineStyle(3.5, PALETTE.brownInk, 1);
    this.startBtnBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 28);

    // Stats caption
    this.statsText.setPosition(w / 2, compact ? h * 0.94 : h * 0.91).setFontSize(compact ? 12 : 14);

    // Mute button (top-right, safe margin)
    this.muteContainer.setPosition(w - 64, 34);
    this.muteBg.clear();
    this.muteBg.fillStyle(PALETTE.cream, 0.94);
    this.muteBg.fillRoundedRect(-48, -22, 96, 44, 16);
    this.muteBg.lineStyle(2.5, PALETTE.brownInk, 1);
    this.muteBg.strokeRoundedRect(-48, -22, 96, 44, 16);

    this.refreshSelectionVisuals();
  }

  private refreshSelectionVisuals(): void {
    for (const card of this.charCards) {
      const meta = ANIMALS[card.id];
      const isSelected = card.id === this.selectedAnimal;
      const { cardW, cardH } = card;

      card.bg.clear();
      // Drop shadow
      card.bg.fillStyle(0x4e3629, isSelected ? 0.24 : 0.14);
      card.bg.fillRoundedRect(-cardW / 2 + 3, -cardH / 2 + 5, cardW, cardH, 18);

      // Card body
      card.bg.fillStyle(isSelected ? 0xfffdf7 : PALETTE.parchment, 0.96);
      card.bg.fillRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 18);

      // Border
      card.bg.lineStyle(isSelected ? 4.5 : 2.5, isSelected ? meta.accentColor : PALETTE.brownInk, 1);
      card.bg.strokeRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 18);

      card.portrait.setFrame(isSelected ? 3 : 0);
      card.checkBadge.setVisible(isSelected);
      card.container.setScale(isSelected ? 1.05 : 1.0);
    }
  }

  private syncWindowGame(): void {
    if (!window.game) return;
    const meta = ANIMALS[this.selectedAnimal];
    window.game.state = {
      screen: 'title',
      score: 0,
      lives: 1,
      player: {
        animalId: this.selectedAnimal,
        name: meta.name,
        handCount: 0,
        hasJoker: false,
        finishedRank: null,
      },
      currentTurn: 0,
      turnCount: 0,
      activePlayers: 4,
      phase: 'title',
      muted: gameAudio.isMuted(),
    };
    window.game.selectCharacter = (id: AnimalId) => this.selectCharacter(id);
    window.game.startGame = () => this.triggerStart();
  }
}
