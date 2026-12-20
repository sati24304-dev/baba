import Phaser from 'phaser';
import { gameAudio } from './audio';
import { PALETTE } from './config';
import type { SeatIndex } from './types';

const ACORN_TEX_KEY = 'acorn_3d_canvas';
const TEX_SIZE = 256;

type MaterialKind = 'stem' | 'cap' | 'rim' | 'nut' | 'tip';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProfileRing {
  s: number;
  r: number;
  mat: MaterialKind;
  curveX?: number;
}

interface MeshFace {
  i0: number;
  i1: number;
  i2: number;
  i3: number;
  mat: MaterialKind;
  ring: number;
  seg: number;
}

interface ProjectedFace {
  p0x: number;
  p0y: number;
  p1x: number;
  p1y: number;
  p2x: number;
  p2y: number;
  p3x: number;
  p3y: number;
  depth: number;
  fill: string;
}

/**
 * Target yaw angle on the table plane (X = right, Y = down) for each seat:
 *  Seat 0 (Bottom / Human): +PI/2 (down)
 *  Seat 1 (Left / CPU 1):   PI    (left)
 *  Seat 2 (Top / CPU 2):    -PI/2 (up)
 *  Seat 3 (Right / CPU 3):  0     (right)
 */
const SEAT_TARGET_ANGLE: Record<SeatIndex, number> = {
  0: Math.PI * 0.5,
  1: Math.PI,
  2: -Math.PI * 0.5,
  3: 0,
};

// Lathe profile from curved stem (-s) through textured cap & glossy nut to sharp pointed tip (+s)
const ACORN_PROFILE: ProfileRing[] = [
  { s: -1.36, r: 0.06, mat: 'stem', curveX: 0.16 },
  { s: -1.24, r: 0.085, mat: 'stem', curveX: 0.09 },
  { s: -1.08, r: 0.11, mat: 'stem', curveX: 0.03 },
  { s: -0.94, r: 0.15, mat: 'stem', curveX: 0 },
  { s: -0.90, r: 0.34, mat: 'cap' },
  { s: -0.80, r: 0.54, mat: 'cap' },
  { s: -0.66, r: 0.68, mat: 'cap' },
  { s: -0.48, r: 0.76, mat: 'cap' },
  { s: -0.30, r: 0.79, mat: 'rim' },
  { s: -0.22, r: 0.73, mat: 'rim' },
  { s: -0.22, r: 0.64, mat: 'nut' },
  { s: -0.14, r: 0.67, mat: 'nut' },
  { s: 0.06, r: 0.68, mat: 'nut' },
  { s: 0.28, r: 0.65, mat: 'nut' },
  { s: 0.50, r: 0.56, mat: 'nut' },
  { s: 0.70, r: 0.43, mat: 'nut' },
  { s: 0.86, r: 0.27, mat: 'nut' },
  { s: 0.98, r: 0.15, mat: 'tip' },
  { s: 1.10, r: 0.065, mat: 'tip' },
  { s: 1.24, r: 0.008, mat: 'tip' },
];

const RADIAL_SEGMENTS = 20;

// Camera pitch (radians off vertical): ~34 deg gives crisp 3D depth AND clear 4-way table pointing
const CAM_PITCH = (34 * Math.PI) / 180;
const COS_PITCH = Math.cos(CAM_PITCH);
const SIN_PITCH = Math.sin(CAM_PITCH);
const CAM_DIST = 6.8;
const FOCAL = 275;

// Warm upper-left storybook sunlight direction (normalized)
const LIGHT_RAW = { x: -0.48, y: -0.52, z: 0.71 };
const LIGHT_LEN = Math.hypot(LIGHT_RAW.x, LIGHT_RAW.y, LIGHT_RAW.z);
const LIGHT = {
  x: LIGHT_RAW.x / LIGHT_LEN,
  y: LIGHT_RAW.y / LIGHT_LEN,
  z: LIGHT_RAW.z / LIGHT_LEN,
};

export interface AcornSpinCallbacks {
  onLanded: (winnerSeat: SeatIndex) => void;
  onComplete: (winnerSeat: SeatIndex) => void;
}

export class AcornSpinner {
  private readonly scene: Phaser.Scene;
  private readonly baseVertices: Vec3[] = [];
  private readonly faces: MeshFace[] = [];

  private canvasTex!: Phaser.Textures.CanvasTexture;
  private ctx!: CanvasRenderingContext2D;

