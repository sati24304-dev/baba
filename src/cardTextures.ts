import Phaser from 'phaser';
import { CARD_SPECIES, CARD_SUITS, FONT_FAMILY } from './config';
import type { CardSuit } from './types';

/**
 * All 54 cards (back + 52 standard playing cards + Joker) are baked into ONE single
 * 2048x2048 power-of-two CanvasTexture ('cards_sheet', 8x8 grid of 256x256 cells).
 * Using a single POT atlas keeps WebGL mipmaps crisp and guarantees single-texture
 * batching with zero multi-CanvasTexture driver glitches.
 */
export const CARD_SHEET_KEY = 'cards_sheet';
export const CARD_TEX_SIZE = 256;
export const CARD_ATLAS_COLS = 8;
export const CARD_ATLAS_SIZE = CARD_TEX_SIZE * CARD_ATLAS_COLS; // 2048
export const CARD_RECT = { x: 38, y: 4, w: 180, h: 248, radius: 18 };

export const CARD_FRAME_BACK = 'back';
export const CARD_FRAME_JOKER = 'joker';
export function cardFaceFrame(suit: CardSuit, rank: number): string {
  return `face_${suit}_${rank}`;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function bakeCardTextures(scene: Phaser.Scene): void {
  if (!scene.textures.exists(CARD_SHEET_KEY)) {
    const tex = scene.textures.createCanvas(CARD_SHEET_KEY, CARD_ATLAS_SIZE, CARD_ATLAS_SIZE);
    if (tex) {
      const ctx = tex.getContext();
      ctx.clearRect(0, 0, CARD_ATLAS_SIZE, CARD_ATLAS_SIZE);

      const { x, y, w, h, radius } = CARD_RECT;

      // Cell 0 (0, 0): Card back
      {
        const ox = 0;
        const oy = 0;
        const srcImg = scene.textures.get('raw_card_back').getSourceImage() as HTMLImageElement;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.save();
        roundRectPath(ctx, x, y, w, h, radius);
        ctx.clip();
        ctx.fillStyle = '#f8f2e4';
        ctx.fillRect(x, y, w, h);
        ctx.drawImage(srcImg, 11, 168, 233, 339, x + 2, y + 2, w - 4, h - 4);
        ctx.restore();

        roundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, radius);
        ctx.strokeStyle = '#5a4132';
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.restore();

        tex.add(CARD_FRAME_BACK, 0, ox, oy, CARD_TEX_SIZE, CARD_TEX_SIZE);
      }

      // Cells 1..52: 4 suits x 13 ranks (A..K) with cozy animal art
      const animalsImg = scene.textures.get('raw_card_animals').getSourceImage() as HTMLImageElement;
      const lionImg = scene.textures.get('raw_card_lion').getSourceImage() as HTMLImageElement;

      let cellIdx = 1;
      for (const suit of CARD_SUITS) {
        for (const species of CARD_SPECIES) {
          const ox = (cellIdx % CARD_ATLAS_COLS) * CARD_TEX_SIZE;
          const oy = Math.floor(cellIdx / CARD_ATLAS_COLS) * CARD_TEX_SIZE;
          cellIdx++;

          ctx.save();
          ctx.translate(ox, oy);

          // Base cream card
          roundRectPath(ctx, x, y, w, h, radius);
          ctx.fillStyle = '#fffaf0';
          ctx.fill();

          // Inner pastel rounded frame
          roundRectPath(ctx, x + 9, y + 9, w - 18, h - 18, radius - 6);
          ctx.fillStyle = species.pastelBg;
          ctx.fill();
          ctx.strokeStyle = suit.isRed ? '#dfa3a0' : species.borderColor;
          ctx.lineWidth = 2.8;
          ctx.stroke();

          // Subtle white circular medallion behind the animal icon
          ctx.beginPath();
          ctx.arc(x + w / 2, y + 122, 48, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.84)';
          ctx.fill();

          // Draw animal head icon (4x4 sheet for ranks 1..12, lion icon for K=13)
          if (species.frameIndex >= 0) {
            const col = species.frameIndex % 4;
            const row = Math.floor(species.frameIndex / 4);
            const sx = col * 512 + 86;
            const sy = row * 512 + 245;
            const sw = 340;
            const sh = 267;
            ctx.drawImage(animalsImg, sx, sy, sw, sh, x + 31, y + 76, 118, 93);
          } else {
            ctx.drawImage(lionImg, 0, 0, lionImg.width, lionImg.height, x + 41, y + 73, 98, 98);
          }

          // Top-left corner index: bold rank + suit symbol stacked vertically (clearly legible in fanned hands)
          const rankFontSize = species.rankLabel.length > 1 ? 23 : 27;
          ctx.fillStyle = suit.colorHex;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.font = `900 ${rankFontSize}px ${FONT_FAMILY}`;
          ctx.fillText(species.rankLabel, x + 28, y + 14);
          ctx.font = `900 22px ${FONT_FAMILY}`;
          ctx.fillText(suit.symbol, x + 28, y + 42);

          // Subtle top-right suit pip for balanced playing-card readability
          ctx.save();
          ctx.globalAlpha = 0.85;
          ctx.font = `900 19px ${FONT_FAMILY}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(suit.symbol, x + w - 25, y + 17);
          ctx.restore();

          // Bottom-right inverted corner index
          ctx.save();
          ctx.translate(x + w - 28, y + h - 14);
          ctx.rotate(Math.PI);
          ctx.fillStyle = suit.colorHex;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.font = `900 ${rankFontSize}px ${FONT_FAMILY}`;
          ctx.fillText(species.rankLabel, 0, 0);
          ctx.font = `900 22px ${FONT_FAMILY}`;
          ctx.fillText(suit.symbol, 0, 28);
          ctx.restore();

          // Animal name below medallion (centered cleanly clear of bottom-right index)
          ctx.fillStyle = '#5a4132';
          ctx.font = `700 14px ${FONT_FAMILY}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(species.name, x + w / 2 - 4, y + 190);

          // Outer storybook ink border
          roundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, radius);
          ctx.strokeStyle = '#5a4132';
          ctx.lineWidth = 3.5;
          ctx.stroke();

          ctx.restore();

          tex.add(cardFaceFrame(suit.id, species.rank), 0, ox, oy, CARD_TEX_SIZE, CARD_TEX_SIZE);
        }
      }

      // Cell 53: Joker ("ババ") card face
      {
        const ox = (cellIdx % CARD_ATLAS_COLS) * CARD_TEX_SIZE;
        const oy = Math.floor(cellIdx / CARD_ATLAS_COLS) * CARD_TEX_SIZE;
        const jokerImg = scene.textures.get('raw_card_joker').getSourceImage() as HTMLImageElement;

        ctx.save();
        ctx.translate(ox, oy);

        roundRectPath(ctx, x, y, w, h, radius);
        const grad = ctx.createLinearGradient(x, y, x, y + h);
        grad.addColorStop(0, '#f3e8ff');
        grad.addColorStop(1, '#e4d2f8');
        ctx.fillStyle = grad;
        ctx.fill();

        roundRectPath(ctx, x + 9, y + 9, w - 18, h - 18, radius - 6);
        ctx.strokeStyle = '#7e5ba6';
        ctx.lineWidth = 3.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x + w / 2, y + h * 0.5, 58, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 250, 235, 0.85)';
        ctx.fill();

        ctx.drawImage(jokerImg, 44, 40, 168, 212, x + 26, y + 48, 128, 150);

        ctx.fillStyle = '#5c3485';
        ctx.font = `900 22px ${FONT_FAMILY}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('★ ババ ★', x + w / 2, y + 18);

        ctx.font = `800 17px ${FONT_FAMILY}`;
        ctx.textBaseline = 'bottom';
        ctx.fillText('JOKER', x + w / 2, y + h - 16);

        roundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, radius);
        ctx.strokeStyle = '#4c3266';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.restore();

        tex.add(CARD_FRAME_JOKER, 0, ox, oy, CARD_TEX_SIZE, CARD_TEX_SIZE);
      }

      tex.refresh();
    }
  }

  // Cute watercolor sweat drop texture (64x64 POT)
  if (!scene.textures.exists('ui_sweat_drop')) {
    const tex = scene.textures.createCanvas('ui_sweat_drop', 64, 64);
    if (tex) {
      const ctx = tex.getContext();
      ctx.clearRect(0, 0, 64, 64);
      ctx.beginPath();
      ctx.moveTo(32, 6);
      ctx.bezierCurveTo(48, 28, 52, 42, 32, 56);
      ctx.bezierCurveTo(12, 42, 16, 28, 32, 6);
      ctx.closePath();
      const grad = ctx.createLinearGradient(32, 6, 32, 56);
      grad.addColorStop(0, '#c8ecff');
      grad.addColorStop(1, '#58b4eb');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = '#386f94';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(26, 34, 4, 8, -0.25, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fill();
      tex.refresh();
    }
  }

  // Pastel star sparkle particle texture (64x64 POT)
  if (!scene.textures.exists('ui_sparkle')) {
    const tex = scene.textures.createCanvas('ui_sparkle', 64, 64);
    if (tex) {
      const ctx = tex.getContext();
      ctx.clearRect(0, 0, 64, 64);
      ctx.translate(32, 32);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? 26 : 10;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fillStyle = '#fff5b8';
      ctx.fill();
      ctx.strokeStyle = '#e0a943';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      tex.refresh();
    }
  }
}