  private container: Phaser.GameObjects.Container;
  private coasterGfx: Phaser.GameObjects.Graphics;
  private pointerGfx: Phaser.GameObjects.Graphics;
  private sprite: Phaser.GameObjects.Image;

  private active = false;
  private elapsed = 0;
  private winnerSeat: SeatIndex = 0;
  private startYaw = 0;
  private targetYaw = 0;
  private landedFired = false;
  private completeFired = false;
  private callbacks: AcornSpinCallbacks | null = null;

  private baseScale = 1;
  private centerX = 0;
  private centerY = 0;

  // Timing constants (seconds): snappy ~2.55s total
  private readonly T_POP = 0.18;
  private readonly T_LAND = 1.62;
  private readonly T_HOLD_END = 2.38;
  private readonly T_FADE_END = 2.62;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.buildAcornMesh();
    this.ensureCanvasTexture();

    this.container = scene.add.container(0, 0).setDepth(220).setVisible(false);
    this.coasterGfx = scene.add.graphics();
    this.pointerGfx = scene.add.graphics();
    this.sprite = scene.add.image(0, 0, ACORN_TEX_KEY).setOrigin(0.5);

    this.container.add([this.coasterGfx, this.pointerGfx, this.sprite]);
  }

  private buildAcornMesh(): void {
    const ringCount = ACORN_PROFILE.length;
    for (let r = 0; r < ringCount; r++) {
      const prof = ACORN_PROFILE[r];
      const cx = prof.curveX ?? 0;
      for (let s = 0; s < RADIAL_SEGMENTS; s++) {
        const a = (s / RADIAL_SEGMENTS) * Math.PI * 2;
        this.baseVertices.push({
          x: Math.cos(a) * prof.r + cx,
          y: Math.sin(a) * prof.r,
          z: prof.s,
        });
      }
    }

    for (let r = 0; r < ringCount - 1; r++) {
      const mat = ACORN_PROFILE[r + 1].mat;
      const base0 = r * RADIAL_SEGMENTS;
      const base1 = (r + 1) * RADIAL_SEGMENTS;
      for (let s = 0; s < RADIAL_SEGMENTS; s++) {
        const nextS = (s + 1) % RADIAL_SEGMENTS;
        this.faces.push({
          i0: base0 + s,
          i1: base0 + nextS,
          i2: base1 + nextS,
          i3: base1 + s,
          mat,
          ring: r,
          seg: s,
        });
      }
    }
  }

  private ensureCanvasTexture(): void {
    if (this.scene.textures.exists(ACORN_TEX_KEY)) {
      this.canvasTex = this.scene.textures.get(ACORN_TEX_KEY) as Phaser.Textures.CanvasTexture;
    } else {
      const created = this.scene.textures.createCanvas(ACORN_TEX_KEY, TEX_SIZE, TEX_SIZE);
      if (!created) {
        throw new Error('Failed to create acorn 3D canvas texture');
      }
      this.canvasTex = created;
    }
    this.ctx = this.canvasTex.getContext();
  }

  public setLayout(centerX: number, centerY: number, minDim: number): void {
    this.centerX = centerX;
    this.centerY = centerY;
    this.baseScale = Phaser.Math.Clamp(minDim / 640, 0.62, 1.15);
    this.container.setPosition(centerX, centerY);
    this.redrawCoaster();
    if (this.active) {
      this.redrawPointerGlow(this.elapsed);
    }
  }

  private redrawCoaster(): void {
    const r = 92 * this.baseScale;
    this.coasterGfx.clear();
    // Warm parchment tabletop mat so the 3D acorn and its shadow pop cleanly over the discard pile
    this.coasterGfx.fillStyle(0x4e3629, 0.2);
    this.coasterGfx.fillCircle(0, 5 * this.baseScale, r + 4 * this.baseScale);
    this.coasterGfx.fillStyle(PALETTE.cream, 0.97);
    this.coasterGfx.fillCircle(0, 0, r);
    this.coasterGfx.lineStyle(3 * this.baseScale, PALETTE.softBrown, 0.55);
    this.coasterGfx.strokeCircle(0, 0, r - 6 * this.baseScale);
    this.coasterGfx.lineStyle(2.5 * this.baseScale, PALETTE.brownInk, 0.85);
    this.coasterGfx.strokeCircle(0, 0, r);

    // Subtle 4-way compass ticks pointing toward the 4 seats
    this.coasterGfx.fillStyle(PALETTE.softBrown, 0.45);
    const tickR = r - 13 * this.baseScale;
    const angles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
    for (const a of angles) {
      this.coasterGfx.fillCircle(Math.cos(a) * tickR, Math.sin(a) * tickR, 3.2 * this.baseScale);
    }
  }

  private redrawPointerGlow(t: number): void {
    this.pointerGfx.clear();
    if (t < this.T_LAND) return;

    const after = t - this.T_LAND;
    const pulse = 0.72 + 0.28 * Math.sin(after * 12);
    const a = SEAT_TARGET_ANGLE[this.winnerSeat];
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const perpX = -sinA;
    const perpY = cosA;

    const dist = (64 + Math.sin(after * 9) * 5) * this.baseScale;
    const tipX = cosA * (dist + 22 * this.baseScale);
    const tipY = sinA * (dist + 22 * this.baseScale);
    const baseX = cosA * dist;
    const baseY = sinA * dist;
    const halfW = 14 * this.baseScale;

    // Warm golden chevron pointing cleanly from the acorn tip toward the winning player
    this.pointerGfx.fillStyle(PALETTE.honey, 0.35 * pulse);
    this.pointerGfx.fillCircle(cosA * (dist + 8 * this.baseScale), sinA * (dist + 8 * this.baseScale), 20 * this.baseScale);

    this.pointerGfx.fillStyle(PALETTE.coral, 0.95 * pulse);
    this.pointerGfx.fillTriangle(
      tipX,
      tipY,
      baseX + perpX * halfW,
      baseY + perpY * halfW,
      baseX - perpX * halfW,
      baseY - perpY * halfW,
    );
    this.pointerGfx.lineStyle(2.5 * this.baseScale, PALETTE.cream, 0.95);
    this.pointerGfx.strokeTriangle(
      tipX,
      tipY,
      baseX + perpX * halfW,
      baseY + perpY * halfW,
      baseX - perpX * halfW,
      baseY - perpY * halfW,
    );
  }

  public start(winnerSeat: SeatIndex, callbacks: AcornSpinCallbacks): void {
    this.winnerSeat = winnerSeat;
    this.callbacks = callbacks;
    this.active = true;
    this.elapsed = 0;
    this.landedFired = false;
    this.completeFired = false;

    // Spin 3 full precession revolutions plus offset to land squarely on SEAT_TARGET_ANGLE[winnerSeat]
    const goal = SEAT_TARGET_ANGLE[winnerSeat];
    const extraRevs = Math.PI * 2 * 3;
    this.startYaw = goal - extraRevs - (0.6 + Math.random() * 1.4);
    this.targetYaw = goal;

    this.container.setPosition(this.centerX, this.centerY);
    this.container.setVisible(true).setAlpha(1).setScale(0.25);
    this.pointerGfx.clear();
    this.redrawCoaster();

    gameAudio.playSfx('acornSpin', { volume: 0.72 });
    this.renderAtTime(0);
  }

  public isActive(): boolean {
    return this.active;
  }

  public update(deltaMs: number): void {
    if (!this.active) return;

    const dt = Math.min(deltaMs, 50) / 1000;
    this.elapsed += dt;
    const t = this.elapsed;

    // Pop-in scale
    if (t < this.T_POP) {
      const p = t / this.T_POP;
      // Back-out ease
      const s = 1 + 1.4 * Math.pow(p - 1, 3) + 0.4 * Math.pow(p - 1, 2);
      this.container.setScale(Math.max(0.2, s));
      this.container.setAlpha(Math.min(1, p * 2.5));
    } else if (t < this.T_HOLD_END) {
      this.container.setScale(1);
      this.container.setAlpha(1);
    } else if (t < this.T_FADE_END) {
      const f = (t - this.T_HOLD_END) / (this.T_FADE_END - this.T_HOLD_END);
      this.container.setAlpha(1 - f);
      this.container.setScale(1 - f * 0.22);
    } else {
      this.active = false;
      this.container.setVisible(false);
      if (!this.completeFired) {
        this.completeFired = true;
        this.callbacks?.onComplete(this.winnerSeat);
      }
      return;
    }

    // Trigger wooden clack & winner highlight at exact fall impact
    if (!this.landedFired && t >= this.T_LAND) {
      this.landedFired = true;
      gameAudio.playSfx('acornClack', { volume: 0.92 });
      this.callbacks?.onLanded(this.winnerSeat);
    }

    this.renderAtTime(t);
    this.redrawPointerGlow(t);
  }

  private renderAtTime(t: number): void {
    const restTilt = Math.PI * 0.5 - 0.06; // Acorn resting on table: cap slightly wider than tip
    let yaw: number;
    let tilt: number;
    let spin: number;
    let bounceZ = 0;
    let wobbleR = 0;

    if (t < this.T_LAND) {
      const u = Phaser.Math.Clamp(t / this.T_LAND, 0, 1);
      // Smooth cubic ease-out precession yaw -> lands directly at targetYaw
      const yawEase = 1 - Math.pow(1 - u, 3);
      yaw = this.startYaw + (this.targetYaw - this.startYaw) * yawEase;

      // Tilt stays nearly upright while spinning fast, then leans & tips over with gravity
      if (u < 0.72) {
        const w = u / 0.72;
        tilt = 0.08 + 0.44 * w * w;
        wobbleR = 0.18 * w;
      } else {
        const f = (u - 0.72) / 0.28;
        // Gravity fall acceleration (quadratic in)
        tilt = 0.52 + (restTilt - 0.52) * (f * f);
        wobbleR = 0.18 * (1 - f);
      }

      // Fast local spin decelerating cleanly to rest
      spin = 34 * (u - 0.42 * u * u);
    } else {
      const after = t - this.T_LAND;
      yaw = this.targetYaw;
      spin = 34 * (1 - 0.42);
      wobbleR = 0;

      // Tactile wooden double-bounce settle ("コツン…コトン")
      if (after < 0.26) {
        const b1 = after < 0.12 ? Math.sin((after / 0.12) * Math.PI) : 0;
        const b2 = after >= 0.12 && after < 0.21 ? Math.sin(((after - 0.12) / 0.09) * Math.PI) * 0.35 : 0;
        bounceZ = (b1 * 0.18 + b2 * 0.18);
        tilt = restTilt - (b1 * 0.12 + b2 * 0.05);
      } else {
        tilt = restTilt;
        bounceZ = 0;
      }
    }

    const offsetX = Math.cos(yaw) * wobbleR;
    const offsetY = Math.sin(yaw) * wobbleR;
    this.renderAcorn3D(yaw, tilt, spin, offsetX, offsetY, bounceZ);
    this.sprite.setScale(this.baseScale * 0.86);
  }

  /**
   * Renders the 3D acorn mesh + projected table shadow onto the 256x256 CanvasTexture.
   */
  private renderAcorn3D(
    yaw: number,
    tilt: number,
    spin: number,
    offsetX: number,
    offsetY: number,
    bounceZ: number,
  ): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);

    // Build orthonormal basis for acorn local frame:
    // Local +Z (tip axis) = uAxis:
    //   tilt = 0    -> (0, 0, -1)  (tip down on table, cap/stem up)
    //   tilt = PI/2 -> (cos(yaw), sin(yaw), 0)  (lying flat, tip pointing toward yaw!)
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    const uz: Vec3 = { x: sinT * cosY, y: sinT * sinY, z: -cosT };
    // Right-handed orthonormal perpendicular basis (baseX x baseY = +uz) before local spin
    const baseX: Vec3 = { x: cosT * cosY, y: cosT * sinY, z: sinT };
    const baseY: Vec3 = { x: sinY, y: -cosY, z: 0 };

    const cosS = Math.cos(spin);
    const sinS = Math.sin(spin);
    const ux: Vec3 = {
      x: baseX.x * cosS + baseY.x * sinS,
      y: baseX.y * cosS + baseY.y * sinS,
      z: baseX.z * cosS + baseY.z * sinS,
    };
    const uy: Vec3 = {
      x: -baseX.x * sinS + baseY.x * cosS,
      y: -baseX.y * sinS + baseY.y * cosS,
      z: -baseX.z * sinS + baseY.z * cosS,
    };

    // Transform all vertices to world space (table plane is z = 0)
    const count = this.baseVertices.length;
    const worldVerts: Vec3[] = new Array(count);
    let minZ = Infinity;

    for (let i = 0; i < count; i++) {
      const v = this.baseVertices[i];
      const wx = v.x * ux.x + v.y * uy.x + v.z * uz.x + offsetX;
      const wy = v.x * ux.y + v.y * uy.y + v.z * uz.y + offsetY;
      const wz = v.x * ux.z + v.y * uy.z + v.z * uz.z;
      worldVerts[i] = { x: wx, y: wy, z: wz };
      if (wz < minZ) minZ = wz;
    }

    // Lift acorn so its lowest point sits right on the table plane (z = 0) + bounce
    const liftZ = -minZ + bounceZ;
    for (let i = 0; i < count; i++) {
      worldVerts[i].z += liftZ;
    }

    // Helper: project world point (x, y, z) to 256x256 canvas coordinates
    const half = TEX_SIZE * 0.5;
    const project = (wx: number, wy: number, wz: number): { sx: number; sy: number; camZ: number } => {
      // Camera sits at (0, CAM_DIST * sin(pitch), CAM_DIST * cos(pitch)) looking at (0, 0, 0.35)
      const tz = wz - 0.35;
      const camX = wx;
      const camY = wy * COS_PITCH - tz * SIN_PITCH;
      const camZ = CAM_DIST - (wy * SIN_PITCH + tz * COS_PITCH);
      const invZ = FOCAL / Math.max(1.5, camZ);
      return {
        sx: half + camX * invZ,
        sy: half + camY * invZ,
        camZ,
      };
    };

    // 1. Draw soft projected table shadow at z = 0
    ctx.save();
    const shadowShift = 0.42;
    const shadowPtsX: number[] = [];
    const shadowPtsY: number[] = [];
    let sSumX = 0;
    let sSumY = 0;
    for (let i = 0; i < count; i += 2) {
      const wv = worldVerts[i];
      // Project along light direction onto table plane z = 0
      const shX = wv.x - (LIGHT.x / LIGHT.z) * wv.z * shadowShift;
      const shY = wv.y - (LIGHT.y / LIGHT.z) * wv.z * shadowShift;
      const sp = project(shX, shY, 0);
      shadowPtsX.push(sp.sx);
      shadowPtsY.push(sp.sy);
      sSumX += sp.sx;
      sSumY += sp.sy;
    }
    const scx = sSumX / shadowPtsX.length;
    const scy = sSumY / shadowPtsY.length;
    // Compute shadow spread along principal axes for a soft storybook oval shadow
    const capCenter = project(
      -0.45 * uz.x + offsetX - (LIGHT.x / LIGHT.z) * Math.max(0, -0.45 * uz.z + liftZ) * shadowShift,
      -0.45 * uz.y + offsetY - (LIGHT.y / LIGHT.z) * Math.max(0, -0.45 * uz.z + liftZ) * shadowShift,
      0,
    );
    const tipCenter = project(
      0.95 * uz.x + offsetX - (LIGHT.x / LIGHT.z) * Math.max(0, 0.95 * uz.z + liftZ) * shadowShift,
      0.95 * uz.y + offsetY - (LIGHT.y / LIGHT.z) * Math.max(0, 0.95 * uz.z + liftZ) * shadowShift,
      0,
    );
    const sdx = tipCenter.sx - capCenter.sx;
    const sdy = tipCenter.sy - capCenter.sy;
    const shadowAngle = Math.atan2(sdy, sdx);
    const majorR = Math.max(24, Math.hypot(sdx, sdy) * 0.62 + 16);
    const minorR = 24 + (1 - sinT) * 6;
    const shadowAlpha = Math.max(0.14, 0.28 - bounceZ * 0.4);

    ctx.translate(scx, scy);
    ctx.rotate(shadowAngle);
    const grad = ctx.createRadialGradient(0, 0, minorR * 0.2, 0, 0, majorR);
    grad.addColorStop(0, `rgba(78, 54, 41, ${shadowAlpha.toFixed(3)})`);
    grad.addColorStop(0.7, `rgba(78, 54, 41, ${(shadowAlpha * 0.55).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(78, 54, 41, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, majorR, minorR, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Project all vertices
    const projX = new Float32Array(count);
    const projY = new Float32Array(count);
    const projZ = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const wv = worldVerts[i];
      const p = project(wv.x, wv.y, wv.z);
      projX[i] = p.sx;
      projY[i] = p.sy;
      projZ[i] = p.camZ;
    }

    // View vector (from origin toward camera)
    const viewX = 0;
    const viewY = SIN_PITCH;
    const viewZ = COS_PITCH;

    // 3. Collect front-facing quads with storybook lighting
    const drawList: ProjectedFace[] = [];

    for (let f = 0; f < this.faces.length; f++) {
      const face = this.faces[f];
      const v0 = worldVerts[face.i0];
      const v1 = worldVerts[face.i1];
      const v2 = worldVerts[face.i2];
      const v3 = worldVerts[face.i3];

      // Outward face normal via cross product (v1 - v0) x (v3 - v0)
      const e1x = v1.x - v0.x;
      const e1y = v1.y - v0.y;
      const e1z = v1.z - v0.z;
      const e2x = v3.x - v0.x;
      const e2y = v3.y - v0.y;
      const e2z = v3.z - v0.z;

      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      const nLen = Math.hypot(nx, ny, nz);
      if (nLen < 1e-6) continue;
      nx /= nLen;
      ny /= nLen;
      nz /= nLen;

      // Backface culling in screen space (signed area check handles perspective cleanly)
      const p0x = projX[face.i0];
      const p0y = projY[face.i0];
      const p1x = projX[face.i1];
      const p1y = projY[face.i1];
      const p2x = projX[face.i2];
      const p2y = projY[face.i2];
      const p3x = projX[face.i3];
      const p3y = projY[face.i3];

      const ndotv = nx * viewX + ny * viewY + nz * viewZ;
      if (ndotv < -0.15) continue;

      const avgDepth = (projZ[face.i0] + projZ[face.i1] + projZ[face.i2] + projZ[face.i3]) * 0.25;

      // Diffuse + warm ambient + specular + storybook dark-brown contour rim
      const ndotl = Math.max(0, nx * LIGHT.x + ny * LIGHT.y + nz * LIGHT.z);
      const hx = LIGHT.x + viewX;
      const hy = LIGHT.y + viewY;
      const hz = LIGHT.z + viewZ;
      const hLen = Math.hypot(hx, hy, hz) || 1;
      const ndoth = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen);

      let r = 200;
      let g = 130;
      let b = 68;
      let spec = 0;

      if (face.mat === 'stem') {
        r = 132;
        g = 88;
        b = 56;
      } else if (face.mat === 'cap') {
        // Cozy cinnamon-brown woven diamond crosshatch acorn-cap texture
        const checker = (face.ring + face.seg) % 2 === 0;
        r = checker ? 182 : 146;
        g = checker ? 132 : 98;
        b = checker ? 88 : 62;
      } else if (face.mat === 'rim') {
        const wave = face.seg % 2 === 0 ? 12 : -8;
        r = 172 + wave;
        g = 122 + wave;
        b = 78 + wave;
      } else if (face.mat === 'nut') {
        // Warm golden honey-caramel chestnut with subtle vertical grain so spin reads clearly
        const grain = Math.sin((face.seg / RADIAL_SEGMENTS) * Math.PI * 8) * 11;
        r = 236 + grain;
        g = 166 + grain * 0.7;
        b = 92 + grain * 0.4;
        spec = Math.pow(ndoth, 16) * 0.78;
      } else if (face.mat === 'tip') {
        // Distinct toasted brown pointed tip nub so the pointing direction is unmistakable
        r = 126;
        g = 78;
        b = 44;
        spec = Math.pow(ndoth, 14) * 0.28;
      }

      // Warm storybook pastel lighting mix (bright soft ambient + warm key)
      const shade = 0.58 + 0.50 * ndotl;
      // Subtle storybook ink-contour darkening near the silhouette edge
      const rimEdge = ndotv < 0.24 ? 0.78 + (ndotv / 0.24) * 0.22 : 1.0;

      const fr = Math.min(255, Math.max(0, Math.round((r * shade + 255 * spec) * rimEdge)));
      const fg = Math.min(255, Math.max(0, Math.round((g * shade + 246 * spec) * rimEdge)));
      const fb = Math.min(255, Math.max(0, Math.round((b * shade + 220 * spec) * rimEdge)));

      drawList.push({
        p0x,
        p0y,
        p1x,
        p1y,
        p2x,
        p2y,
        p3x,
        p3y,
        depth: avgDepth,
        fill: `rgb(${fr},${fg},${fb})`,
      });
    }

    // Painter's algorithm: farthest first
    drawList.sort((a, b) => b.depth - a.depth);

    ctx.lineJoin = 'round';
    for (let i = 0; i < drawList.length; i++) {
      const q = drawList[i];
      ctx.beginPath();
      ctx.moveTo(q.p0x, q.p0y);
      ctx.lineTo(q.p1x, q.p1y);
      ctx.lineTo(q.p2x, q.p2y);
      ctx.lineTo(q.p3x, q.p3y);
      ctx.closePath();
      ctx.fillStyle = q.fill;
      ctx.fill();
      // Tiny matching stroke eliminates sub-pixel gaps between adjacent quads
      ctx.strokeStyle = q.fill;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    this.canvasTex.refresh();
  }

  public destroy(): void {
    this.active = false;
    this.callbacks = null;
    this.container.destroy(true);
  }
}
