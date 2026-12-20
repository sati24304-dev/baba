(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-0vPp87/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-0vPp87/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser5 = __toESM(require_phaser_global_shim());

  // src/config.ts
  var FONT_FAMILY = '"Hiragino Maru Gothic ProN", "Yu Gothic", "Meiryo", "Rounded Mplus 1c", sans-serif';
  var PALETTE = {
    woodBg: 14202508,
    cream: 16775404,
    creamHex: "#fff8ec",
    parchment: 16247765,
    parchmentHex: "#f7ebd5",
    brownInk: 5125673,
    brownInkHex: "#4e3629",
    softBrown: 8149572,
    softBrownHex: "#7c5a44",
    sage: 9022084,
    sageHex: "#89aa84",
    sageDark: 6061400,
    coral: 15107182,
    coralHex: "#e6846e",
    coralHover: 15767169,
    honey: 15250781,
    honeyHex: "#e8b55d",
    lavender: 9334712,
    lavenderHex: "#8e6fb8",
    sweatBlue: 8177397
  };
  var ANIMALS = {
    rabbit: {
      id: "rabbit",
      name: "\u3046\u3055\u307F",
      species: "\u30A6\u30B5\u30AE",
      spriteKey: "char_rabbit",
      spritePath: "assets/sprites/char_rabbit_4x1.png",
      frameWidth: 256,
      frameHeight: 256,
      opaqueHeightPx: 247,
      accentColor: 15240068,
      accentHex: "#e88b84",
      bgTintHex: "#fff0ed",
      tagline: "\u3084\u3055\u3057\u3044\u68EE\u306E\u3046\u3055\u304E"
    },
    bear: {
      id: "bear",
      name: "\u304F\u307E\u5409",
      species: "\u30AF\u30DE",
      spriteKey: "char_bear",
      spritePath: "assets/sprites/char_bear_4x1.png",
      frameWidth: 256,
      frameHeight: 256,
      opaqueHeightPx: 244,
      accentColor: 8169080,
      accentHex: "#7ca678",
      bgTintHex: "#eef6eb",
      tagline: "\u306E\u3093\u3073\u308A\u529B\u3082\u3061"
    },
    fox: {
      id: "fox",
      name: "\u3053\u3093\u305F",
      species: "\u30AD\u30C4\u30CD",
      spriteKey: "char_fox",
      spritePath: "assets/sprites/char_fox_4x1.png",
      frameWidth: 512,
      frameHeight: 512,
      opaqueHeightPx: 252,
      accentColor: 15046490,
      accentHex: "#e5975a",
      bgTintHex: "#fff4e6",
      tagline: "\u3061\u3087\u3063\u3074\u308A\u7B56\u58EB"
    },
    squirrel: {
      id: "squirrel",
      name: "\u308A\u3059\u3051",
      species: "\u30EA\u30B9",
      spriteKey: "char_squirrel",
      spritePath: "assets/sprites/char_squirrel_4x1.png",
      frameWidth: 256,
      frameHeight: 256,
      opaqueHeightPx: 246,
      accentColor: 12749401,
      accentHex: "#c28a59",
      bgTintHex: "#faf0e4",
      tagline: "\u5143\u6C17\u3044\u3063\u3071\u3044\u306E\u6728\u767B\u308A"
    }
  };
  var ANIMAL_LIST = ["rabbit", "bear", "fox", "squirrel"];
  var CARD_SUITS = [
    { id: "spade", symbol: "\u2660", colorHex: "#2f2928", isRed: false, labelJa: "\u30B9\u30DA\u30FC\u30C9" },
    { id: "heart", symbol: "\u2665", colorHex: "#d43f48", isRed: true, labelJa: "\u30CF\u30FC\u30C8" },
    { id: "diamond", symbol: "\u2666", colorHex: "#d43f48", isRed: true, labelJa: "\u30C0\u30A4\u30E4" },
    { id: "club", symbol: "\u2663", colorHex: "#2f2928", isRed: false, labelJa: "\u30AF\u30E9\u30D6" }
  ];
  var CARD_SPECIES = [
    { rank: 1, rankLabel: "A", frameIndex: 0, name: "\u30CF\u30EA\u30CD\u30BA\u30DF", borderColor: "#c9936b", pastelBg: "#fdf4eb" },
    { rank: 2, rankLabel: "2", frameIndex: 1, name: "\u30D5\u30AF\u30ED\u30A6", borderColor: "#a68265", pastelBg: "#f9f2ea" },
    { rank: 3, rankLabel: "3", frameIndex: 2, name: "\u30D0\u30F3\u30D3", borderColor: "#d99a6c", pastelBg: "#fef5ec" },
    { rank: 4, rankLabel: "4", frameIndex: 3, name: "\u30BF\u30CC\u30AD", borderColor: "#9c7d63", pastelBg: "#f6f0e8" },
    { rank: 5, rankLabel: "5", frameIndex: 4, name: "\u30AB\u30A8\u30EB", borderColor: "#7eb376", pastelBg: "#eff8ed" },
    { rank: 6, rankLabel: "6", frameIndex: 5, name: "\u30D2\u30E8\u30B3", borderColor: "#e0b853", pastelBg: "#fefae8" },
    { rank: 7, rankLabel: "7", frameIndex: 6, name: "\u30DF\u30B1\u30CD\u30B3", borderColor: "#d98f73", pastelBg: "#fdf2ed" },
    { rank: 8, rankLabel: "8", frameIndex: 7, name: "\u30B7\u30D0\u30A4\u30CC", borderColor: "#d9a162", pastelBg: "#fef6ea" },
    { rank: 9, rankLabel: "9", frameIndex: 8, name: "\u30A2\u30D2\u30EB", borderColor: "#e0b04e", pastelBg: "#fef8e6" },
    { rank: 10, rankLabel: "10", frameIndex: 9, name: "\u30B3\u30A2\u30E9", borderColor: "#8e9ea8", pastelBg: "#f1f5f7" },
    { rank: 11, rankLabel: "J", frameIndex: 10, name: "\u30AB\u30EF\u30A6\u30BD", borderColor: "#b58d72", pastelBg: "#f9f2ec" },
    { rank: 12, rankLabel: "Q", frameIndex: 11, name: "\u30CD\u30BA\u30DF", borderColor: "#b89684", pastelBg: "#faf3ef" },
    { rank: 13, rankLabel: "K", frameIndex: -1, name: "\u30E9\u30A4\u30AA\u30F3", borderColor: "#d99a45", pastelBg: "#fef6e4" }
  ];
  var DEFAULT_STATS = {
    gamesPlayed: 0,
    wins: 0,
    jokerLosses: 0,
    bestRank: null
  };
  var STORAGE_KEY_STATS = "moripachi_stats_v1";

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio.ts
  var TRACKS = {
    bgm: "assets/audio/bgm_forest.mp3",
    draw: "assets/audio/sfx_draw.wav",
    tick: "assets/audio/sfx_tick.wav",
    click: "assets/audio/sfx_click.wav",
    pair: "assets/audio/sfx_pair.wav",
    shuffle: "assets/audio/sfx_shuffle.wav",
    joker: "assets/audio/sfx_joker.wav",
    agari: "assets/audio/sfx_agari.wav",
    fanfare: "assets/audio/sfx_fanfare.wav",
    acornSpin: "assets/audio/sfx_acorn_spin.wav",
    acornClack: "assets/audio/sfx_acorn_clack.wav"
  };
  var GameAudio = class {
    mgr = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.78,
      muteStorageKey: "moripachi_mute_v1",
      defaultSfxMinGapMs: 40
    });
    loaded = false;
    bgmStarted = false;
    duckTimer = null;
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load(TRACKS);
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.mgr.unlock();
      this.mgr.playSfx(key, opts);
    }
    playJokerShock() {
      this.mgr.unlock();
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
      this.mgr.playSfx("joker", { volume: 0.95 });
    }
    toggleMute() {
      this.mgr.unlock();
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/cardTextures.ts
  var CARD_SHEET_KEY = "cards_sheet";
  var CARD_TEX_SIZE = 256;
  var CARD_ATLAS_COLS = 8;
  var CARD_ATLAS_SIZE = CARD_TEX_SIZE * CARD_ATLAS_COLS;
  var CARD_RECT = { x: 38, y: 4, w: 180, h: 248, radius: 18 };
  var CARD_FRAME_BACK = "back";
  var CARD_FRAME_JOKER = "joker";
  function cardFaceFrame(suit, rank) {
    return `face_${suit}_${rank}`;
  }
  function roundRectPath(ctx, x, y, w, h, r) {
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
  function bakeCardTextures(scene) {
    if (!scene.textures.exists(CARD_SHEET_KEY)) {
      const tex = scene.textures.createCanvas(CARD_SHEET_KEY, CARD_ATLAS_SIZE, CARD_ATLAS_SIZE);
      if (tex) {
        const ctx = tex.getContext();
        ctx.clearRect(0, 0, CARD_ATLAS_SIZE, CARD_ATLAS_SIZE);
        const { x, y, w, h, radius } = CARD_RECT;
        {
          const ox = 0;
          const oy = 0;
          const srcImg = scene.textures.get("raw_card_back").getSourceImage();
          ctx.save();
          ctx.translate(ox, oy);
          ctx.save();
          roundRectPath(ctx, x, y, w, h, radius);
          ctx.clip();
          ctx.fillStyle = "#f8f2e4";
          ctx.fillRect(x, y, w, h);
          ctx.drawImage(srcImg, 11, 168, 233, 339, x + 2, y + 2, w - 4, h - 4);
          ctx.restore();
          roundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, radius);
          ctx.strokeStyle = "#5a4132";
          ctx.lineWidth = 3.5;
          ctx.stroke();
          ctx.restore();
          tex.add(CARD_FRAME_BACK, 0, ox, oy, CARD_TEX_SIZE, CARD_TEX_SIZE);
        }
        const animalsImg = scene.textures.get("raw_card_animals").getSourceImage();
        const lionImg = scene.textures.get("raw_card_lion").getSourceImage();
        let cellIdx = 1;
        for (const suit of CARD_SUITS) {
          for (const species of CARD_SPECIES) {
            const ox = cellIdx % CARD_ATLAS_COLS * CARD_TEX_SIZE;
            const oy = Math.floor(cellIdx / CARD_ATLAS_COLS) * CARD_TEX_SIZE;
            cellIdx++;
            ctx.save();
            ctx.translate(ox, oy);
            roundRectPath(ctx, x, y, w, h, radius);
            ctx.fillStyle = "#fffaf0";
            ctx.fill();
            roundRectPath(ctx, x + 9, y + 9, w - 18, h - 18, radius - 6);
            ctx.fillStyle = species.pastelBg;
            ctx.fill();
            ctx.strokeStyle = suit.isRed ? "#dfa3a0" : species.borderColor;
            ctx.lineWidth = 2.8;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + w / 2, y + 122, 48, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
            ctx.fill();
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
            const rankFontSize = species.rankLabel.length > 1 ? 23 : 27;
            ctx.fillStyle = suit.colorHex;
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.font = `900 ${rankFontSize}px ${FONT_FAMILY}`;
            ctx.fillText(species.rankLabel, x + 28, y + 14);
            ctx.font = `900 22px ${FONT_FAMILY}`;
            ctx.fillText(suit.symbol, x + 28, y + 42);
            ctx.save();
            ctx.globalAlpha = 0.85;
            ctx.font = `900 19px ${FONT_FAMILY}`;
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.fillText(suit.symbol, x + w - 25, y + 17);
            ctx.restore();
            ctx.save();
            ctx.translate(x + w - 28, y + h - 14);
            ctx.rotate(Math.PI);
            ctx.fillStyle = suit.colorHex;
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.font = `900 ${rankFontSize}px ${FONT_FAMILY}`;
            ctx.fillText(species.rankLabel, 0, 0);
            ctx.font = `900 22px ${FONT_FAMILY}`;
            ctx.fillText(suit.symbol, 0, 28);
            ctx.restore();
            ctx.fillStyle = "#5a4132";
            ctx.font = `700 14px ${FONT_FAMILY}`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(species.name, x + w / 2 - 4, y + 190);
            roundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, radius);
            ctx.strokeStyle = "#5a4132";
            ctx.lineWidth = 3.5;
            ctx.stroke();
            ctx.restore();
            tex.add(cardFaceFrame(suit.id, species.rank), 0, ox, oy, CARD_TEX_SIZE, CARD_TEX_SIZE);
          }
        }
        {
          const ox = cellIdx % CARD_ATLAS_COLS * CARD_TEX_SIZE;
          const oy = Math.floor(cellIdx / CARD_ATLAS_COLS) * CARD_TEX_SIZE;
          const jokerImg = scene.textures.get("raw_card_joker").getSourceImage();
          ctx.save();
          ctx.translate(ox, oy);
          roundRectPath(ctx, x, y, w, h, radius);
          const grad = ctx.createLinearGradient(x, y, x, y + h);
          grad.addColorStop(0, "#f3e8ff");
          grad.addColorStop(1, "#e4d2f8");
          ctx.fillStyle = grad;
          ctx.fill();
          roundRectPath(ctx, x + 9, y + 9, w - 18, h - 18, radius - 6);
          ctx.strokeStyle = "#7e5ba6";
          ctx.lineWidth = 3.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x + w / 2, y + h * 0.5, 58, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 250, 235, 0.85)";
          ctx.fill();
          ctx.drawImage(jokerImg, 44, 40, 168, 212, x + 26, y + 48, 128, 150);
          ctx.fillStyle = "#5c3485";
          ctx.font = `900 22px ${FONT_FAMILY}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText("\u2605 \u30D0\u30D0 \u2605", x + w / 2, y + 18);
          ctx.font = `800 17px ${FONT_FAMILY}`;
          ctx.textBaseline = "bottom";
          ctx.fillText("JOKER", x + w / 2, y + h - 16);
          roundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, radius);
          ctx.strokeStyle = "#4c3266";
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.restore();
          tex.add(CARD_FRAME_JOKER, 0, ox, oy, CARD_TEX_SIZE, CARD_TEX_SIZE);
        }
        tex.refresh();
      }
    }
    if (!scene.textures.exists("ui_sweat_drop")) {
      const tex = scene.textures.createCanvas("ui_sweat_drop", 64, 64);
      if (tex) {
        const ctx = tex.getContext();
        ctx.clearRect(0, 0, 64, 64);
        ctx.beginPath();
        ctx.moveTo(32, 6);
        ctx.bezierCurveTo(48, 28, 52, 42, 32, 56);
        ctx.bezierCurveTo(12, 42, 16, 28, 32, 6);
        ctx.closePath();
        const grad = ctx.createLinearGradient(32, 6, 32, 56);
        grad.addColorStop(0, "#c8ecff");
        grad.addColorStop(1, "#58b4eb");
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = "#386f94";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(26, 34, 4, 8, -0.25, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fill();
        tex.refresh();
      }
    }
    if (!scene.textures.exists("ui_sparkle")) {
      const tex = scene.textures.createCanvas("ui_sparkle", 64, 64);
      if (tex) {
        const ctx = tex.getContext();
        ctx.clearRect(0, 0, 64, 64);
        ctx.translate(32, 32);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const r = i % 2 === 0 ? 26 : 10;
          const a = i * Math.PI / 4;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fillStyle = "#fff5b8";
        ctx.fill();
        ctx.strokeStyle = "#e0a943";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        tex.refresh();
      }
    }
  }

  // src/storage.ts
  var cachedStats = { ...DEFAULT_STATS };
  function getCachedStats() {
    return cachedStats;
  }
  async function hydrateStats() {
    try {
      const raw = await loadState(STORAGE_KEY_STATS, DEFAULT_STATS);
      cachedStats = {
        gamesPlayed: Number.isFinite(raw?.gamesPlayed) ? Number(raw.gamesPlayed) : 0,
        wins: Number.isFinite(raw?.wins) ? Number(raw.wins) : 0,
        jokerLosses: Number.isFinite(raw?.jokerLosses) ? Number(raw.jokerLosses) : 0,
        bestRank: raw?.bestRank !== null && raw?.bestRank !== void 0 && Number.isFinite(raw.bestRank) ? Number(raw.bestRank) : null
      };
    } catch {
      cachedStats = { ...DEFAULT_STATS };
    }
    return cachedStats;
  }
  async function recordMatchResult(playerRank) {
    const next = {
      gamesPlayed: cachedStats.gamesPlayed + 1,
      wins: cachedStats.wins + (playerRank === 1 ? 1 : 0),
      jokerLosses: cachedStats.jokerLosses + (playerRank === 4 ? 1 : 0),
      bestRank: cachedStats.bestRank === null ? playerRank : Math.min(cachedStats.bestRank, playerRank)
    };
    cachedStats = next;
    try {
      await saveState(STORAGE_KEY_STATS, next);
    } catch {
    }
    return next;
  }

  // src/scenes/BootScene.ts
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super("BootScene");
    }
    preload() {
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor(PALETTE.woodBg);
      const loadingText = this.add.text(width / 2, height / 2, "\u3082\u308A\u30D1\u30C1\u30D0\u30D0\u629C\u304D\n\u3058\u3085\u3093\u3073\u3061\u3085\u3046...", {
        fontFamily: FONT_FAMILY,
        fontSize: "26px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex,
        align: "center"
      }).setOrigin(0.5);
      this.load.on("complete", () => {
        loadingText.destroy();
      });
      this.load.image("bg_forest_table", "assets/backgrounds/forest_table.png");
      for (const id of ANIMAL_LIST) {
        const meta = ANIMALS[id];
        this.load.spritesheet(meta.spriteKey, meta.spritePath, {
          frameWidth: meta.frameWidth,
          frameHeight: meta.frameHeight
        });
      }
      this.load.image("raw_card_back", "assets/sprites/card_back.png");
      this.load.image("raw_card_animals", "assets/sprites/card_animals_4x4.png");
      this.load.image("raw_card_lion", "assets/sprites/card_lion.png");
      this.load.image("raw_card_joker", "assets/sprites/card_joker.png");
    }
    async create() {
      bakeCardTextures(this);
      await Promise.all([gameAudio.preload().catch(() => {
      }), hydrateStats()]);
      this.scene.start("TitleScene");
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

  // src/acornSpinner.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());
  var ACORN_TEX_KEY = "acorn_3d_canvas";
  var TEX_SIZE = 256;
  var SEAT_TARGET_ANGLE = {
    0: Math.PI * 0.5,
    1: Math.PI,
    2: -Math.PI * 0.5,
    3: 0
  };
  var ACORN_PROFILE = [
    { s: -1.36, r: 0.06, mat: "stem", curveX: 0.16 },
    { s: -1.24, r: 0.085, mat: "stem", curveX: 0.09 },
    { s: -1.08, r: 0.11, mat: "stem", curveX: 0.03 },
    { s: -0.94, r: 0.15, mat: "stem", curveX: 0 },
    { s: -0.9, r: 0.34, mat: "cap" },
    { s: -0.8, r: 0.54, mat: "cap" },
    { s: -0.66, r: 0.68, mat: "cap" },
    { s: -0.48, r: 0.76, mat: "cap" },
    { s: -0.3, r: 0.79, mat: "rim" },
    { s: -0.22, r: 0.73, mat: "rim" },
    { s: -0.22, r: 0.64, mat: "nut" },
    { s: -0.14, r: 0.67, mat: "nut" },
    { s: 0.06, r: 0.68, mat: "nut" },
    { s: 0.28, r: 0.65, mat: "nut" },
    { s: 0.5, r: 0.56, mat: "nut" },
    { s: 0.7, r: 0.43, mat: "nut" },
    { s: 0.86, r: 0.27, mat: "nut" },
    { s: 0.98, r: 0.15, mat: "tip" },
    { s: 1.1, r: 0.065, mat: "tip" },
    { s: 1.24, r: 8e-3, mat: "tip" }
  ];
  var RADIAL_SEGMENTS = 20;
  var CAM_PITCH = 34 * Math.PI / 180;
  var COS_PITCH = Math.cos(CAM_PITCH);
  var SIN_PITCH = Math.sin(CAM_PITCH);
  var CAM_DIST = 6.8;
  var FOCAL = 275;
  var LIGHT_RAW = { x: -0.48, y: -0.52, z: 0.71 };
  var LIGHT_LEN = Math.hypot(LIGHT_RAW.x, LIGHT_RAW.y, LIGHT_RAW.z);
  var LIGHT = {
    x: LIGHT_RAW.x / LIGHT_LEN,
    y: LIGHT_RAW.y / LIGHT_LEN,
    z: LIGHT_RAW.z / LIGHT_LEN
  };
  var AcornSpinner = class {
    scene;
    baseVertices = [];
    faces = [];
    canvasTex;
    ctx;
    container;
    coasterGfx;
    pointerGfx;
    sprite;
    active = false;
    elapsed = 0;
    winnerSeat = 0;
    startYaw = 0;
    targetYaw = 0;
    landedFired = false;
    completeFired = false;
    callbacks = null;
    baseScale = 1;
    centerX = 0;
    centerY = 0;
    // Timing constants (seconds): snappy ~2.55s total
    T_POP = 0.18;
    T_LAND = 1.62;
    T_HOLD_END = 2.38;
    T_FADE_END = 2.62;
    constructor(scene) {
      this.scene = scene;
      this.buildAcornMesh();
      this.ensureCanvasTexture();
      this.container = scene.add.container(0, 0).setDepth(220).setVisible(false);
      this.coasterGfx = scene.add.graphics();
      this.pointerGfx = scene.add.graphics();
      this.sprite = scene.add.image(0, 0, ACORN_TEX_KEY).setOrigin(0.5);
      this.container.add([this.coasterGfx, this.pointerGfx, this.sprite]);
    }
    buildAcornMesh() {
      const ringCount = ACORN_PROFILE.length;
      for (let r = 0; r < ringCount; r++) {
        const prof = ACORN_PROFILE[r];
        const cx = prof.curveX ?? 0;
        for (let s = 0; s < RADIAL_SEGMENTS; s++) {
          const a = s / RADIAL_SEGMENTS * Math.PI * 2;
          this.baseVertices.push({
            x: Math.cos(a) * prof.r + cx,
            y: Math.sin(a) * prof.r,
            z: prof.s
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
            seg: s
          });
        }
      }
    }
    ensureCanvasTexture() {
      if (this.scene.textures.exists(ACORN_TEX_KEY)) {
        this.canvasTex = this.scene.textures.get(ACORN_TEX_KEY);
      } else {
        const created = this.scene.textures.createCanvas(ACORN_TEX_KEY, TEX_SIZE, TEX_SIZE);
        if (!created) {
          throw new Error("Failed to create acorn 3D canvas texture");
        }
        this.canvasTex = created;
      }
      this.ctx = this.canvasTex.getContext();
    }
    setLayout(centerX, centerY, minDim) {
      this.centerX = centerX;
      this.centerY = centerY;
      this.baseScale = import_phaser2.default.Math.Clamp(minDim / 640, 0.62, 1.15);
      this.container.setPosition(centerX, centerY);
      this.redrawCoaster();
      if (this.active) {
        this.redrawPointerGlow(this.elapsed);
      }
    }
    redrawCoaster() {
      const r = 92 * this.baseScale;
      this.coasterGfx.clear();
      this.coasterGfx.fillStyle(5125673, 0.2);
      this.coasterGfx.fillCircle(0, 5 * this.baseScale, r + 4 * this.baseScale);
      this.coasterGfx.fillStyle(PALETTE.cream, 0.97);
      this.coasterGfx.fillCircle(0, 0, r);
      this.coasterGfx.lineStyle(3 * this.baseScale, PALETTE.softBrown, 0.55);
      this.coasterGfx.strokeCircle(0, 0, r - 6 * this.baseScale);
      this.coasterGfx.lineStyle(2.5 * this.baseScale, PALETTE.brownInk, 0.85);
      this.coasterGfx.strokeCircle(0, 0, r);
      this.coasterGfx.fillStyle(PALETTE.softBrown, 0.45);
      const tickR = r - 13 * this.baseScale;
      const angles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
      for (const a of angles) {
        this.coasterGfx.fillCircle(Math.cos(a) * tickR, Math.sin(a) * tickR, 3.2 * this.baseScale);
      }
    }
    redrawPointerGlow(t) {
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
      this.pointerGfx.fillStyle(PALETTE.honey, 0.35 * pulse);
      this.pointerGfx.fillCircle(cosA * (dist + 8 * this.baseScale), sinA * (dist + 8 * this.baseScale), 20 * this.baseScale);
      this.pointerGfx.fillStyle(PALETTE.coral, 0.95 * pulse);
      this.pointerGfx.fillTriangle(
        tipX,
        tipY,
        baseX + perpX * halfW,
        baseY + perpY * halfW,
        baseX - perpX * halfW,
        baseY - perpY * halfW
      );
      this.pointerGfx.lineStyle(2.5 * this.baseScale, PALETTE.cream, 0.95);
      this.pointerGfx.strokeTriangle(
        tipX,
        tipY,
        baseX + perpX * halfW,
        baseY + perpY * halfW,
        baseX - perpX * halfW,
        baseY - perpY * halfW
      );
    }
    start(winnerSeat, callbacks) {
      this.winnerSeat = winnerSeat;
      this.callbacks = callbacks;
      this.active = true;
      this.elapsed = 0;
      this.landedFired = false;
      this.completeFired = false;
      const goal = SEAT_TARGET_ANGLE[winnerSeat];
      const extraRevs = Math.PI * 2 * 3;
      this.startYaw = goal - extraRevs - (0.6 + Math.random() * 1.4);
      this.targetYaw = goal;
      this.container.setPosition(this.centerX, this.centerY);
      this.container.setVisible(true).setAlpha(1).setScale(0.25);
      this.pointerGfx.clear();
      this.redrawCoaster();
      gameAudio.playSfx("acornSpin", { volume: 0.72 });
      this.renderAtTime(0);
    }
    isActive() {
      return this.active;
    }
    update(deltaMs) {
      if (!this.active) return;
      const dt = Math.min(deltaMs, 50) / 1e3;
      this.elapsed += dt;
      const t = this.elapsed;
      if (t < this.T_POP) {
        const p = t / this.T_POP;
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
      if (!this.landedFired && t >= this.T_LAND) {
        this.landedFired = true;
        gameAudio.playSfx("acornClack", { volume: 0.92 });
        this.callbacks?.onLanded(this.winnerSeat);
      }
      this.renderAtTime(t);
      this.redrawPointerGlow(t);
    }
    renderAtTime(t) {
      const restTilt = Math.PI * 0.5 - 0.06;
      let yaw;
      let tilt;
      let spin;
      let bounceZ = 0;
      let wobbleR = 0;
      if (t < this.T_LAND) {
        const u = import_phaser2.default.Math.Clamp(t / this.T_LAND, 0, 1);
        const yawEase = 1 - Math.pow(1 - u, 3);
        yaw = this.startYaw + (this.targetYaw - this.startYaw) * yawEase;
        if (u < 0.72) {
          const w = u / 0.72;
          tilt = 0.08 + 0.44 * w * w;
          wobbleR = 0.18 * w;
        } else {
          const f = (u - 0.72) / 0.28;
          tilt = 0.52 + (restTilt - 0.52) * (f * f);
          wobbleR = 0.18 * (1 - f);
        }
        spin = 34 * (u - 0.42 * u * u);
      } else {
        const after = t - this.T_LAND;
        yaw = this.targetYaw;
        spin = 34 * (1 - 0.42);
        wobbleR = 0;
        if (after < 0.26) {
          const b1 = after < 0.12 ? Math.sin(after / 0.12 * Math.PI) : 0;
          const b2 = after >= 0.12 && after < 0.21 ? Math.sin((after - 0.12) / 0.09 * Math.PI) * 0.35 : 0;
          bounceZ = b1 * 0.18 + b2 * 0.18;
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
    renderAcorn3D(yaw, tilt, spin, offsetX, offsetY, bounceZ) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const uz = { x: sinT * cosY, y: sinT * sinY, z: -cosT };
      const baseX = { x: cosT * cosY, y: cosT * sinY, z: sinT };
      const baseY = { x: sinY, y: -cosY, z: 0 };
      const cosS = Math.cos(spin);
      const sinS = Math.sin(spin);
      const ux = {
        x: baseX.x * cosS + baseY.x * sinS,
        y: baseX.y * cosS + baseY.y * sinS,
        z: baseX.z * cosS + baseY.z * sinS
      };
      const uy = {
        x: -baseX.x * sinS + baseY.x * cosS,
        y: -baseX.y * sinS + baseY.y * cosS,
        z: -baseX.z * sinS + baseY.z * cosS
      };
      const count = this.baseVertices.length;
      const worldVerts = new Array(count);
      let minZ = Infinity;
      for (let i = 0; i < count; i++) {
        const v = this.baseVertices[i];
        const wx = v.x * ux.x + v.y * uy.x + v.z * uz.x + offsetX;
        const wy = v.x * ux.y + v.y * uy.y + v.z * uz.y + offsetY;
        const wz = v.x * ux.z + v.y * uy.z + v.z * uz.z;
        worldVerts[i] = { x: wx, y: wy, z: wz };
        if (wz < minZ) minZ = wz;
      }
      const liftZ = -minZ + bounceZ;
      for (let i = 0; i < count; i++) {
        worldVerts[i].z += liftZ;
      }
      const half = TEX_SIZE * 0.5;
      const project = (wx, wy, wz) => {
        const tz = wz - 0.35;
        const camX = wx;
        const camY = wy * COS_PITCH - tz * SIN_PITCH;
        const camZ = CAM_DIST - (wy * SIN_PITCH + tz * COS_PITCH);
        const invZ = FOCAL / Math.max(1.5, camZ);
        return {
          sx: half + camX * invZ,
          sy: half + camY * invZ,
          camZ
        };
      };
      ctx.save();
      const shadowShift = 0.42;
      const shadowPtsX = [];
      const shadowPtsY = [];
      let sSumX = 0;
      let sSumY = 0;
      for (let i = 0; i < count; i += 2) {
        const wv = worldVerts[i];
        const shX = wv.x - LIGHT.x / LIGHT.z * wv.z * shadowShift;
        const shY = wv.y - LIGHT.y / LIGHT.z * wv.z * shadowShift;
        const sp = project(shX, shY, 0);
        shadowPtsX.push(sp.sx);
        shadowPtsY.push(sp.sy);
        sSumX += sp.sx;
        sSumY += sp.sy;
      }
      const scx = sSumX / shadowPtsX.length;
      const scy = sSumY / shadowPtsY.length;
      const capCenter = project(
        -0.45 * uz.x + offsetX - LIGHT.x / LIGHT.z * Math.max(0, -0.45 * uz.z + liftZ) * shadowShift,
        -0.45 * uz.y + offsetY - LIGHT.y / LIGHT.z * Math.max(0, -0.45 * uz.z + liftZ) * shadowShift,
        0
      );
      const tipCenter = project(
        0.95 * uz.x + offsetX - LIGHT.x / LIGHT.z * Math.max(0, 0.95 * uz.z + liftZ) * shadowShift,
        0.95 * uz.y + offsetY - LIGHT.y / LIGHT.z * Math.max(0, 0.95 * uz.z + liftZ) * shadowShift,
        0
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
      grad.addColorStop(1, "rgba(78, 54, 41, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, majorR, minorR, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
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
      const viewX = 0;
      const viewY = SIN_PITCH;
      const viewZ = COS_PITCH;
      const drawList = [];
      for (let f = 0; f < this.faces.length; f++) {
        const face = this.faces[f];
        const v0 = worldVerts[face.i0];
        const v1 = worldVerts[face.i1];
        const v2 = worldVerts[face.i2];
        const v3 = worldVerts[face.i3];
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
        if (face.mat === "stem") {
          r = 132;
          g = 88;
          b = 56;
        } else if (face.mat === "cap") {
          const checker = (face.ring + face.seg) % 2 === 0;
          r = checker ? 182 : 146;
          g = checker ? 132 : 98;
          b = checker ? 88 : 62;
        } else if (face.mat === "rim") {
          const wave = face.seg % 2 === 0 ? 12 : -8;
          r = 172 + wave;
          g = 122 + wave;
          b = 78 + wave;
        } else if (face.mat === "nut") {
          const grain = Math.sin(face.seg / RADIAL_SEGMENTS * Math.PI * 8) * 11;
          r = 236 + grain;
          g = 166 + grain * 0.7;
          b = 92 + grain * 0.4;
          spec = Math.pow(ndoth, 16) * 0.78;
        } else if (face.mat === "tip") {
          r = 126;
          g = 78;
          b = 44;
          spec = Math.pow(ndoth, 14) * 0.28;
        }
        const shade = 0.58 + 0.5 * ndotl;
        const rimEdge = ndotv < 0.24 ? 0.78 + ndotv / 0.24 * 0.22 : 1;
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
          fill: `rgb(${fr},${fg},${fb})`
        });
      }
      drawList.sort((a, b) => b.depth - a.depth);
      ctx.lineJoin = "round";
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
        ctx.strokeStyle = q.fill;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
      this.canvasTex.refresh();
    }
    destroy() {
      this.active = false;
      this.callbacks = null;
      this.container.destroy(true);
    }
  };

  // src/deck.ts
  function shuffleArray(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }
  function createDeck() {
    const cards = [];
    for (const suit of CARD_SUITS) {
      for (const species of CARD_SPECIES) {
        cards.push({
          id: `c_${suit.id}_${species.rank}`,
          suit: suit.id,
          suitSymbol: suit.symbol,
          rank: species.rank,
          rankLabel: species.rankLabel,
          isJoker: false,
          animalName: species.name,
          textureKey: cardFaceFrame(suit.id, species.rank)
        });
      }
    }
    cards.push({
      id: "c_joker",
      suit: null,
      suitSymbol: "",
      rank: 0,
      rankLabel: "JOKER",
      isJoker: true,
      animalName: "\u30D0\u30D0",
      textureKey: CARD_FRAME_JOKER
    });
    return shuffleArray(cards);
  }
  function dealDeckToFour(deck) {
    const hands = [[], [], [], []];
    for (let i = 0; i < deck.length; i++) {
      hands[i % 4].push(deck[i]);
    }
    return hands;
  }
  function extractPairs(hand) {
    const byRank = /* @__PURE__ */ new Map();
    const remaining = [];
    const pairs = [];
    for (const card of hand) {
      if (card.isJoker) {
        remaining.push(card);
        continue;
      }
      const list = byRank.get(card.rank) ?? [];
      list.push(card);
      byRank.set(card.rank, list);
    }
    for (const [, list] of byRank) {
      while (list.length >= 2) {
        const a = list.shift();
        const b = list.shift();
        pairs.push([a, b]);
      }
      if (list.length === 1) {
        remaining.push(list[0]);
      }
    }
    return { pairs, remaining: shuffleArray(remaining) };
  }
  function findPairIndex(hand, drawnCard) {
    if (drawnCard.isJoker) return -1;
    return hand.findIndex((c) => !c.isJoker && c.rank === drawnCard.rank);
  }
  function getNextActiveSeat(players, fromSeat) {
    for (let offset = 1; offset <= 3; offset++) {
      const candidate = (fromSeat + offset) % 4;
      const p = players[candidate];
      if (p && p.finishedRank === null && p.hand.length > 0) {
        return candidate;
      }
    }
    return null;
  }
  function countActivePlayers(players) {
    return players.filter((p) => p.finishedRank === null && p.hand.length > 0).length;
  }

  // src/scenes/GameScene.ts
  var GameScene = class extends import_phaser3.default.Scene {
    selectedAnimal = "rabbit";
    players = [];
    currentTurn = 0;
    drawTargetSeat = null;
    phase = "dealing";
    turnCount = 0;
    nextFinishRank = 1;
    totalPairsDiscarded = 0;
    score = 0;
    hoveredCardIndex = -1;
    kbdSelectedIndex = 0;
    lastGamepadDir = 0;
    lastGamepadConfirm = false;
    layout;
    // Display objects
    bgImage;
    seatVisuals = [];
    handSprites = [[], [], [], []];
    discardSprites = [];
    discardLabel;
    // HUD
    bannerContainer;
    bannerBg;
    bannerText;
    targetArrow;
    shuffleBtn;
    shuffleBg;
    shuffleText;
    muteBtn;
    muteBg;
    muteText;
    // Toast / floating feedback
    toastText;
    // Joker dramatic overlay
    jokerDimOverlay;
    jokerSpotlight;
    jokerBanner;
    // Result overlay
    resultContainer = null;
    // 3D Acorn first-turn spinner
    acornSpinner = null;
    acornWinnerSeat = null;
    // Sweat animation timer
    sweatTimer = 0;
    isShuttingDown = false;
    constructor() {
      super("GameScene");
    }
    init(data) {
      this.selectedAnimal = data?.selectedAnimal ?? "rabbit";
      this.players = [];
      this.currentTurn = 0;
      this.drawTargetSeat = null;
      this.phase = "dealing";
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
    create() {
      this.cameras.main.setBackgroundColor(PALETTE.woodBg);
      gameAudio.unlockAndStartBgm();
      this.bgImage = this.add.image(0, 0, "bg_forest_table").setOrigin(0.5).setDepth(0);
      const others = ANIMAL_LIST.filter((id) => id !== this.selectedAnimal);
      const seatAnimals = [this.selectedAnimal, others[0], others[1], others[2]];
      this.players = seatAnimals.map((animalId, i) => ({
        seat: i,
        animalId,
        name: ANIMALS[animalId].name,
        isHuman: i === 0,
        hand: [],
        finishedRank: null,
        expression: 0,
        pairsDiscarded: 0
      }));
      this.discardLabel = this.add.text(0, 0, "", {
        fontFamily: FONT_FAMILY,
        fontSize: "13px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex,
        backgroundColor: "rgba(255, 248, 236, 0.85)",
        padding: { x: 10, y: 3 }
      }).setOrigin(0.5).setDepth(25).setVisible(false);
      for (let i = 0; i < 4; i++) {
        const p = this.players[i];
        const meta = ANIMALS[p.animalId];
        const badgeContainer = this.add.container(0, 0).setDepth(40);
        const turnGlow = this.add.graphics();
        const badgeBg = this.add.graphics();
        const portrait = this.add.sprite(0, 0, meta.spriteKey, 0).setOrigin(0.5, 1);
        const sweatDrop = this.add.image(0, 0, "ui_sweat_drop").setVisible(false);
        const nameText = this.add.text(0, 0, p.isHuman ? `${p.name} (\u3042\u306A\u305F)` : p.name, {
          fontFamily: FONT_FAMILY,
          fontSize: "14px",
          fontStyle: "bold",
          color: PALETTE.brownInkHex
        }).setOrigin(0.5);
        const countText = this.add.text(0, 0, "0\u307E\u3044", {
          fontFamily: FONT_FAMILY,
          fontSize: "12px",
          fontStyle: "bold",
          color: PALETTE.softBrownHex
        }).setOrigin(0.5);
        const statusTag = this.add.text(0, 0, "", {
          fontFamily: FONT_FAMILY,
          fontSize: "13px",
          fontStyle: "bold",
          color: "#ffffff",
          backgroundColor: "#e8b55d",
          padding: { x: 8, y: 2 }
        }).setOrigin(0.5).setVisible(false);
        badgeContainer.add([turnGlow, badgeBg, portrait, sweatDrop, nameText, countText, statusTag]);
        this.seatVisuals.push({
          badgeContainer,
          badgeBg,
          portrait,
          sweatDrop,
          nameText,
          countText,
          statusTag,
          turnGlow
        });
      }
      this.bannerContainer = this.add.container(0, 0).setDepth(80);
      this.bannerBg = this.add.graphics();
      this.bannerText = this.add.text(0, 0, "\u30AB\u30FC\u30C9\u3092\u304F\u3070\u3063\u3066\u3044\u307E\u3059...", {
        fontFamily: FONT_FAMILY,
        fontSize: "18px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex
      }).setOrigin(0.5);
      this.bannerContainer.add([this.bannerBg, this.bannerText]);
      this.targetArrow = this.add.text(0, 0, "\u25BC \u3053\u3053\u3092\u5F15\u304F\uFF01", {
        fontFamily: FONT_FAMILY,
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffffff",
        backgroundColor: PALETTE.coralHex,
        padding: { x: 10, y: 4 }
      }).setOrigin(0.5).setDepth(90).setVisible(false);
      this.tweens.add({
        targets: this.targetArrow,
        scaleX: 1.06,
        scaleY: 1.06,
        duration: 500,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.shuffleBtn = this.add.container(0, 0).setDepth(85);
      this.shuffleBg = this.add.graphics();
      this.shuffleText = this.add.text(0, 0, "\u{1F500} \u30B7\u30E3\u30C3\u30D5\u30EB", {
        fontFamily: FONT_FAMILY,
        fontSize: "15px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex
      }).setOrigin(0.5);
      const shuffleZone = this.add.zone(0, 0, 126, 46).setInteractive({ useHandCursor: true });
      this.shuffleBtn.add([this.shuffleBg, this.shuffleText, shuffleZone]);
      shuffleZone.on("pointerdown", () => this.shuffleHumanHand());
      shuffleZone.on("pointerover", () => {
        this.tweens.add({ targets: this.shuffleBtn, scale: 1.05, duration: 80 });
      });
      shuffleZone.on("pointerout", () => {
        this.tweens.add({ targets: this.shuffleBtn, scale: 1, duration: 80 });
      });
      this.muteBtn = this.add.container(0, 0).setDepth(85);
      this.muteBg = this.add.graphics();
      this.muteText = this.add.text(0, 0, gameAudio.isMuted() ? "\u{1F507} \u30AA\u30D5" : "\u{1F50A} \u304A\u3068", {
        fontFamily: FONT_FAMILY,
        fontSize: "14px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex
      }).setOrigin(0.5);
      const muteZone = this.add.zone(0, 0, 92, 44).setInteractive({ useHandCursor: true });
      this.muteBtn.add([this.muteBg, this.muteText, muteZone]);
      muteZone.on("pointerdown", () => {
        const muted = gameAudio.toggleMute();
        this.muteText.setText(muted ? "\u{1F507} \u30AA\u30D5" : "\u{1F50A} \u304A\u3068");
        if (!muted) gameAudio.playSfx("click");
        this.syncWindowGame();
      });
      this.toastText = this.add.text(0, 0, "", {
        fontFamily: FONT_FAMILY,
        fontSize: "30px",
        fontStyle: "bold",
        color: "#fff8ec",
        stroke: PALETTE.brownInkHex,
        strokeThickness: 7
      }).setOrigin(0.5).setDepth(260).setAlpha(0);
      this.jokerDimOverlay = this.add.rectangle(0, 0, 100, 100, 1707556, 0.7).setOrigin(0.5).setDepth(400).setAlpha(0);
      this.jokerSpotlight = this.add.graphics().setDepth(401).setAlpha(0);
      this.jokerBanner = this.add.text(0, 0, "", {
        fontFamily: FONT_FAMILY,
        fontSize: "34px",
        fontStyle: "bold",
        color: "#ffe57f",
        stroke: "#3a1c54",
        strokeThickness: 8
      }).setOrigin(0.5).setDepth(420).setAlpha(0);
      this.input.keyboard?.on("keydown-LEFT", () => this.moveKeyboardCardCursor(-1));
      this.input.keyboard?.on("keydown-A", () => this.moveKeyboardCardCursor(-1));
      this.input.keyboard?.on("keydown-RIGHT", () => this.moveKeyboardCardCursor(1));
      this.input.keyboard?.on("keydown-D", () => this.moveKeyboardCardCursor(1));
      this.input.keyboard?.on("keydown-UP", () => this.moveKeyboardCardCursor(-1));
      this.input.keyboard?.on("keydown-DOWN", () => this.moveKeyboardCardCursor(1));
      this.input.keyboard?.on("keydown-ENTER", () => this.confirmKeyboardDraw());
      this.input.keyboard?.on("keydown-SPACE", () => this.confirmKeyboardDraw());
      this.input.keyboard?.on("keydown-S", () => this.shuffleHumanHand());
      this.acornSpinner = new AcornSpinner(this);
      this.layoutScene(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        if (this.isShuttingDown) return;
        this.layoutScene(gameSize.width, gameSize.height);
        this.rebuildAllHandSprites();
        if (this.phase === "gameover") {
          this.showResultOverlay();
        }
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.isShuttingDown = true;
        this.scale.off("resize", onResize);
        this.acornSpinner?.destroy();
        this.acornSpinner = null;
      });
      this.syncWindowGame();
      this.startMatchSequence();
    }
    update(_time, delta) {
      if (this.isShuttingDown) return;
      if (this.acornSpinner?.isActive()) {
        this.acornSpinner.update(delta);
      }
      this.sweatTimer += delta;
      const pulse = Math.sin(this.sweatTimer * 6e-3);
      const dropOffset = this.sweatTimer % 1200 / 1200 * 10;
      for (let i = 0; i < 4; i++) {
        const p = this.players[i];
        const vis = this.seatVisuals[i];
        if (!p || !vis) continue;
        const hasJoker = p.hand.some((c) => c.isJoker);
        const isTargeted = this.phase === "waiting_human_draw" && this.drawTargetSeat === i;
        const hoveringJoker = isTargeted && this.hoveredCardIndex >= 0 && this.hoveredCardIndex < p.hand.length && p.hand[this.hoveredCardIndex]?.isJoker;
        const showSweat = p.finishedRank === null && (hasJoker || isTargeted);
        vis.sweatDrop.setVisible(showSweat);
        if (showSweat) {
          const baseY = -this.layout.seats[i].badgeH * 0.24;
          const baseX = this.layout.seats[i].badgeW * 0.25;
          vis.sweatDrop.setPosition(baseX, baseY + dropOffset);
          const s = hoveringJoker ? 0.36 + Math.abs(pulse) * 0.1 : 0.26 + Math.abs(pulse) * 0.04;
          vis.sweatDrop.setScale(s);
          vis.sweatDrop.setAlpha(1 - dropOffset / 10 * 0.35);
          if (hoveringJoker) {
            vis.portrait.x = Math.sin(this.sweatTimer * 0.045) * 3.5;
          } else {
            vis.portrait.x = 0;
          }
        } else {
          vis.portrait.x = 0;
        }
      }
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads[0];
      if (pad && this.phase === "waiting_human_draw") {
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
    computeLayout(w, h) {
      const compact = h < 480 || w < 680;
      const minDim = Math.min(w, h);
      const cardScaleHuman = import_phaser3.default.Math.Clamp(minDim / 720 * 0.56, 0.33, 0.6);
      const cardScaleCpu = import_phaser3.default.Math.Clamp(minDim / 720 * 0.39, 0.24, 0.43);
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
            handY: h - CARD_TEX_SIZE * cardScaleHuman * 0.54 - 10,
            vertical: false,
            maxSpan: Math.min(w * 0.54, 540)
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
            maxSpan: Math.min(h * 0.36, 230)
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
            maxSpan: Math.min(w * 0.32, 270)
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
            maxSpan: Math.min(h * 0.36, 230)
          }
        }
      };
    }
    layoutScene(w, h) {
      this.layout = this.computeLayout(w, h);
      const { compact } = this.layout;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);
      const bannerW = Math.min(w - 220, compact ? 360 : 470);
      const bannerH = compact ? 36 : 44;
      this.bannerContainer.setPosition(w / 2, compact ? 24 : 32);
      this.bannerText.setFontSize(compact ? 14 : 18);
      this.bannerBg.clear();
      this.bannerBg.fillStyle(5125673, 0.16);
      this.bannerBg.fillRoundedRect(-bannerW / 2 + 2, -bannerH / 2 + 4, bannerW, bannerH, 18);
      this.bannerBg.fillStyle(PALETTE.cream, 0.95);
      this.bannerBg.fillRoundedRect(-bannerW / 2, -bannerH / 2, bannerW, bannerH, 18);
      this.bannerBg.lineStyle(2.5, PALETTE.brownInk, 1);
      this.bannerBg.strokeRoundedRect(-bannerW / 2, -bannerH / 2, bannerW, bannerH, 18);
      this.muteBtn.setPosition(w - 58, compact ? 24 : 32);
      this.muteBg.clear();
      this.muteBg.fillStyle(PALETTE.cream, 0.94);
      this.muteBg.fillRoundedRect(-46, -20, 92, 40, 14);
      this.muteBg.lineStyle(2.5, PALETTE.brownInk, 1);
      this.muteBg.strokeRoundedRect(-46, -20, 92, 40, 14);
      this.shuffleBtn.setPosition(Math.min(w - 74, w * 0.89), h - 38);
      this.shuffleText.setFontSize(compact ? 13 : 15);
      this.shuffleBg.clear();
      this.shuffleBg.fillStyle(5125673, 0.2);
      this.shuffleBg.fillRoundedRect(-63, -20, 126, 46, 18);
      this.shuffleBg.fillStyle(PALETTE.parchment, 0.96);
      this.shuffleBg.fillRoundedRect(-63, -23, 126, 46, 18);
      this.shuffleBg.lineStyle(2.5, PALETTE.brownInk, 1);
      this.shuffleBg.strokeRoundedRect(-63, -23, 126, 46, 18);
      this.discardLabel.setPosition(
        this.layout.centerX,
        this.layout.centerY + CARD_TEX_SIZE * this.layout.cardScaleCpu * 0.62
      );
      this.toastText.setPosition(w / 2, h * 0.44).setFontSize(compact ? 24 : 32);
      this.jokerDimOverlay.setPosition(w / 2, h / 2).setSize(w + 20, h + 20);
      this.jokerSpotlight.clear();
      this.jokerSpotlight.fillStyle(16772784, 0.24);
      this.jokerSpotlight.fillCircle(w / 2, h * 0.48, Math.min(w, h) * 0.26);
      this.jokerSpotlight.fillStyle(16775388, 0.18);
      this.jokerSpotlight.fillCircle(w / 2, h * 0.48, Math.min(w, h) * 0.17);
      this.jokerBanner.setPosition(w / 2, h * 0.26).setFontSize(compact ? 24 : 36);
      for (let i = 0; i < 4; i++) {
        const seat = i;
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
      this.discardSprites.forEach((sp, idx) => {
        const jitterX = (idx % 5 - 2) * 4;
        const jitterY = (idx * 3 % 5 - 2) * 3;
        sp.setPosition(this.layout.centerX + jitterX, this.layout.centerY + jitterY).setScale(
          this.layout.cardScaleCpu
        );
      });
      this.acornSpinner?.setLayout(this.layout.centerX, this.layout.centerY, Math.min(w, h));
    }
    redrawSeatBadge(seat) {
      const cfg = this.layout.seats[seat];
      const vis = this.seatVisuals[seat];
      const p = this.players[seat];
      const meta = ANIMALS[p.animalId];
      const isAcornWinner = this.phase === "acorn_spin" && this.acornWinnerSeat === seat;
      const isTurn = this.currentTurn === seat && this.phase !== "gameover" && this.phase !== "dealing" && this.phase !== "initial_pairs" && this.phase !== "acorn_spin" || isAcornWinner;
      const isTarget = this.phase === "waiting_human_draw" && this.drawTargetSeat === seat;
      vis.turnGlow.clear();
      if (isTurn || isTarget) {
        vis.turnGlow.fillStyle(
          isAcornWinner ? PALETTE.coral : isTarget ? PALETTE.coral : PALETTE.honey,
          isAcornWinner ? 0.52 : 0.38
        );
        vis.turnGlow.fillRoundedRect(
          -cfg.badgeW / 2 - 6,
          -cfg.badgeH / 2 - 6,
          cfg.badgeW + 12,
          cfg.badgeH + 12,
          20
        );
      }
      vis.badgeBg.clear();
      vis.badgeBg.fillStyle(5125673, 0.16);
      vis.badgeBg.fillRoundedRect(-cfg.badgeW / 2 + 2, -cfg.badgeH / 2 + 4, cfg.badgeW, cfg.badgeH, 16);
      vis.badgeBg.fillStyle(p.finishedRank !== null ? 15988975 : PALETTE.cream, 0.95);
      vis.badgeBg.fillRoundedRect(-cfg.badgeW / 2, -cfg.badgeH / 2, cfg.badgeW, cfg.badgeH, 16);
      vis.badgeBg.lineStyle(
        isTurn || isTarget ? 3.5 : 2.5,
        isTarget ? PALETTE.coral : isTurn ? meta.accentColor : PALETTE.brownInk,
        1
      );
      vis.badgeBg.strokeRoundedRect(-cfg.badgeW / 2, -cfg.badgeH / 2, cfg.badgeW, cfg.badgeH, 16);
      vis.countText.setText(p.finishedRank !== null ? "\u3042\u304C\u308A\uFF01" : `${p.hand.length}\u307E\u3044`);
      if (p.finishedRank !== null) {
        const isLoser = p.finishedRank === 4;
        vis.statusTag.setText(isLoser ? "\u30D0\u30D0\u2026" : `${p.finishedRank}\u4F4D \u3042\u304C\u308A\uFF01`).setStyle({
          backgroundColor: isLoser ? PALETTE.lavenderHex : PALETTE.honeyHex
        }).setVisible(true);
      } else {
        vis.statusTag.setVisible(false);
      }
    }
    updateSeatExpression(seat, override) {
      const p = this.players[seat];
      const vis = this.seatVisuals[seat];
      if (!p || !vis) return;
      let expr = 0;
      if (override !== void 0) {
        expr = override;
      } else if (p.finishedRank !== null) {
        expr = p.finishedRank === 4 ? 2 : 3;
      } else if (p.hand.some((c) => c.isJoker) || this.phase === "waiting_human_draw" && this.drawTargetSeat === seat) {
        expr = 1;
      }
      p.expression = expr;
      vis.portrait.setFrame(expr);
    }
    refreshAllBadges() {
      for (let i = 0; i < 4; i++) {
        this.redrawSeatBadge(i);
        this.updateSeatExpression(i);
      }
    }
    setBanner(text) {
      this.bannerText.setText(text);
    }
    showToast(text, color = "#fff8ec") {
      this.tweens.killTweensOf(this.toastText);
      this.toastText.setText(text).setColor(color).setAlpha(1).setScale(0.75);
      this.tweens.add({
        targets: this.toastText,
        scale: 1.05,
        duration: 180,
        ease: "Back.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: this.toastText,
            alpha: 0,
            y: this.layout.h * 0.4,
            delay: 650,
            duration: 320,
            onComplete: () => {
              this.toastText.setY(this.layout.h * 0.44);
            }
          });
        }
      });
    }
    spawnSparkles(x, y, count = 10) {
      for (let i = 0; i < count; i++) {
        const sp = this.add.image(x, y, "ui_sparkle").setDepth(250).setScale(0.25);
        const angle = Math.PI * 2 * i / count + Math.random() * 0.4;
        const dist = 35 + Math.random() * 55;
        this.tweens.add({
          targets: sp,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          scale: 0.55,
          angle: 180,
          alpha: 0,
          duration: 460 + Math.random() * 200,
          ease: "Cubic.easeOut",
          onComplete: () => sp.destroy()
        });
      }
    }
    startMatchSequence() {
      this.phase = "dealing";
      this.setBanner("\u30AB\u30FC\u30C9\u3092\u304F\u3070\u3063\u3066\u3044\u307E\u3059...");
      gameAudio.playSfx("shuffle");
      const deck = createDeck();
      const dealt = dealDeckToFour(deck);
      for (let i = 0; i < 4; i++) {
        this.players[i].hand = dealt[i];
      }
      this.rebuildAllHandSprites();
      this.refreshAllBadges();
      this.syncWindowGame();
      this.time.delayedCall(650, () => {
        if (this.isShuttingDown) return;
        this.discardInitialPairs();
      });
    }
    discardInitialPairs() {
      this.phase = "initial_pairs";
      this.setBanner("\u3055\u3044\u3057\u3087\u306E\u30DA\u30A2\u3092\u3059\u3066\u308B\u3088\uFF01");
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
          for (const [a] of pairs) {
            this.addToDiscardPile(a);
          }
        }
      }
      if (initialPairsCount > 0) {
        gameAudio.playSfx("pair");
        this.spawnSparkles(this.layout.centerX, this.layout.centerY, 14);
        this.showToast(`\u30DA\u30A2\u3092\u3059\u3066\u305F\u3088\uFF01\uFF08${initialPairsCount}\u7D44\uFF09`);
      }
      for (let i = 0; i < 4; i++) {
        this.checkPlayerFinished(i);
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
    startAcornFirstTurnDecider() {
      if (this.isShuttingDown) return;
      const activeSeats = this.players.filter((p) => p.finishedRank === null && p.hand.length > 0).map((p) => p.seat);
      if (activeSeats.length === 0) {
        this.checkGameOver();
        return;
      }
      const winnerSeat = activeSeats[Math.floor(Math.random() * activeSeats.length)];
      this.phase = "acorn_spin";
      this.acornWinnerSeat = null;
      this.setBanner("\u30C9\u30F3\u30B0\u30EA\u3067 \u3055\u3044\u3057\u3087\u306E\u756A\u3092\u304D\u3081\u308B\u3088\uFF01");
      this.refreshAllBadges();
      this.syncWindowGame();
      this.acornSpinner?.setLayout(
        this.layout.centerX,
        this.layout.centerY,
        Math.min(this.layout.w, this.layout.h)
      );
      this.acornSpinner?.start(winnerSeat, {
        onLanded: (seat) => {
          if (this.isShuttingDown) return;
          this.acornWinnerSeat = seat;
          this.currentTurn = seat;
          const winner = this.players[seat];
          const startMsg = winner.isHuman ? "\u3042\u306A\u305F\u304B\u3089\u30B9\u30BF\u30FC\u30C8\uFF01" : `${winner.name}\u304B\u3089\u30B9\u30BF\u30FC\u30C8\uFF01`;
          this.setBanner(`\u2605 ${startMsg}`);
          this.toastText.setY(Math.max(this.layout.compact ? 82 : 112, this.layout.centerY - (this.layout.compact ? 88 : 122)));
          this.showToast(startMsg, "#ffe88a");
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
              ease: "Back.easeOut"
            });
          }
          this.syncWindowGame();
        },
        onComplete: (seat) => {
          if (this.isShuttingDown) return;
          this.acornWinnerSeat = null;
          this.beginTurn(seat);
        }
      });
    }
    addToDiscardPile(card) {
      const idx = this.discardSprites.length;
      const jitterX = (idx % 5 - 2) * 4;
      const jitterY = (idx * 3 % 5 - 2) * 3;
      const sp = this.add.image(this.layout.centerX + jitterX, this.layout.centerY + jitterY, CARD_SHEET_KEY, card.textureKey).setScale(this.layout.cardScaleCpu).setAngle(import_phaser3.default.Math.Between(-16, 16)).setDepth(10 + Math.min(idx, 14));
      this.discardSprites.push(sp);
      if (this.discardSprites.length > 8) {
        const oldest = this.discardSprites.shift();
        oldest?.destroy();
      }
      this.discardLabel.setText(`\u30DA\u30A2\u6210\u7ACB: ${this.totalPairsDiscarded}\u7D44`).setVisible(true);
    }
    rebuildAllHandSprites() {
      for (let i = 0; i < 4; i++) {
        this.rebuildHandForSeat(i);
      }
    }
    getCardSlotTransform(seat, index, total) {
      const cfg = this.layout.seats[seat];
      const scale = seat === 0 ? this.layout.cardScaleHuman : this.layout.cardScaleCpu;
      const mid = (total - 1) / 2;
      const offset = index - mid;
      const idealStep = seat === 0 ? 58 * (scale / 0.52) : 28 * (scale / 0.36);
      const step = total > 1 ? Math.min(idealStep, cfg.maxSpan / (total - 1)) : 0;
      const norm = mid > 0 ? offset / mid : 0;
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
          scale
        };
      } else {
        const maxArchY = seat === 0 ? Math.min(16, total * 2) : Math.min(9, total * 1.4);
        const archY = normSq * (seat === 0 ? maxArchY : -maxArchY);
        const maxHalfAngle = seat === 0 ? Math.min(12, total * 2.2) : Math.min(10, total * 1.8);
        return {
          x: cfg.handX + offset * step,
          y: cfg.handY + archY,
          angle: norm * (seat === 0 ? maxHalfAngle : -maxHalfAngle),
          scale
        };
      }
    }
    rebuildHandForSeat(seat) {
      for (const sp of this.handSprites[seat]) {
        sp.destroy();
      }
      this.handSprites[seat] = [];
      const p = this.players[seat];
      if (!p || p.hand.length === 0) return;
      const isDrawTarget = this.phase === "waiting_human_draw" && this.drawTargetSeat === seat;
      p.hand.forEach((card, idx) => {
        const slot = this.getCardSlotTransform(seat, idx, p.hand.length);
        const frameName = seat === 0 ? card.textureKey : CARD_FRAME_BACK;
        const sp = this.add.image(slot.x, slot.y, CARD_SHEET_KEY, frameName).setScale(slot.scale).setAngle(slot.angle).setDepth(50 + idx);
        if (isDrawTarget) {
          sp.setInteractive(
            new import_phaser3.default.Geom.Rectangle(CARD_RECT.x - 10, CARD_RECT.y - 6, CARD_RECT.w + 20, CARD_RECT.h + 12),
            import_phaser3.default.Geom.Rectangle.Contains
          );
          if (sp.input) {
            sp.input.cursor = "pointer";
          }
          sp.on("pointerover", () => {
            if (this.phase !== "waiting_human_draw") return;
            this.setHoveredTargetCard(idx);
          });
          sp.on("pointerout", () => {
            if (this.phase !== "waiting_human_draw") return;
            if (this.hoveredCardIndex === idx) {
              this.setHoveredTargetCard(-1);
            }
          });
          sp.on("pointerdown", () => {
            if (this.phase !== "waiting_human_draw") return;
            this.executeDraw(0, seat, idx);
          });
        } else if (seat === 0) {
          sp.setInteractive(
            new import_phaser3.default.Geom.Rectangle(CARD_RECT.x, CARD_RECT.y, CARD_RECT.w, CARD_RECT.h),
            import_phaser3.default.Geom.Rectangle.Contains
          );
          sp.on("pointerover", () => {
            this.tweens.killTweensOf(sp);
            sp.setDepth(72);
            this.tweens.add({
              targets: sp,
              y: slot.y - 18,
              scale: slot.scale * 1.08,
              duration: 90,
              ease: "Quad.easeOut"
            });
          });
          sp.on("pointerout", () => {
            this.tweens.killTweensOf(sp);
            sp.setDepth(50 + idx);
            this.tweens.add({
              targets: sp,
              y: slot.y,
              scale: slot.scale,
              duration: 90,
              ease: "Quad.easeOut"
            });
          });
        }
        this.handSprites[seat].push(sp);
      });
      if (isDrawTarget && this.hoveredCardIndex >= 0 && this.hoveredCardIndex < p.hand.length) {
        this.applyHoverVisuals(seat, this.hoveredCardIndex);
      }
    }
    setHoveredTargetCard(idx) {
      if (this.drawTargetSeat === null) return;
      if (this.hoveredCardIndex !== idx && idx >= 0) {
        gameAudio.playSfx("tick", { volume: 0.45, rate: 1.05 });
      }
      this.hoveredCardIndex = idx;
      if (idx >= 0) this.kbdSelectedIndex = idx;
      this.applyHoverVisuals(this.drawTargetSeat, idx);
    }
    applyHoverVisuals(seat, activeIdx) {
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
          ease: "Quad.easeOut"
        });
        sp.setDepth(isHovered ? 75 : 50 + i);
        if (isHovered) {
          sp.setTint(16774870);
        } else {
          sp.clearTint();
        }
      });
    }
    moveKeyboardCardCursor(delta) {
      if (this.phase !== "waiting_human_draw" || this.drawTargetSeat === null) return;
      const targetHand = this.players[this.drawTargetSeat].hand;
      if (targetHand.length === 0) return;
      this.kbdSelectedIndex = (this.kbdSelectedIndex + delta + targetHand.length) % targetHand.length;
      this.setHoveredTargetCard(this.kbdSelectedIndex);
    }
    confirmKeyboardDraw() {
      if (this.phase !== "waiting_human_draw" || this.drawTargetSeat === null) return;
      const targetHand = this.players[this.drawTargetSeat].hand;
      if (targetHand.length === 0) return;
      const idx = this.hoveredCardIndex >= 0 && this.hoveredCardIndex < targetHand.length ? this.hoveredCardIndex : Math.min(this.kbdSelectedIndex, targetHand.length - 1);
      this.executeDraw(0, this.drawTargetSeat, idx);
    }
    beginTurn(seat) {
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
        this.phase = "waiting_human_draw";
        this.setBanner(`\u3042\u306A\u305F\u306E\u756A\uFF01 ${victim.name}\u304B\u3089 1\u307E\u3044\u3048\u3089\u3093\u3067\u306D`);
        this.rebuildHandForSeat(target);
        this.positionTargetArrow(target);
        this.targetArrow.setVisible(true);
      } else {
        this.phase = "cpu_thinking";
        this.targetArrow.setVisible(false);
        this.setBanner(`${drawer.name}\u306E\u756A\u2026\uFF08${victim.name}\u304B\u3089\u5F15\u304F\u3088\uFF09`);
        this.time.delayedCall(680, () => {
          if (this.isShuttingDown || this.phase !== "cpu_thinking") return;
          const pickIdx = Math.floor(Math.random() * victim.hand.length);
          this.executeDraw(seat, target, pickIdx);
        });
      }
      this.refreshAllBadges();
      this.syncWindowGame();
    }
    positionTargetArrow(targetSeat) {
      const cfg = this.layout.seats[targetSeat];
      const topSafeY = this.layout.compact ? 58 : 76;
      const count = this.players[targetSeat]?.hand.length ?? 1;
      const idealStep = 28 * (this.layout.cardScaleCpu / 0.36);
      const actualSpan = count > 1 ? Math.min(idealStep * (count - 1), cfg.maxSpan) : 0;
      const halfCardH = CARD_RECT.w * this.layout.cardScaleCpu * 0.5;
      this.targetArrow.setFontSize(this.layout.compact ? 12 : 15);
      if (targetSeat === 1 || targetSeat === 3) {
        const arrowY = Math.max(topSafeY, cfg.handY - actualSpan * 0.5 - halfCardH - 16);
        const xNudge = this.layout.compact ? targetSeat === 1 ? -22 : 22 : 0;
        this.targetArrow.setText("\u25BC \u3053\u3053\u3092\u5F15\u304F\uFF01").setPosition(cfg.handX + xNudge, arrowY);
      } else if (targetSeat === 2) {
        const arrowY = cfg.handY + CARD_RECT.h * this.layout.cardScaleCpu * 0.5 + 18;
        this.targetArrow.setText("\u25B2 \u3053\u3053\u3092\u5F15\u304F\uFF01").setPosition(cfg.handX, arrowY);
      }
    }
    executeDraw(drawerSeat, victimSeat, cardIndex) {
      if (this.isShuttingDown) return;
      const drawer = this.players[drawerSeat];
      const victim = this.players[victimSeat];
      if (cardIndex < 0 || cardIndex >= victim.hand.length) return;
      this.phase = "animating";
      this.hoveredCardIndex = -1;
      this.targetArrow.setVisible(false);
      const victimSprite = this.handSprites[victimSeat][cardIndex];
      const startX = victimSprite ? victimSprite.x : this.layout.seats[victimSeat].handX;
      const startY = victimSprite ? victimSprite.y : this.layout.seats[victimSeat].handY;
      const startScale = victimSprite ? victimSprite.scale : this.layout.cardScaleCpu;
      const [drawnCard] = victim.hand.splice(cardIndex, 1);
      gameAudio.playSfx("draw");
      this.rebuildHandForSeat(victimSeat);
      this.checkPlayerFinished(victimSeat);
      this.refreshAllBadges();
      const showFaceImmediately = drawer.isHuman || drawnCard.isJoker;
      const flyingCard = this.add.image(startX, startY, CARD_SHEET_KEY, showFaceImmediately ? drawnCard.textureKey : CARD_FRAME_BACK).setScale(startScale).setDepth(410);
      if (drawnCard.isJoker) {
        this.triggerJokerSequence(drawerSeat, drawnCard, flyingCard);
        return;
      }
      const pairIdx = findPairIndex(drawer.hand, drawnCard);
      const destCfg = this.layout.seats[drawerSeat];
      if (pairIdx >= 0) {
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
        const flyingMatch = this.add.image(mStartX, mStartY, CARD_SHEET_KEY, matchedCard.textureKey).setScale(drawer.isHuman ? this.layout.cardScaleHuman : this.layout.cardScaleCpu).setDepth(210);
        flyingCard.setFrame(drawnCard.textureKey).setDepth(211);
        this.tweens.add({
          targets: flyingCard,
          x: this.layout.centerX - 32,
          y: this.layout.centerY,
          scale: this.layout.cardScaleHuman * 0.9,
          angle: -8,
          duration: 320,
          ease: "Back.easeOut"
        });
        this.tweens.add({
          targets: flyingMatch,
          x: this.layout.centerX + 32,
          y: this.layout.centerY,
          scale: this.layout.cardScaleHuman * 0.9,
          angle: 8,
          duration: 320,
          ease: "Back.easeOut",
          onComplete: () => {
            if (this.isShuttingDown) return;
            gameAudio.playSfx("pair");
            this.spawnSparkles(this.layout.centerX, this.layout.centerY, 14);
            this.showToast(`\u30DA\u30A2\u6210\u7ACB\uFF01\uFF08${drawnCard.rankLabel}\u30FB${drawnCard.animalName}\uFF09`, "#fff5b8");
            this.time.delayedCall(420, () => {
              if (this.isShuttingDown) return;
              flyingCard.destroy();
              flyingMatch.destroy();
              this.addToDiscardPile(drawnCard);
              this.checkPlayerFinished(drawerSeat);
              this.finishTurn(drawerSeat);
            });
          }
        });
      } else {
        const midX = drawer.isHuman ? this.layout.centerX : (startX + destCfg.handX) / 2;
        const midY = drawer.isHuman ? this.layout.centerY : (startY + destCfg.handY) / 2;
        this.tweens.add({
          targets: flyingCard,
          x: midX,
          y: midY,
          scale: drawer.isHuman ? this.layout.cardScaleHuman * 1.1 : this.layout.cardScaleCpu * 1.15,
          duration: 240,
          ease: "Quad.easeOut",
          onComplete: () => {
            if (this.isShuttingDown) return;
            this.tweens.add({
              targets: flyingCard,
              x: destCfg.handX,
              y: destCfg.handY,
              scale: drawer.isHuman ? this.layout.cardScaleHuman : this.layout.cardScaleCpu,
              delay: drawer.isHuman ? 260 : 80,
              duration: 260,
              ease: "Quad.easeInOut",
              onComplete: () => {
                if (this.isShuttingDown) return;
                flyingCard.destroy();
                drawer.hand.push(drawnCard);
                if (!drawer.isHuman) {
                  drawer.hand = shuffleArray(drawer.hand);
                }
                this.rebuildHandForSeat(drawerSeat);
                this.finishTurn(drawerSeat);
              }
            });
          }
        });
      }
    }
    triggerJokerSequence(drawerSeat, jokerCard, flyingCard) {
      const drawer = this.players[drawerSeat];
      const destCfg = this.layout.seats[drawerSeat];
      gameAudio.playJokerShock();
      this.updateSeatExpression(drawerSeat, 2);
      this.cameras.main.shake(220, 8e-3);
      this.tweens.add({
        targets: [this.jokerDimOverlay, this.jokerSpotlight],
        alpha: 1,
        duration: 200,
        ease: "Quad.easeOut"
      });
      this.jokerBanner.setText(drawer.isHuman ? "\u304E\u3083\u30FC\uFF01\u30D0\u30D0\u3092\u5F15\u3044\u3061\u3083\u3063\u305F\uFF01\uFF01" : `${drawer.name}\u304C \u30D0\u30D0\u3092\u5F15\u3044\u305F\uFF01\uFF01`).setScale(0.6).setAlpha(1);
      this.tweens.add({
        targets: this.jokerBanner,
        scale: 1,
        duration: 220,
        ease: "Back.easeOut"
      });
      flyingCard.setFrame(CARD_FRAME_JOKER);
      this.tweens.add({
        targets: flyingCard,
        x: this.layout.centerX,
        y: this.layout.h * 0.5,
        scale: this.layout.cardScaleHuman * 1.25,
        angle: 0,
        duration: 260,
        ease: "Back.easeOut",
        onComplete: () => {
          if (this.isShuttingDown) return;
          this.tweens.add({
            targets: flyingCard,
            angle: { from: -9, to: 9 },
            duration: 90,
            yoyo: true,
            repeat: 3
          });
        }
      });
      this.time.delayedCall(1180, () => {
        if (this.isShuttingDown) return;
        this.tweens.add({
          targets: [this.jokerDimOverlay, this.jokerSpotlight, this.jokerBanner],
          alpha: 0,
          duration: 260
        });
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
          ease: "Quad.easeInOut",
          onComplete: () => {
            if (this.isShuttingDown) return;
            flyingCard.destroy();
            drawer.hand.push(jokerCard);
            if (!drawer.isHuman) {
              drawer.hand = shuffleArray(drawer.hand);
            }
            this.rebuildHandForSeat(drawerSeat);
            this.finishTurn(drawerSeat);
          }
        });
      });
    }
    checkPlayerFinished(seat) {
      const p = this.players[seat];
      if (!p || p.finishedRank !== null || p.hand.length > 0) return false;
      p.finishedRank = this.nextFinishRank;
      this.nextFinishRank++;
      if (p.isHuman) {
        const rankBonus = p.finishedRank === 1 ? 500 : p.finishedRank === 2 ? 300 : 150;
        this.score += rankBonus;
      }
      gameAudio.playSfx("agari");
      const cfg = this.layout.seats[seat];
      this.spawnSparkles(cfg.badgeX, cfg.badgeY, 16);
      this.showToast(`${p.name} \u3042\u304C\u308A\uFF01\uFF08${p.finishedRank}\u4F4D\uFF09`, "#ffe88a");
      this.updateSeatExpression(seat, 3);
      this.redrawSeatBadge(seat);
      return true;
    }
    finishTurn(prevSeat) {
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
    checkGameOver() {
      const active = countActivePlayers(this.players);
      if (active > 1) return false;
      this.phase = "gameover";
      this.targetArrow.setVisible(false);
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
        gameAudio.playSfx("fanfare");
      }
      this.setBanner("\u30B2\u30FC\u30E0\u3057\u3085\u3046\u308A\u3087\u3046\uFF01");
      this.syncWindowGame();
      void recordMatchResult(humanRank).then(() => {
        if (!this.isShuttingDown && this.phase === "gameover") {
          this.showResultOverlay();
        }
      });
      return true;
    }
    shuffleHumanHand() {
      if (this.phase === "dealing" || this.phase === "initial_pairs" || this.phase === "acorn_spin" || this.phase === "animating" || this.phase === "gameover") {
        return;
      }
      const human = this.players[0];
      if (!human || human.hand.length <= 1) return;
      gameAudio.playSfx("shuffle");
      human.hand = shuffleArray(human.hand);
      this.rebuildHandForSeat(0);
      this.handSprites[0].forEach((sp, i) => {
        this.tweens.add({
          targets: sp,
          y: sp.y - 12,
          duration: 90,
          yoyo: true,
          delay: i * 25
        });
      });
    }
    showResultOverlay() {
      if (this.resultContainer) {
        this.resultContainer.destroy(true);
        this.resultContainer = null;
      }
      const { w, h, compact } = this.layout;
      const container = this.add.container(0, 0).setDepth(500);
      this.resultContainer = container;
      const backdrop = this.add.rectangle(w / 2, h / 2, w + 20, h + 20, 2825493, 0.58).setInteractive();
      container.add(backdrop);
      const panelW = Math.min(w - 32, compact ? 520 : 600);
      const panelH = Math.min(h - 24, compact ? 350 : 480);
      const panel = this.add.graphics();
      panel.fillStyle(5125673, 0.28);
      panel.fillRoundedRect(w / 2 - panelW / 2 + 5, h / 2 - panelH / 2 + 7, panelW, panelH, 26);
      panel.fillStyle(PALETTE.cream, 0.98);
      panel.fillRoundedRect(w / 2 - panelW / 2, h / 2 - panelH / 2, panelW, panelH, 26);
      panel.lineStyle(4, PALETTE.brownInk, 1);
      panel.strokeRoundedRect(w / 2 - panelW / 2, h / 2 - panelH / 2, panelW, panelH, 26);
      container.add(panel);
      const topY = h / 2 - panelH / 2;
      const humanRank = this.players[0].finishedRank ?? 4;
      const headline = humanRank === 1 ? "\u{1F389} \u304A\u3081\u3067\u3068\u3046\uFF01 1\u4F4D\u3042\u304C\u308A\uFF01" : humanRank === 4 ? "\u{1F631} \u30D0\u30D0\u304C\u6B8B\u3063\u3061\u3083\u3063\u305F\u2026\uFF01" : `\u2728 ${humanRank}\u4F4D\u3067\u3042\u304C\u308A\uFF01`;
      const title = this.add.text(w / 2, topY + (compact ? 28 : 38), "\u7D50\u679C\u767A\u8868\uFF01", {
        fontFamily: FONT_FAMILY,
        fontSize: compact ? "22px" : "30px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex
      }).setOrigin(0.5);
      const sub = this.add.text(w / 2, topY + (compact ? 56 : 74), headline, {
        fontFamily: FONT_FAMILY,
        fontSize: compact ? "16px" : "21px",
        fontStyle: "bold",
        color: humanRank === 4 ? PALETTE.lavenderHex : PALETTE.coralHex
      }).setOrigin(0.5);
      container.add([title, sub]);
      const sorted = [...this.players].sort((a, b) => (a.finishedRank ?? 4) - (b.finishedRank ?? 4));
      const rowStartY = topY + (compact ? 94 : 126);
      const rowStep = compact ? 42 : 58;
      sorted.forEach((p, idx) => {
        const ry = rowStartY + idx * rowStep;
        const meta = ANIMALS[p.animalId];
        const rank = p.finishedRank ?? 4;
        const isLoser = rank === 4;
        const rowBg = this.add.graphics();
        rowBg.fillStyle(p.isHuman ? 16773590 : PALETTE.parchment, 1);
        rowBg.fillRoundedRect(w / 2 - panelW * 0.44, ry - rowStep * 0.4, panelW * 0.88, rowStep * 0.82, 14);
        rowBg.lineStyle(p.isHuman ? 2.5 : 1.5, p.isHuman ? PALETTE.coral : PALETTE.softBrown, 0.7);
        rowBg.strokeRoundedRect(w / 2 - panelW * 0.44, ry - rowStep * 0.4, panelW * 0.88, rowStep * 0.82, 14);
        container.add(rowBg);
        const rankLabel = isLoser ? "\u30D0\u30D0" : `${rank}\u4F4D`;
        const rankText = this.add.text(w / 2 - panelW * 0.36, ry, rankLabel, {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? "16px" : "20px",
          fontStyle: "bold",
          color: isLoser ? PALETTE.lavenderHex : rank === 1 ? "#d48b1c" : PALETTE.brownInkHex
        }).setOrigin(0.5);
        const portraitH = compact ? 32 : 44;
        const portrait = this.add.sprite(w / 2 - panelW * 0.22, ry + portraitH * 0.45, meta.spriteKey, isLoser ? 2 : 3).setOrigin(0.5, 1).setScale(portraitH / meta.opaqueHeightPx);
        const nameTxt = this.add.text(w / 2 - panelW * 0.12, ry, p.isHuman ? `${p.name}\uFF08\u3042\u306A\u305F\uFF09` : p.name, {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? "15px" : "18px",
          fontStyle: "bold",
          color: PALETTE.brownInkHex
        }).setOrigin(0, 0.5);
        const noteTxt = this.add.text(w / 2 + panelW * 0.38, ry, isLoser ? "\u30B8\u30E7\u30FC\u30AB\u30FC\u6240\u6301" : `\u30DA\u30A2 ${p.pairsDiscarded}\u7D44`, {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? "12px" : "14px",
          fontStyle: "bold",
          color: PALETTE.softBrownHex
        }).setOrigin(1, 0.5);
        container.add([rankText, portrait, nameTxt, noteTxt]);
      });
      const stats = getCachedStats();
      const statsLine = this.add.text(
        w / 2,
        topY + panelH - (compact ? 68 : 96),
        `\u901A\u7B97\uFF1A${stats.gamesPlayed}\u6226 ${stats.wins}\u52DD \u30FB \u30D0\u30D0 ${stats.jokerLosses}\u56DE`,
        {
          fontFamily: FONT_FAMILY,
          fontSize: compact ? "12px" : "14px",
          fontStyle: "bold",
          color: PALETTE.softBrownHex
        }
      ).setOrigin(0.5);
      container.add(statsLine);
      const btnY = topY + panelH - (compact ? 32 : 44);
      const btnW = compact ? 180 : 210;
      const btnH = compact ? 42 : 48;
      const replayBtn = this.makeModalButton(
        w / 2 - btnW * 0.56,
        btnY,
        btnW,
        btnH,
        "\u3082\u3046\u3044\u3061\u3069\u904A\u3076",
        PALETTE.coral,
        "#ffffff",
        () => {
          gameAudio.playSfx("click");
          this.scene.restart({ selectedAnimal: this.selectedAnimal });
        }
      );
      const titleBtn = this.makeModalButton(
        w / 2 + btnW * 0.56,
        btnY,
        btnW,
        btnH,
        "\u30AD\u30E3\u30E9\u3092\u304B\u3048\u308B",
        PALETTE.parchment,
        PALETTE.brownInkHex,
        () => {
          gameAudio.playSfx("click");
          this.scene.start("TitleScene", { selectedAnimal: this.selectedAnimal });
        }
      );
      container.add([replayBtn, titleBtn]);
    }
    makeModalButton(x, y, w, h, label, fillColor, textColor, onClick) {
      const c = this.add.container(x, y);
      const g = this.add.graphics();
      g.fillStyle(5125673, 0.22);
      g.fillRoundedRect(-w / 2, -h / 2 + 4, w, h, 20);
      g.fillStyle(fillColor, 1);
      g.fillRoundedRect(-w / 2, -h / 2, w, h, 20);
      g.lineStyle(3, PALETTE.brownInk, 1);
      g.strokeRoundedRect(-w / 2, -h / 2, w, h, 20);
      const t = this.add.text(0, 0, label, {
        fontFamily: FONT_FAMILY,
        fontSize: this.layout.compact ? "15px" : "18px",
        fontStyle: "bold",
        color: textColor
      }).setOrigin(0.5);
      const z = this.add.zone(0, 0, w, h).setInteractive({ useHandCursor: true });
      z.on("pointerdown", onClick);
      z.on("pointerover", () => this.tweens.add({ targets: c, scale: 1.04, duration: 80 }));
      z.on("pointerout", () => this.tweens.add({ targets: c, scale: 1, duration: 80 }));
      c.add([g, t, z]);
      return c;
    }
    syncWindowGame() {
      if (!window.game) return;
      const human = this.players[0];
      window.game.state = {
        screen: this.phase === "gameover" ? "gameover" : "playing",
        score: this.score,
        lives: human?.finishedRank === 4 ? 0 : 1,
        player: {
          animalId: this.selectedAnimal,
          name: human?.name ?? ANIMALS[this.selectedAnimal].name,
          handCount: human?.hand.length ?? 0,
          hasJoker: Boolean(human?.hand.some((c) => c.isJoker)),
          finishedRank: human?.finishedRank ?? null
        },
        currentTurn: this.currentTurn,
        turnCount: this.turnCount,
        activePlayers: countActivePlayers(this.players),
        phase: this.phase,
        muted: gameAudio.isMuted()
      };
    }
  };

  // src/scenes/TitleScene.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());
  var TitleScene = class extends import_phaser4.default.Scene {
    selectedAnimal = "rabbit";
    starting = false;
    bgImage;
    decorCards = [];
    titleContainer;
    titleRibbon;
    titleText;
    subtitleText;
    promptText;
    statsText;
    charCards = [];
    startBtnContainer;
    startBtnBg;
    startBtnText;
    startBtnHit;
    muteContainer;
    muteBg;
    muteText;
    lastGamepadDir = 0;
    lastGamepadConfirm = false;
    constructor() {
      super("TitleScene");
    }
    init(data) {
      this.starting = false;
      if (data?.selectedAnimal) {
        this.selectedAnimal = data.selectedAnimal;
      }
    }
    create() {
      this.cameras.main.setBackgroundColor(PALETTE.woodBg);
      this.charCards = [];
      this.decorCards = [];
      this.bgImage = this.add.image(0, 0, "bg_forest_table").setOrigin(0.5);
      const decorFrames = ["face_heart_1", "face_spade_13", "face_diamond_7", "joker"];
      for (let i = 0; i < decorFrames.length; i++) {
        const card = this.add.image(0, 0, "cards_sheet", decorFrames[i]).setAlpha(0.88);
        this.decorCards.push(card);
        this.tweens.add({
          targets: card,
          y: "+=8",
          angle: i % 2 === 0 ? "+=4" : "-=4",
          duration: 2400 + i * 350,
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut"
        });
      }
      this.titleContainer = this.add.container(0, 0);
      this.titleRibbon = this.add.graphics();
      this.titleText = this.add.text(0, -10, "\u3082\u308A\u30D1\u30C1\u30D0\u30D0\u629C\u304D", {
        fontFamily: FONT_FAMILY,
        fontSize: "42px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex,
        stroke: "#fff8ec",
        strokeThickness: 6
      }).setOrigin(0.5);
      this.subtitleText = this.add.text(0, 26, "\u68EE\u306E\u306A\u304B\u307E\u3068 4\u4EBA\u5BFE\u6226\u30AB\u30FC\u30C9\u30B2\u30FC\u30E0", {
        fontFamily: FONT_FAMILY,
        fontSize: "16px",
        fontStyle: "bold",
        color: PALETTE.softBrownHex
      }).setOrigin(0.5);
      this.titleContainer.add([this.titleRibbon, this.titleText, this.subtitleText]);
      this.promptText = this.add.text(0, 0, "\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u3092\u3048\u3089\u3093\u3067\u306D", {
        fontFamily: FONT_FAMILY,
        fontSize: "18px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex,
        backgroundColor: "rgba(255, 248, 236, 0.88)",
        padding: { x: 16, y: 6 }
      }).setOrigin(0.5);
      for (const id of ANIMAL_LIST) {
        const meta = ANIMALS[id];
        const container = this.add.container(0, 0);
        const bg = this.add.graphics();
        const portrait = this.add.sprite(0, 0, meta.spriteKey, 0).setOrigin(0.5, 1);
        const nameText = this.add.text(0, 0, meta.name, {
          fontFamily: FONT_FAMILY,
          fontSize: "20px",
          fontStyle: "bold",
          color: PALETTE.brownInkHex
        }).setOrigin(0.5);
        const speciesText = this.add.text(0, 0, meta.species, {
          fontFamily: FONT_FAMILY,
          fontSize: "13px",
          fontStyle: "bold",
          color: PALETTE.softBrownHex
        }).setOrigin(0.5);
        const checkBadge = this.add.text(0, 0, "\u3048\u3089\u3093\u3060\uFF01", {
          fontFamily: FONT_FAMILY,
          fontSize: "12px",
          fontStyle: "bold",
          color: "#ffffff",
          backgroundColor: meta.accentHex,
          padding: { x: 8, y: 3 }
        }).setOrigin(0.5);
        container.add([bg, portrait, nameText, speciesText, checkBadge]);
        const cardUI = {
          id,
          container,
          bg,
          portrait,
          nameText,
          speciesText,
          checkBadge,
          cardW: 150,
          cardH: 185
        };
        this.charCards.push(cardUI);
      }
      this.startBtnContainer = this.add.container(0, 0);
      this.startBtnBg = this.add.graphics();
      this.startBtnText = this.add.text(0, 0, "\u30B2\u30FC\u30E0\u30B9\u30BF\u30FC\u30C8\uFF01", {
        fontFamily: FONT_FAMILY,
        fontSize: "24px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#7a3b2e",
        strokeThickness: 4
      }).setOrigin(0.5);
      this.startBtnHit = this.add.zone(0, 0, 260, 58).setInteractive({ useHandCursor: true });
      this.startBtnContainer.add([this.startBtnBg, this.startBtnText, this.startBtnHit]);
      this.startBtnHit.on("pointerover", () => {
        this.tweens.add({ targets: this.startBtnContainer, scale: 1.05, duration: 100 });
      });
      this.startBtnHit.on("pointerout", () => {
        this.tweens.add({ targets: this.startBtnContainer, scale: 1, duration: 100 });
      });
      this.startBtnHit.on("pointerdown", () => {
        this.triggerStart();
      });
      const stats = getCachedStats();
      const statsLabel = stats.gamesPlayed > 0 ? `\u3053\u308C\u307E\u3067\u306E\u304D\u308D\u304F\uFF1A${stats.gamesPlayed}\u6226 ${stats.wins}\u52DD\uFF08\u6700\u9AD8 ${stats.bestRank ?? "-"}\u4F4D\uFF09` : "4\u4EBA\u5BFE\u6226 \u30FB \u81EA\u5206\u4EE5\u5916\u306FCPU\uFF01";
      this.statsText = this.add.text(0, 0, statsLabel, {
        fontFamily: FONT_FAMILY,
        fontSize: "14px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex,
        backgroundColor: "rgba(255, 248, 236, 0.82)",
        padding: { x: 12, y: 4 }
      }).setOrigin(0.5);
      this.muteContainer = this.add.container(0, 0);
      this.muteBg = this.add.graphics();
      this.muteText = this.add.text(0, 0, gameAudio.isMuted() ? "\u{1F507} \u30AA\u30D5" : "\u{1F50A} \u304A\u3068", {
        fontFamily: FONT_FAMILY,
        fontSize: "15px",
        fontStyle: "bold",
        color: PALETTE.brownInkHex
      }).setOrigin(0.5);
      const muteZone = this.add.zone(0, 0, 96, 44).setInteractive({ useHandCursor: true });
      this.muteContainer.add([this.muteBg, this.muteText, muteZone]);
      muteZone.on("pointerdown", () => {
        gameAudio.unlockAndStartBgm();
        const muted = gameAudio.toggleMute();
        this.muteText.setText(muted ? "\u{1F507} \u30AA\u30D5" : "\u{1F50A} \u304A\u3068");
        if (!muted) gameAudio.playSfx("click");
      });
      this.input.keyboard?.on("keydown-LEFT", () => this.cycleSelection(-1));
      this.input.keyboard?.on("keydown-A", () => this.cycleSelection(-1));
      this.input.keyboard?.on("keydown-RIGHT", () => this.cycleSelection(1));
      this.input.keyboard?.on("keydown-D", () => this.cycleSelection(1));
      this.input.keyboard?.on("keydown-ENTER", () => this.triggerStart());
      this.input.keyboard?.on("keydown-SPACE", () => this.triggerStart());
      this.input.once("pointerdown", () => {
        gameAudio.unlockAndStartBgm();
      });
      this.layoutScene(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
      this.refreshSelectionVisuals();
      this.syncWindowGame();
    }
    update() {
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
    cycleSelection(delta) {
      gameAudio.unlockAndStartBgm();
      const idx = ANIMAL_LIST.indexOf(this.selectedAnimal);
      const nextIdx = (idx + delta + ANIMAL_LIST.length) % ANIMAL_LIST.length;
      this.selectCharacter(ANIMAL_LIST[nextIdx]);
    }
    selectCharacter(id) {
      this.selectedAnimal = id;
      gameAudio.playSfx("tick");
      this.refreshSelectionVisuals();
      this.syncWindowGame();
    }
    triggerStart() {
      if (this.starting) return;
      this.starting = true;
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx("click");
      this.tweens.add({
        targets: this.startBtnContainer,
        scale: 0.94,
        duration: 80,
        yoyo: true,
        onComplete: () => {
          this.scene.start("GameScene", { selectedAnimal: this.selectedAnimal });
        }
      });
    }
    layoutScene(w, h) {
      const compact = h < 460 || w < 640;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);
      const decorScale = compact ? 0.28 : 0.42;
      const decorCoords = [
        { x: w * 0.08, y: h * 0.22, a: -14 },
        { x: w * 0.92, y: h * 0.24, a: 15 },
        { x: w * 0.09, y: h * 0.8, a: 12 },
        { x: w * 0.91, y: h * 0.78, a: -12 }
      ];
      this.decorCards.forEach((c, i) => {
        c.setPosition(decorCoords[i].x, decorCoords[i].y).setScale(decorScale).setAngle(decorCoords[i].a).setVisible(w >= 620);
      });
      const titleY = compact ? h * 0.14 : h * 0.15;
      this.titleContainer.setPosition(w / 2, titleY);
      const titleFontSize = compact ? 28 : Math.min(44, Math.floor(w * 0.042));
      const subFontSize = compact ? 13 : 16;
      this.titleText.setFontSize(titleFontSize).setY(compact ? -8 : -12);
      this.subtitleText.setFontSize(subFontSize).setY(compact ? 18 : 26);
      const ribbonW = Math.min(w - 36, compact ? 370 : 520);
      const ribbonH = compact ? 68 : 96;
      this.titleRibbon.clear();
      this.titleRibbon.fillStyle(5125673, 0.16);
      this.titleRibbon.fillRoundedRect(-ribbonW / 2 + 4, -ribbonH / 2 + 5, ribbonW, ribbonH, 24);
      this.titleRibbon.fillStyle(PALETTE.cream, 0.96);
      this.titleRibbon.fillRoundedRect(-ribbonW / 2, -ribbonH / 2, ribbonW, ribbonH, 24);
      this.titleRibbon.lineStyle(3.5, PALETTE.brownInk, 1);
      this.titleRibbon.strokeRoundedRect(-ribbonW / 2, -ribbonH / 2, ribbonW, ribbonH, 24);
      const promptY = compact ? h * 0.3 : h * 0.3;
      this.promptText.setPosition(w / 2, promptY).setFontSize(compact ? 14 : 18);
      const gap = compact ? 10 : 18;
      const maxTotalW = Math.min(w - 28, compact ? 680 : 760);
      const cardW = Math.min(compact ? 130 : 164, (maxTotalW - gap * 3) / 4);
      const cardH = compact ? Math.min(148, h * 0.37) : Math.min(205, h * 0.32);
      const cardsY = compact ? h * 0.54 : h * 0.53;
      const startX = w / 2 - (cardW * 4 + gap * 3) / 2 + cardW / 2;
      this.charCards.forEach((card, i) => {
        card.cardW = cardW;
        card.cardH = cardH;
        card.container.setPosition(startX + i * (cardW + gap), cardsY);
        const meta = ANIMALS[card.id];
        const targetPortraitH = cardH * 0.56;
        const pScale = targetPortraitH / meta.opaqueHeightPx;
        card.portrait.setPosition(0, cardH * 0.14).setScale(pScale);
        card.nameText.setPosition(0, cardH * 0.27).setFontSize(compact ? 15 : 20);
        card.speciesText.setPosition(0, cardH * 0.4).setFontSize(compact ? 11 : 13);
        card.checkBadge.setPosition(0, -cardH / 2 + 2).setFontSize(compact ? 11 : 12);
        card.container.removeInteractive();
        card.container.setInteractive(
          new import_phaser4.default.Geom.Rectangle(-cardW / 2, -cardH / 2, cardW, cardH),
          import_phaser4.default.Geom.Rectangle.Contains
        );
        card.container.removeAllListeners("pointerdown");
        card.container.removeAllListeners("pointerover");
        card.container.removeAllListeners("pointerout");
        card.container.on("pointerdown", () => {
          gameAudio.unlockAndStartBgm();
          this.selectCharacter(card.id);
        });
        card.container.on("pointerover", () => {
          if (this.selectedAnimal !== card.id) {
            this.tweens.add({ targets: card.container, scale: 1.03, duration: 90 });
          }
        });
        card.container.on("pointerout", () => {
          if (this.selectedAnimal !== card.id) {
            this.tweens.add({ targets: card.container, scale: 1, duration: 90 });
          }
        });
      });
      const btnW = compact ? 220 : 270;
      const btnH = compact ? 48 : 60;
      const btnY = compact ? h * 0.82 : h * 0.79;
      this.startBtnContainer.setPosition(w / 2, btnY);
      this.startBtnText.setFontSize(compact ? 20 : 24);
      this.startBtnHit.setSize(btnW, btnH);
      this.startBtnBg.clear();
      this.startBtnBg.fillStyle(8010542, 0.35);
      this.startBtnBg.fillRoundedRect(-btnW / 2, -btnH / 2 + 5, btnW, btnH, 28);
      this.startBtnBg.fillStyle(PALETTE.coral, 1);
      this.startBtnBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 28);
      this.startBtnBg.lineStyle(3.5, PALETTE.brownInk, 1);
      this.startBtnBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 28);
      this.statsText.setPosition(w / 2, compact ? h * 0.94 : h * 0.91).setFontSize(compact ? 12 : 14);
      this.muteContainer.setPosition(w - 64, 34);
      this.muteBg.clear();
      this.muteBg.fillStyle(PALETTE.cream, 0.94);
      this.muteBg.fillRoundedRect(-48, -22, 96, 44, 16);
      this.muteBg.lineStyle(2.5, PALETTE.brownInk, 1);
      this.muteBg.strokeRoundedRect(-48, -22, 96, 44, 16);
      this.refreshSelectionVisuals();
    }
    refreshSelectionVisuals() {
      for (const card of this.charCards) {
        const meta = ANIMALS[card.id];
        const isSelected = card.id === this.selectedAnimal;
        const { cardW, cardH } = card;
        card.bg.clear();
        card.bg.fillStyle(5125673, isSelected ? 0.24 : 0.14);
        card.bg.fillRoundedRect(-cardW / 2 + 3, -cardH / 2 + 5, cardW, cardH, 18);
        card.bg.fillStyle(isSelected ? 16776695 : PALETTE.parchment, 0.96);
        card.bg.fillRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 18);
        card.bg.lineStyle(isSelected ? 4.5 : 2.5, isSelected ? meta.accentColor : PALETTE.brownInk, 1);
        card.bg.strokeRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 18);
        card.portrait.setFrame(isSelected ? 3 : 0);
        card.checkBadge.setVisible(isSelected);
        card.container.setScale(isSelected ? 1.05 : 1);
      }
    }
    syncWindowGame() {
      if (!window.game) return;
      const meta = ANIMALS[this.selectedAnimal];
      window.game.state = {
        screen: "title",
        score: 0,
        lives: 1,
        player: {
          animalId: this.selectedAnimal,
          name: meta.name,
          handCount: 0,
          hasJoker: false,
          finishedRank: null
        },
        currentTurn: 0,
        turnCount: 0,
        activePlayers: 4,
        phase: "title",
        muted: gameAudio.isMuted()
      };
      window.game.selectCharacter = (id) => this.selectCharacter(id);
      window.game.startGame = () => this.triggerStart();
    }
  };

  // src/main.ts
  var config = {
    type: import_phaser5.default.AUTO,
    parent: "game-container",
    backgroundColor: PALETTE.woodBg,
    scale: {
      mode: import_phaser5.default.Scale.RESIZE,
      autoCenter: import_phaser5.default.Scale.NO_CENTER,
      width: window.innerWidth,
      height: window.innerHeight
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR",
      maxTextures: 1
    },
    scene: [BootScene, TitleScene, GameScene]
  };
  var game = new import_phaser5.default.Game(config);
  game.events.once("ready", () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener("webglcontextlost", (ev) => {
        ev.preventDefault();
      });
    }
  });
  window.game = {
    state: {
      screen: "title",
      score: 0,
      lives: 1,
      player: {
        animalId: "rabbit",
        name: "\u3046\u3055\u307F",
        handCount: 0,
        hasJoker: false,
        finishedRank: null
      },
      currentTurn: 0,
      turnCount: 0,
      activePlayers: 4,
      phase: "boot",
      muted: false
    },
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = 1e3 / 60;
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
    }
  };
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTB2UHA4Ny9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vc3JjL3NjZW5lcy9Cb290U2NlbmUudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvY2FyZFRleHR1cmVzLnRzIiwgIi4uL3NyYy9zdG9yYWdlLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2FtZVNjZW5lLnRzIiwgIi4uL3NyYy9hY29yblNwaW5uZXIudHMiLCAiLi4vc3JjL2RlY2sudHMiLCAiLi4vc3JjL3NjZW5lcy9UaXRsZVNjZW5lLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFBBTEVUVEUgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgeyBCb290U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Cb290U2NlbmUnO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcbmltcG9ydCB7IFRpdGxlU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9UaXRsZVNjZW5lJztcblxuY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICBiYWNrZ3JvdW5kQ29sb3I6IFBBTEVUVEUud29vZEJnLFxuICBzY2FsZToge1xuICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gIH0sXG4gIHJlbmRlcjoge1xuICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgbWF4VGV4dHVyZXM6IDEsXG4gIH0sXG4gIHNjZW5lOiBbQm9vdFNjZW5lLCBUaXRsZVNjZW5lLCBHYW1lU2NlbmVdLFxufTtcblxuY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4vLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbmdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgaWYgKGNhbnZhcykge1xuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9XG59KTtcblxuLy8gRXhwb3NlIHR5cGVkIGRldGVybWluaXN0aWMgZGVidWcvcGxheXRlc3QgaGFuZGxlIG9uIHdpbmRvdy5nYW1lXG53aW5kb3cuZ2FtZSA9IHtcbiAgc3RhdGU6IHtcbiAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgc2NvcmU6IDAsXG4gICAgbGl2ZXM6IDEsXG4gICAgcGxheWVyOiB7XG4gICAgICBhbmltYWxJZDogJ3JhYmJpdCcsXG4gICAgICBuYW1lOiAnXHUzMDQ2XHUzMDU1XHUzMDdGJyxcbiAgICAgIGhhbmRDb3VudDogMCxcbiAgICAgIGhhc0pva2VyOiBmYWxzZSxcbiAgICAgIGZpbmlzaGVkUmFuazogbnVsbCxcbiAgICB9LFxuICAgIGN1cnJlbnRUdXJuOiAwLFxuICAgIHR1cm5Db3VudDogMCxcbiAgICBhY3RpdmVQbGF5ZXJzOiA0LFxuICAgIHBoYXNlOiAnYm9vdCcsXG4gICAgbXV0ZWQ6IGZhbHNlLFxuICB9LFxuICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgIGNvbnN0IGR0ID0gMTAwMCAvIDYwO1xuICAgIGxldCBub3cgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgIG5vdyArPSBkdDtcbiAgICAgIGdhbWUuc3RlcChub3csIGR0KTtcbiAgICB9XG4gIH0sXG4gIHBhdXNlKCkge1xuICAgIGdhbWUubG9vcC5zbGVlcCgpO1xuICB9LFxuICByZXN1bWUoKSB7XG4gICAgZ2FtZS5sb29wLndha2UoKTtcbiAgfSxcbn07XG4iLCAiaW1wb3J0IHR5cGUgeyBBbmltYWxDaGFyYWN0ZXJNZXRhLCBBbmltYWxJZCwgQ2FyZFNwZWNpZXNNZXRhLCBDYXJkU3VpdE1ldGEsIFNhdmVTdGF0cyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgRk9OVF9GQU1JTFkgPVxuICAnXCJIaXJhZ2lubyBNYXJ1IEdvdGhpYyBQcm9OXCIsIFwiWXUgR290aGljXCIsIFwiTWVpcnlvXCIsIFwiUm91bmRlZCBNcGx1cyAxY1wiLCBzYW5zLXNlcmlmJztcblxuZXhwb3J0IGNvbnN0IFBBTEVUVEUgPSB7XG4gIHdvb2RCZzogMHhkOGI2OGMsXG4gIGNyZWFtOiAweGZmZjhlYyxcbiAgY3JlYW1IZXg6ICcjZmZmOGVjJyxcbiAgcGFyY2htZW50OiAweGY3ZWJkNSxcbiAgcGFyY2htZW50SGV4OiAnI2Y3ZWJkNScsXG4gIGJyb3duSW5rOiAweDRlMzYyOSxcbiAgYnJvd25JbmtIZXg6ICcjNGUzNjI5JyxcbiAgc29mdEJyb3duOiAweDdjNWE0NCxcbiAgc29mdEJyb3duSGV4OiAnIzdjNWE0NCcsXG4gIHNhZ2U6IDB4ODlhYTg0LFxuICBzYWdlSGV4OiAnIzg5YWE4NCcsXG4gIHNhZ2VEYXJrOiAweDVjN2Q1OCxcbiAgY29yYWw6IDB4ZTY4NDZlLFxuICBjb3JhbEhleDogJyNlNjg0NmUnLFxuICBjb3JhbEhvdmVyOiAweGYwOTY4MSxcbiAgaG9uZXk6IDB4ZThiNTVkLFxuICBob25leUhleDogJyNlOGI1NWQnLFxuICBsYXZlbmRlcjogMHg4ZTZmYjgsXG4gIGxhdmVuZGVySGV4OiAnIzhlNmZiOCcsXG4gIHN3ZWF0Qmx1ZTogMHg3Y2M2ZjUsXG59O1xuXG5leHBvcnQgY29uc3QgQU5JTUFMUzogUmVjb3JkPEFuaW1hbElkLCBBbmltYWxDaGFyYWN0ZXJNZXRhPiA9IHtcbiAgcmFiYml0OiB7XG4gICAgaWQ6ICdyYWJiaXQnLFxuICAgIG5hbWU6ICdcdTMwNDZcdTMwNTVcdTMwN0YnLFxuICAgIHNwZWNpZXM6ICdcdTMwQTZcdTMwQjVcdTMwQUUnLFxuICAgIHNwcml0ZUtleTogJ2NoYXJfcmFiYml0JyxcbiAgICBzcHJpdGVQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY2hhcl9yYWJiaXRfNHgxLnBuZycsXG4gICAgZnJhbWVXaWR0aDogMjU2LFxuICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgb3BhcXVlSGVpZ2h0UHg6IDI0NyxcbiAgICBhY2NlbnRDb2xvcjogMHhlODhiODQsXG4gICAgYWNjZW50SGV4OiAnI2U4OGI4NCcsXG4gICAgYmdUaW50SGV4OiAnI2ZmZjBlZCcsXG4gICAgdGFnbGluZTogJ1x1MzA4NFx1MzA1NVx1MzA1N1x1MzA0NFx1NjhFRVx1MzA2RVx1MzA0Nlx1MzA1NVx1MzA0RScsXG4gIH0sXG4gIGJlYXI6IHtcbiAgICBpZDogJ2JlYXInLFxuICAgIG5hbWU6ICdcdTMwNEZcdTMwN0VcdTU0MDknLFxuICAgIHNwZWNpZXM6ICdcdTMwQUZcdTMwREUnLFxuICAgIHNwcml0ZUtleTogJ2NoYXJfYmVhcicsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2NoYXJfYmVhcl80eDEucG5nJyxcbiAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICBvcGFxdWVIZWlnaHRQeDogMjQ0LFxuICAgIGFjY2VudENvbG9yOiAweDdjYTY3OCxcbiAgICBhY2NlbnRIZXg6ICcjN2NhNjc4JyxcbiAgICBiZ1RpbnRIZXg6ICcjZWVmNmViJyxcbiAgICB0YWdsaW5lOiAnXHUzMDZFXHUzMDkzXHUzMDczXHUzMDhBXHU1MjlCXHUzMDgyXHUzMDYxJyxcbiAgfSxcbiAgZm94OiB7XG4gICAgaWQ6ICdmb3gnLFxuICAgIG5hbWU6ICdcdTMwNTNcdTMwOTNcdTMwNUYnLFxuICAgIHNwZWNpZXM6ICdcdTMwQURcdTMwQzRcdTMwQ0QnLFxuICAgIHNwcml0ZUtleTogJ2NoYXJfZm94JyxcbiAgICBzcHJpdGVQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY2hhcl9mb3hfNHgxLnBuZycsXG4gICAgZnJhbWVXaWR0aDogNTEyLFxuICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgb3BhcXVlSGVpZ2h0UHg6IDI1MixcbiAgICBhY2NlbnRDb2xvcjogMHhlNTk3NWEsXG4gICAgYWNjZW50SGV4OiAnI2U1OTc1YScsXG4gICAgYmdUaW50SGV4OiAnI2ZmZjRlNicsXG4gICAgdGFnbGluZTogJ1x1MzA2MVx1MzA4N1x1MzA2M1x1MzA3NFx1MzA4QVx1N0I1Nlx1NThFQicsXG4gIH0sXG4gIHNxdWlycmVsOiB7XG4gICAgaWQ6ICdzcXVpcnJlbCcsXG4gICAgbmFtZTogJ1x1MzA4QVx1MzA1OVx1MzA1MScsXG4gICAgc3BlY2llczogJ1x1MzBFQVx1MzBCOScsXG4gICAgc3ByaXRlS2V5OiAnY2hhcl9zcXVpcnJlbCcsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2NoYXJfc3F1aXJyZWxfNHgxLnBuZycsXG4gICAgZnJhbWVXaWR0aDogMjU2LFxuICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgb3BhcXVlSGVpZ2h0UHg6IDI0NixcbiAgICBhY2NlbnRDb2xvcjogMHhjMjhhNTksXG4gICAgYWNjZW50SGV4OiAnI2MyOGE1OScsXG4gICAgYmdUaW50SGV4OiAnI2ZhZjBlNCcsXG4gICAgdGFnbGluZTogJ1x1NTE0M1x1NkMxN1x1MzA0NFx1MzA2M1x1MzA3MVx1MzA0NFx1MzA2RVx1NjcyOFx1NzY3Qlx1MzA4QScsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQU5JTUFMX0xJU1Q6IEFuaW1hbElkW10gPSBbJ3JhYmJpdCcsICdiZWFyJywgJ2ZveCcsICdzcXVpcnJlbCddO1xuXG5leHBvcnQgY29uc3QgQ0FSRF9TVUlUUzogQ2FyZFN1aXRNZXRhW10gPSBbXG4gIHsgaWQ6ICdzcGFkZScsIHN5bWJvbDogJ1x1MjY2MCcsIGNvbG9ySGV4OiAnIzJmMjkyOCcsIGlzUmVkOiBmYWxzZSwgbGFiZWxKYTogJ1x1MzBCOVx1MzBEQVx1MzBGQ1x1MzBDOScgfSxcbiAgeyBpZDogJ2hlYXJ0Jywgc3ltYm9sOiAnXHUyNjY1JywgY29sb3JIZXg6ICcjZDQzZjQ4JywgaXNSZWQ6IHRydWUsIGxhYmVsSmE6ICdcdTMwQ0ZcdTMwRkNcdTMwQzgnIH0sXG4gIHsgaWQ6ICdkaWFtb25kJywgc3ltYm9sOiAnXHUyNjY2JywgY29sb3JIZXg6ICcjZDQzZjQ4JywgaXNSZWQ6IHRydWUsIGxhYmVsSmE6ICdcdTMwQzBcdTMwQTRcdTMwRTQnIH0sXG4gIHsgaWQ6ICdjbHViJywgc3ltYm9sOiAnXHUyNjYzJywgY29sb3JIZXg6ICcjMmYyOTI4JywgaXNSZWQ6IGZhbHNlLCBsYWJlbEphOiAnXHUzMEFGXHUzMEU5XHUzMEQ2JyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENBUkRfU1BFQ0lFUzogQ2FyZFNwZWNpZXNNZXRhW10gPSBbXG4gIHsgcmFuazogMSwgcmFua0xhYmVsOiAnQScsIGZyYW1lSW5kZXg6IDAsIG5hbWU6ICdcdTMwQ0ZcdTMwRUFcdTMwQ0RcdTMwQkFcdTMwREYnLCBib3JkZXJDb2xvcjogJyNjOTkzNmInLCBwYXN0ZWxCZzogJyNmZGY0ZWInIH0sXG4gIHsgcmFuazogMiwgcmFua0xhYmVsOiAnMicsIGZyYW1lSW5kZXg6IDEsIG5hbWU6ICdcdTMwRDVcdTMwQUZcdTMwRURcdTMwQTYnLCBib3JkZXJDb2xvcjogJyNhNjgyNjUnLCBwYXN0ZWxCZzogJyNmOWYyZWEnIH0sXG4gIHsgcmFuazogMywgcmFua0xhYmVsOiAnMycsIGZyYW1lSW5kZXg6IDIsIG5hbWU6ICdcdTMwRDBcdTMwRjNcdTMwRDMnLCBib3JkZXJDb2xvcjogJyNkOTlhNmMnLCBwYXN0ZWxCZzogJyNmZWY1ZWMnIH0sXG4gIHsgcmFuazogNCwgcmFua0xhYmVsOiAnNCcsIGZyYW1lSW5kZXg6IDMsIG5hbWU6ICdcdTMwQkZcdTMwQ0NcdTMwQUQnLCBib3JkZXJDb2xvcjogJyM5YzdkNjMnLCBwYXN0ZWxCZzogJyNmNmYwZTgnIH0sXG4gIHsgcmFuazogNSwgcmFua0xhYmVsOiAnNScsIGZyYW1lSW5kZXg6IDQsIG5hbWU6ICdcdTMwQUJcdTMwQThcdTMwRUInLCBib3JkZXJDb2xvcjogJyM3ZWIzNzYnLCBwYXN0ZWxCZzogJyNlZmY4ZWQnIH0sXG4gIHsgcmFuazogNiwgcmFua0xhYmVsOiAnNicsIGZyYW1lSW5kZXg6IDUsIG5hbWU6ICdcdTMwRDJcdTMwRThcdTMwQjMnLCBib3JkZXJDb2xvcjogJyNlMGI4NTMnLCBwYXN0ZWxCZzogJyNmZWZhZTgnIH0sXG4gIHsgcmFuazogNywgcmFua0xhYmVsOiAnNycsIGZyYW1lSW5kZXg6IDYsIG5hbWU6ICdcdTMwREZcdTMwQjFcdTMwQ0RcdTMwQjMnLCBib3JkZXJDb2xvcjogJyNkOThmNzMnLCBwYXN0ZWxCZzogJyNmZGYyZWQnIH0sXG4gIHsgcmFuazogOCwgcmFua0xhYmVsOiAnOCcsIGZyYW1lSW5kZXg6IDcsIG5hbWU6ICdcdTMwQjdcdTMwRDBcdTMwQTRcdTMwQ0MnLCBib3JkZXJDb2xvcjogJyNkOWExNjInLCBwYXN0ZWxCZzogJyNmZWY2ZWEnIH0sXG4gIHsgcmFuazogOSwgcmFua0xhYmVsOiAnOScsIGZyYW1lSW5kZXg6IDgsIG5hbWU6ICdcdTMwQTJcdTMwRDJcdTMwRUInLCBib3JkZXJDb2xvcjogJyNlMGIwNGUnLCBwYXN0ZWxCZzogJyNmZWY4ZTYnIH0sXG4gIHsgcmFuazogMTAsIHJhbmtMYWJlbDogJzEwJywgZnJhbWVJbmRleDogOSwgbmFtZTogJ1x1MzBCM1x1MzBBMlx1MzBFOScsIGJvcmRlckNvbG9yOiAnIzhlOWVhOCcsIHBhc3RlbEJnOiAnI2YxZjVmNycgfSxcbiAgeyByYW5rOiAxMSwgcmFua0xhYmVsOiAnSicsIGZyYW1lSW5kZXg6IDEwLCBuYW1lOiAnXHUzMEFCXHUzMEVGXHUzMEE2XHUzMEJEJywgYm9yZGVyQ29sb3I6ICcjYjU4ZDcyJywgcGFzdGVsQmc6ICcjZjlmMmVjJyB9LFxuICB7IHJhbms6IDEyLCByYW5rTGFiZWw6ICdRJywgZnJhbWVJbmRleDogMTEsIG5hbWU6ICdcdTMwQ0RcdTMwQkFcdTMwREYnLCBib3JkZXJDb2xvcjogJyNiODk2ODQnLCBwYXN0ZWxCZzogJyNmYWYzZWYnIH0sXG4gIHsgcmFuazogMTMsIHJhbmtMYWJlbDogJ0snLCBmcmFtZUluZGV4OiAtMSwgbmFtZTogJ1x1MzBFOVx1MzBBNFx1MzBBQVx1MzBGMycsIGJvcmRlckNvbG9yOiAnI2Q5OWE0NScsIHBhc3RlbEJnOiAnI2ZlZjZlNCcgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NUQVRTOiBTYXZlU3RhdHMgPSB7XG4gIGdhbWVzUGxheWVkOiAwLFxuICB3aW5zOiAwLFxuICBqb2tlckxvc3NlczogMCxcbiAgYmVzdFJhbms6IG51bGwsXG59O1xuXG5leHBvcnQgY29uc3QgU1RPUkFHRV9LRVlfU1RBVFMgPSAnbW9yaXBhY2hpX3N0YXRzX3YxJztcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBiYWtlQ2FyZFRleHR1cmVzIH0gZnJvbSAnLi4vY2FyZFRleHR1cmVzJztcbmltcG9ydCB7IEFOSU1BTF9MSVNULCBBTklNQUxTLCBGT05UX0ZBTUlMWSwgUEFMRVRURSB9IGZyb20gJy4uL2NvbmZpZyc7XG5pbXBvcnQgeyBoeWRyYXRlU3RhdHMgfSBmcm9tICcuLi9zdG9yYWdlJztcblxuZXhwb3J0IGNsYXNzIEJvb3RTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdCb290U2NlbmUnKTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcihQQUxFVFRFLndvb2RCZyk7XG5cbiAgICBjb25zdCBsb2FkaW5nVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3aWR0aCAvIDIsIGhlaWdodCAvIDIsICdcdTMwODJcdTMwOEFcdTMwRDFcdTMwQzFcdTMwRDBcdTMwRDBcdTYyOUNcdTMwNERcXG5cdTMwNThcdTMwODVcdTMwOTNcdTMwNzNcdTMwNjFcdTMwODVcdTMwNDYuLi4nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzI2cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLmxvYWQub24oJ2NvbXBsZXRlJywgKCkgPT4ge1xuICAgICAgbG9hZGluZ1RleHQuZGVzdHJveSgpO1xuICAgIH0pO1xuXG4gICAgLy8gQmFja2dyb3VuZFxuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfZm9yZXN0X3RhYmxlJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9mb3Jlc3RfdGFibGUucG5nJyk7XG5cbiAgICAvLyA0IGFuaW1hbCBleHByZXNzaW9uIHNwcml0ZXNoZWV0cyAoNCBmcmFtZXMgaW4gMSByb3c6IDA9bmV1dHJhbCwgMT1uZXJ2b3VzLCAyPXNob2NrZWQsIDM9am95ZnVsKVxuICAgIGZvciAoY29uc3QgaWQgb2YgQU5JTUFMX0xJU1QpIHtcbiAgICAgIGNvbnN0IG1ldGEgPSBBTklNQUxTW2lkXTtcbiAgICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldChtZXRhLnNwcml0ZUtleSwgbWV0YS5zcHJpdGVQYXRoLCB7XG4gICAgICAgIGZyYW1lV2lkdGg6IG1ldGEuZnJhbWVXaWR0aCxcbiAgICAgICAgZnJhbWVIZWlnaHQ6IG1ldGEuZnJhbWVIZWlnaHQsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBSYXcgY2FyZCBhcnQgdXNlZCB0byBiYWtlIHBvd2VyLW9mLXR3byBjYXJkIHRleHR1cmVzXG4gICAgdGhpcy5sb2FkLmltYWdlKCdyYXdfY2FyZF9iYWNrJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmRfYmFjay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Jhd19jYXJkX2FuaW1hbHMnLCAnYXNzZXRzL3Nwcml0ZXMvY2FyZF9hbmltYWxzXzR4NC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Jhd19jYXJkX2xpb24nLCAnYXNzZXRzL3Nwcml0ZXMvY2FyZF9saW9uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmF3X2NhcmRfam9rZXInLCAnYXNzZXRzL3Nwcml0ZXMvY2FyZF9qb2tlci5wbmcnKTtcbiAgfVxuXG4gIGFzeW5jIGNyZWF0ZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBiYWtlQ2FyZFRleHR1cmVzKHRoaXMpO1xuXG4gICAgLy8gS2ljayBvZmYgYXVkaW8gcHJlbG9hZCBhbmQgcGVyc2lzdGVudCBzdGF0cyBoeWRyYXRpb24gaW4gcGFyYWxsZWxcbiAgICBhd2FpdCBQcm9taXNlLmFsbChbZ2FtZUF1ZGlvLnByZWxvYWQoKS5jYXRjaCgoKSA9PiB7fSksIGh5ZHJhdGVTdGF0cygpXSk7XG5cbiAgICB0aGlzLnNjZW5lLnN0YXJ0KCdUaXRsZVNjZW5lJyk7XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2ZvcmVzdC5tcDMnLFxuICBkcmF3OiAnYXNzZXRzL2F1ZGlvL3NmeF9kcmF3LndhdicsXG4gIHRpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3RpY2sud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gIHBhaXI6ICdhc3NldHMvYXVkaW8vc2Z4X3BhaXIud2F2JyxcbiAgc2h1ZmZsZTogJ2Fzc2V0cy9hdWRpby9zZnhfc2h1ZmZsZS53YXYnLFxuICBqb2tlcjogJ2Fzc2V0cy9hdWRpby9zZnhfam9rZXIud2F2JyxcbiAgYWdhcmk6ICdhc3NldHMvYXVkaW8vc2Z4X2FnYXJpLndhdicsXG4gIGZhbmZhcmU6ICdhc3NldHMvYXVkaW8vc2Z4X2ZhbmZhcmUud2F2JyxcbiAgYWNvcm5TcGluOiAnYXNzZXRzL2F1ZGlvL3NmeF9hY29ybl9zcGluLndhdicsXG4gIGFjb3JuQ2xhY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2Fjb3JuX2NsYWNrLndhdicsXG59O1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdkcmF3J1xuICB8ICd0aWNrJ1xuICB8ICdjbGljaydcbiAgfCAncGFpcidcbiAgfCAnc2h1ZmZsZSdcbiAgfCAnam9rZXInXG4gIHwgJ2FnYXJpJ1xuICB8ICdmYW5mYXJlJ1xuICB8ICdhY29yblNwaW4nXG4gIHwgJ2Fjb3JuQ2xhY2snO1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIHJlYWRvbmx5IG1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgc2Z4Vm9sdW1lOiAwLjc4LFxuICAgIG11dGVTdG9yYWdlS2V5OiAnbW9yaXBhY2hpX211dGVfdjEnLFxuICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDAsXG4gIH0pO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkdWNrVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoVFJBQ0tTKTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgcmF0ZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KGtleSwgb3B0cyk7XG4gIH1cblxuICBwbGF5Sm9rZXJTaG9jaygpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICAvLyBCcmllZmx5IGR1Y2sgQkdNIHNvIHRoZSBjb21pY2FsIHNob2NrIGxhbmRzIHdpdGggcHVuY2hcbiAgICBpZiAoIXRoaXMubWdyLmlzTXV0ZWQoKSkge1xuICAgICAgdGhpcy5tZ3Iuc2V0QmdtVm9sdW1lKDAuMDgpO1xuICAgICAgaWYgKHRoaXMuZHVja1RpbWVyICE9PSBudWxsKSB7XG4gICAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5kdWNrVGltZXIpO1xuICAgICAgfVxuICAgICAgdGhpcy5kdWNrVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHRoaXMubWdyLnNldEJnbVZvbHVtZSgwLjM2KTtcbiAgICAgICAgdGhpcy5kdWNrVGltZXIgPSBudWxsO1xuICAgICAgfSwgMTI1MCk7XG4gICAgfVxuICAgIHRoaXMubWdyLnBsYXlTZngoJ2pva2VyJywgeyB2b2x1bWU6IDAuOTUgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIHJldHVybiB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGdhbWVBdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDQVJEX1NQRUNJRVMsIENBUkRfU1VJVFMsIEZPTlRfRkFNSUxZIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHR5cGUgeyBDYXJkU3VpdCB9IGZyb20gJy4vdHlwZXMnO1xuXG4vKipcbiAqIEFsbCA1NCBjYXJkcyAoYmFjayArIDUyIHN0YW5kYXJkIHBsYXlpbmcgY2FyZHMgKyBKb2tlcikgYXJlIGJha2VkIGludG8gT05FIHNpbmdsZVxuICogMjA0OHgyMDQ4IHBvd2VyLW9mLXR3byBDYW52YXNUZXh0dXJlICgnY2FyZHNfc2hlZXQnLCA4eDggZ3JpZCBvZiAyNTZ4MjU2IGNlbGxzKS5cbiAqIFVzaW5nIGEgc2luZ2xlIFBPVCBhdGxhcyBrZWVwcyBXZWJHTCBtaXBtYXBzIGNyaXNwIGFuZCBndWFyYW50ZWVzIHNpbmdsZS10ZXh0dXJlXG4gKiBiYXRjaGluZyB3aXRoIHplcm8gbXVsdGktQ2FudmFzVGV4dHVyZSBkcml2ZXIgZ2xpdGNoZXMuXG4gKi9cbmV4cG9ydCBjb25zdCBDQVJEX1NIRUVUX0tFWSA9ICdjYXJkc19zaGVldCc7XG5leHBvcnQgY29uc3QgQ0FSRF9URVhfU0laRSA9IDI1NjtcbmV4cG9ydCBjb25zdCBDQVJEX0FUTEFTX0NPTFMgPSA4O1xuZXhwb3J0IGNvbnN0IENBUkRfQVRMQVNfU0laRSA9IENBUkRfVEVYX1NJWkUgKiBDQVJEX0FUTEFTX0NPTFM7IC8vIDIwNDhcbmV4cG9ydCBjb25zdCBDQVJEX1JFQ1QgPSB7IHg6IDM4LCB5OiA0LCB3OiAxODAsIGg6IDI0OCwgcmFkaXVzOiAxOCB9O1xuXG5leHBvcnQgY29uc3QgQ0FSRF9GUkFNRV9CQUNLID0gJ2JhY2snO1xuZXhwb3J0IGNvbnN0IENBUkRfRlJBTUVfSk9LRVIgPSAnam9rZXInO1xuZXhwb3J0IGZ1bmN0aW9uIGNhcmRGYWNlRnJhbWUoc3VpdDogQ2FyZFN1aXQsIHJhbms6IG51bWJlcik6IHN0cmluZyB7XG4gIHJldHVybiBgZmFjZV8ke3N1aXR9XyR7cmFua31gO1xufVxuXG5mdW5jdGlvbiByb3VuZFJlY3RQYXRoKFxuICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgeDogbnVtYmVyLFxuICB5OiBudW1iZXIsXG4gIHc6IG51bWJlcixcbiAgaDogbnVtYmVyLFxuICByOiBudW1iZXIsXG4pOiB2b2lkIHtcbiAgY3R4LmJlZ2luUGF0aCgpO1xuICBjdHgubW92ZVRvKHggKyByLCB5KTtcbiAgY3R4LmxpbmVUbyh4ICsgdyAtIHIsIHkpO1xuICBjdHgucXVhZHJhdGljQ3VydmVUbyh4ICsgdywgeSwgeCArIHcsIHkgKyByKTtcbiAgY3R4LmxpbmVUbyh4ICsgdywgeSArIGggLSByKTtcbiAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oeCArIHcsIHkgKyBoLCB4ICsgdyAtIHIsIHkgKyBoKTtcbiAgY3R4LmxpbmVUbyh4ICsgciwgeSArIGgpO1xuICBjdHgucXVhZHJhdGljQ3VydmVUbyh4LCB5ICsgaCwgeCwgeSArIGggLSByKTtcbiAgY3R4LmxpbmVUbyh4LCB5ICsgcik7XG4gIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHgsIHksIHggKyByLCB5KTtcbiAgY3R4LmNsb3NlUGF0aCgpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFrZUNhcmRUZXh0dXJlcyhzY2VuZTogUGhhc2VyLlNjZW5lKTogdm9pZCB7XG4gIGlmICghc2NlbmUudGV4dHVyZXMuZXhpc3RzKENBUkRfU0hFRVRfS0VZKSkge1xuICAgIGNvbnN0IHRleCA9IHNjZW5lLnRleHR1cmVzLmNyZWF0ZUNhbnZhcyhDQVJEX1NIRUVUX0tFWSwgQ0FSRF9BVExBU19TSVpFLCBDQVJEX0FUTEFTX1NJWkUpO1xuICAgIGlmICh0ZXgpIHtcbiAgICAgIGNvbnN0IGN0eCA9IHRleC5nZXRDb250ZXh0KCk7XG4gICAgICBjdHguY2xlYXJSZWN0KDAsIDAsIENBUkRfQVRMQVNfU0laRSwgQ0FSRF9BVExBU19TSVpFKTtcblxuICAgICAgY29uc3QgeyB4LCB5LCB3LCBoLCByYWRpdXMgfSA9IENBUkRfUkVDVDtcblxuICAgICAgLy8gQ2VsbCAwICgwLCAwKTogQ2FyZCBiYWNrXG4gICAgICB7XG4gICAgICAgIGNvbnN0IG94ID0gMDtcbiAgICAgICAgY29uc3Qgb3kgPSAwO1xuICAgICAgICBjb25zdCBzcmNJbWcgPSBzY2VuZS50ZXh0dXJlcy5nZXQoJ3Jhd19jYXJkX2JhY2snKS5nZXRTb3VyY2VJbWFnZSgpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgIGN0eC50cmFuc2xhdGUob3gsIG95KTtcbiAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgcm91bmRSZWN0UGF0aChjdHgsIHgsIHksIHcsIGgsIHJhZGl1cyk7XG4gICAgICAgIGN0eC5jbGlwKCk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2Y4ZjJlNCc7XG4gICAgICAgIGN0eC5maWxsUmVjdCh4LCB5LCB3LCBoKTtcbiAgICAgICAgY3R4LmRyYXdJbWFnZShzcmNJbWcsIDExLCAxNjgsIDIzMywgMzM5LCB4ICsgMiwgeSArIDIsIHcgLSA0LCBoIC0gNCk7XG4gICAgICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAgICAgcm91bmRSZWN0UGF0aChjdHgsIHggKyAxLCB5ICsgMSwgdyAtIDIsIGggLSAyLCByYWRpdXMpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzVhNDEzMic7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAzLjU7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcblxuICAgICAgICB0ZXguYWRkKENBUkRfRlJBTUVfQkFDSywgMCwgb3gsIG95LCBDQVJEX1RFWF9TSVpFLCBDQVJEX1RFWF9TSVpFKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2VsbHMgMS4uNTI6IDQgc3VpdHMgeCAxMyByYW5rcyAoQS4uSykgd2l0aCBjb3p5IGFuaW1hbCBhcnRcbiAgICAgIGNvbnN0IGFuaW1hbHNJbWcgPSBzY2VuZS50ZXh0dXJlcy5nZXQoJ3Jhd19jYXJkX2FuaW1hbHMnKS5nZXRTb3VyY2VJbWFnZSgpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gICAgICBjb25zdCBsaW9uSW1nID0gc2NlbmUudGV4dHVyZXMuZ2V0KCdyYXdfY2FyZF9saW9uJykuZ2V0U291cmNlSW1hZ2UoKSBhcyBIVE1MSW1hZ2VFbGVtZW50O1xuXG4gICAgICBsZXQgY2VsbElkeCA9IDE7XG4gICAgICBmb3IgKGNvbnN0IHN1aXQgb2YgQ0FSRF9TVUlUUykge1xuICAgICAgICBmb3IgKGNvbnN0IHNwZWNpZXMgb2YgQ0FSRF9TUEVDSUVTKSB7XG4gICAgICAgICAgY29uc3Qgb3ggPSAoY2VsbElkeCAlIENBUkRfQVRMQVNfQ09MUykgKiBDQVJEX1RFWF9TSVpFO1xuICAgICAgICAgIGNvbnN0IG95ID0gTWF0aC5mbG9vcihjZWxsSWR4IC8gQ0FSRF9BVExBU19DT0xTKSAqIENBUkRfVEVYX1NJWkU7XG4gICAgICAgICAgY2VsbElkeCsrO1xuXG4gICAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgICBjdHgudHJhbnNsYXRlKG94LCBveSk7XG5cbiAgICAgICAgICAvLyBCYXNlIGNyZWFtIGNhcmRcbiAgICAgICAgICByb3VuZFJlY3RQYXRoKGN0eCwgeCwgeSwgdywgaCwgcmFkaXVzKTtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNmZmZhZjAnO1xuICAgICAgICAgIGN0eC5maWxsKCk7XG5cbiAgICAgICAgICAvLyBJbm5lciBwYXN0ZWwgcm91bmRlZCBmcmFtZVxuICAgICAgICAgIHJvdW5kUmVjdFBhdGgoY3R4LCB4ICsgOSwgeSArIDksIHcgLSAxOCwgaCAtIDE4LCByYWRpdXMgLSA2KTtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gc3BlY2llcy5wYXN0ZWxCZztcbiAgICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IHN1aXQuaXNSZWQgPyAnI2RmYTNhMCcgOiBzcGVjaWVzLmJvcmRlckNvbG9yO1xuICAgICAgICAgIGN0eC5saW5lV2lkdGggPSAyLjg7XG4gICAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgICAgLy8gU3VidGxlIHdoaXRlIGNpcmN1bGFyIG1lZGFsbGlvbiBiZWhpbmQgdGhlIGFuaW1hbCBpY29uXG4gICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIGN0eC5hcmMoeCArIHcgLyAyLCB5ICsgMTIyLCA0OCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNTUsIDI1NSwgMjU1LCAwLjg0KSc7XG4gICAgICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgICAgIC8vIERyYXcgYW5pbWFsIGhlYWQgaWNvbiAoNHg0IHNoZWV0IGZvciByYW5rcyAxLi4xMiwgbGlvbiBpY29uIGZvciBLPTEzKVxuICAgICAgICAgIGlmIChzcGVjaWVzLmZyYW1lSW5kZXggPj0gMCkge1xuICAgICAgICAgICAgY29uc3QgY29sID0gc3BlY2llcy5mcmFtZUluZGV4ICUgNDtcbiAgICAgICAgICAgIGNvbnN0IHJvdyA9IE1hdGguZmxvb3Ioc3BlY2llcy5mcmFtZUluZGV4IC8gNCk7XG4gICAgICAgICAgICBjb25zdCBzeCA9IGNvbCAqIDUxMiArIDg2O1xuICAgICAgICAgICAgY29uc3Qgc3kgPSByb3cgKiA1MTIgKyAyNDU7XG4gICAgICAgICAgICBjb25zdCBzdyA9IDM0MDtcbiAgICAgICAgICAgIGNvbnN0IHNoID0gMjY3O1xuICAgICAgICAgICAgY3R4LmRyYXdJbWFnZShhbmltYWxzSW1nLCBzeCwgc3ksIHN3LCBzaCwgeCArIDMxLCB5ICsgNzYsIDExOCwgOTMpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjdHguZHJhd0ltYWdlKGxpb25JbWcsIDAsIDAsIGxpb25JbWcud2lkdGgsIGxpb25JbWcuaGVpZ2h0LCB4ICsgNDEsIHkgKyA3MywgOTgsIDk4KTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBUb3AtbGVmdCBjb3JuZXIgaW5kZXg6IGJvbGQgcmFuayArIHN1aXQgc3ltYm9sIHN0YWNrZWQgdmVydGljYWxseSAoY2xlYXJseSBsZWdpYmxlIGluIGZhbm5lZCBoYW5kcylcbiAgICAgICAgICBjb25zdCByYW5rRm9udFNpemUgPSBzcGVjaWVzLnJhbmtMYWJlbC5sZW5ndGggPiAxID8gMjMgOiAyNztcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gc3VpdC5jb2xvckhleDtcbiAgICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICd0b3AnO1xuICAgICAgICAgIGN0eC5mb250ID0gYDkwMCAke3JhbmtGb250U2l6ZX1weCAke0ZPTlRfRkFNSUxZfWA7XG4gICAgICAgICAgY3R4LmZpbGxUZXh0KHNwZWNpZXMucmFua0xhYmVsLCB4ICsgMjgsIHkgKyAxNCk7XG4gICAgICAgICAgY3R4LmZvbnQgPSBgOTAwIDIycHggJHtGT05UX0ZBTUlMWX1gO1xuICAgICAgICAgIGN0eC5maWxsVGV4dChzdWl0LnN5bWJvbCwgeCArIDI4LCB5ICsgNDIpO1xuXG4gICAgICAgICAgLy8gU3VidGxlIHRvcC1yaWdodCBzdWl0IHBpcCBmb3IgYmFsYW5jZWQgcGxheWluZy1jYXJkIHJlYWRhYmlsaXR5XG4gICAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgICBjdHguZ2xvYmFsQWxwaGEgPSAwLjg1O1xuICAgICAgICAgIGN0eC5mb250ID0gYDkwMCAxOXB4ICR7Rk9OVF9GQU1JTFl9YDtcbiAgICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICd0b3AnO1xuICAgICAgICAgIGN0eC5maWxsVGV4dChzdWl0LnN5bWJvbCwgeCArIHcgLSAyNSwgeSArIDE3KTtcbiAgICAgICAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgICAgICAgLy8gQm90dG9tLXJpZ2h0IGludmVydGVkIGNvcm5lciBpbmRleFxuICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgY3R4LnRyYW5zbGF0ZSh4ICsgdyAtIDI4LCB5ICsgaCAtIDE0KTtcbiAgICAgICAgICBjdHgucm90YXRlKE1hdGguUEkpO1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSBzdWl0LmNvbG9ySGV4O1xuICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgICAgICAgY3R4LmZvbnQgPSBgOTAwICR7cmFua0ZvbnRTaXplfXB4ICR7Rk9OVF9GQU1JTFl9YDtcbiAgICAgICAgICBjdHguZmlsbFRleHQoc3BlY2llcy5yYW5rTGFiZWwsIDAsIDApO1xuICAgICAgICAgIGN0eC5mb250ID0gYDkwMCAyMnB4ICR7Rk9OVF9GQU1JTFl9YDtcbiAgICAgICAgICBjdHguZmlsbFRleHQoc3VpdC5zeW1ib2wsIDAsIDI4KTtcbiAgICAgICAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgICAgICAgLy8gQW5pbWFsIG5hbWUgYmVsb3cgbWVkYWxsaW9uIChjZW50ZXJlZCBjbGVhbmx5IGNsZWFyIG9mIGJvdHRvbS1yaWdodCBpbmRleClcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJyM1YTQxMzInO1xuICAgICAgICAgIGN0eC5mb250ID0gYDcwMCAxNHB4ICR7Rk9OVF9GQU1JTFl9YDtcbiAgICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgICAgIGN0eC5maWxsVGV4dChzcGVjaWVzLm5hbWUsIHggKyB3IC8gMiAtIDQsIHkgKyAxOTApO1xuXG4gICAgICAgICAgLy8gT3V0ZXIgc3Rvcnlib29rIGluayBib3JkZXJcbiAgICAgICAgICByb3VuZFJlY3RQYXRoKGN0eCwgeCArIDEsIHkgKyAxLCB3IC0gMiwgaCAtIDIsIHJhZGl1cyk7XG4gICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyM1YTQxMzInO1xuICAgICAgICAgIGN0eC5saW5lV2lkdGggPSAzLjU7XG4gICAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgICAgY3R4LnJlc3RvcmUoKTtcblxuICAgICAgICAgIHRleC5hZGQoY2FyZEZhY2VGcmFtZShzdWl0LmlkLCBzcGVjaWVzLnJhbmspLCAwLCBveCwgb3ksIENBUkRfVEVYX1NJWkUsIENBUkRfVEVYX1NJWkUpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIENlbGwgNTM6IEpva2VyIChcIlx1MzBEMFx1MzBEMFwiKSBjYXJkIGZhY2VcbiAgICAgIHtcbiAgICAgICAgY29uc3Qgb3ggPSAoY2VsbElkeCAlIENBUkRfQVRMQVNfQ09MUykgKiBDQVJEX1RFWF9TSVpFO1xuICAgICAgICBjb25zdCBveSA9IE1hdGguZmxvb3IoY2VsbElkeCAvIENBUkRfQVRMQVNfQ09MUykgKiBDQVJEX1RFWF9TSVpFO1xuICAgICAgICBjb25zdCBqb2tlckltZyA9IHNjZW5lLnRleHR1cmVzLmdldCgncmF3X2NhcmRfam9rZXInKS5nZXRTb3VyY2VJbWFnZSgpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG5cbiAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgY3R4LnRyYW5zbGF0ZShveCwgb3kpO1xuXG4gICAgICAgIHJvdW5kUmVjdFBhdGgoY3R4LCB4LCB5LCB3LCBoLCByYWRpdXMpO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KHgsIHksIHgsIHkgKyBoKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJyNmM2U4ZmYnKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJyNlNGQyZjgnKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsKCk7XG5cbiAgICAgICAgcm91bmRSZWN0UGF0aChjdHgsIHggKyA5LCB5ICsgOSwgdyAtIDE4LCBoIC0gMTgsIHJhZGl1cyAtIDYpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzdlNWJhNic7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAzLjU7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMoeCArIHcgLyAyLCB5ICsgaCAqIDAuNSwgNTgsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1NSwgMjUwLCAyMzUsIDAuODUpJztcbiAgICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgICBjdHguZHJhd0ltYWdlKGpva2VySW1nLCA0NCwgNDAsIDE2OCwgMjEyLCB4ICsgMjYsIHkgKyA0OCwgMTI4LCAxNTApO1xuXG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzVjMzQ4NSc7XG4gICAgICAgIGN0eC5mb250ID0gYDkwMCAyMnB4ICR7Rk9OVF9GQU1JTFl9YDtcbiAgICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgICAgIGN0eC5maWxsVGV4dCgnXHUyNjA1IFx1MzBEMFx1MzBEMCBcdTI2MDUnLCB4ICsgdyAvIDIsIHkgKyAxOCk7XG5cbiAgICAgICAgY3R4LmZvbnQgPSBgODAwIDE3cHggJHtGT05UX0ZBTUlMWX1gO1xuICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ2JvdHRvbSc7XG4gICAgICAgIGN0eC5maWxsVGV4dCgnSk9LRVInLCB4ICsgdyAvIDIsIHkgKyBoIC0gMTYpO1xuXG4gICAgICAgIHJvdW5kUmVjdFBhdGgoY3R4LCB4ICsgMSwgeSArIDEsIHcgLSAyLCBoIC0gMiwgcmFkaXVzKTtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyM0YzMyNjYnO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gNDtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAgICAgdGV4LmFkZChDQVJEX0ZSQU1FX0pPS0VSLCAwLCBveCwgb3ksIENBUkRfVEVYX1NJWkUsIENBUkRfVEVYX1NJWkUpO1xuICAgICAgfVxuXG4gICAgICB0ZXgucmVmcmVzaCgpO1xuICAgIH1cbiAgfVxuXG4gIC8vIEN1dGUgd2F0ZXJjb2xvciBzd2VhdCBkcm9wIHRleHR1cmUgKDY0eDY0IFBPVClcbiAgaWYgKCFzY2VuZS50ZXh0dXJlcy5leGlzdHMoJ3VpX3N3ZWF0X2Ryb3AnKSkge1xuICAgIGNvbnN0IHRleCA9IHNjZW5lLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygndWlfc3dlYXRfZHJvcCcsIDY0LCA2NCk7XG4gICAgaWYgKHRleCkge1xuICAgICAgY29uc3QgY3R4ID0gdGV4LmdldENvbnRleHQoKTtcbiAgICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgNjQsIDY0KTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMzIsIDYpO1xuICAgICAgY3R4LmJlemllckN1cnZlVG8oNDgsIDI4LCA1MiwgNDIsIDMyLCA1Nik7XG4gICAgICBjdHguYmV6aWVyQ3VydmVUbygxMiwgNDIsIDE2LCAyOCwgMzIsIDYpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgzMiwgNiwgMzIsIDU2KTtcbiAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICcjYzhlY2ZmJyk7XG4gICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAnIzU4YjRlYicpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyMzODZmOTQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDM7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5lbGxpcHNlKDI2LCAzNCwgNCwgOCwgLTAuMjUsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNTUsMjU1LDI1NSwwLjg1KSc7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgdGV4LnJlZnJlc2goKTtcbiAgICB9XG4gIH1cblxuICAvLyBQYXN0ZWwgc3RhciBzcGFya2xlIHBhcnRpY2xlIHRleHR1cmUgKDY0eDY0IFBPVClcbiAgaWYgKCFzY2VuZS50ZXh0dXJlcy5leGlzdHMoJ3VpX3NwYXJrbGUnKSkge1xuICAgIGNvbnN0IHRleCA9IHNjZW5lLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygndWlfc3BhcmtsZScsIDY0LCA2NCk7XG4gICAgaWYgKHRleCkge1xuICAgICAgY29uc3QgY3R4ID0gdGV4LmdldENvbnRleHQoKTtcbiAgICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgNjQsIDY0KTtcbiAgICAgIGN0eC50cmFuc2xhdGUoMzIsIDMyKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgODsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHIgPSBpICUgMiA9PT0gMCA/IDI2IDogMTA7XG4gICAgICAgIGNvbnN0IGEgPSAoaSAqIE1hdGguUEkpIC8gNDtcbiAgICAgICAgaWYgKGkgPT09IDApIGN0eC5tb3ZlVG8oTWF0aC5jb3MoYSkgKiByLCBNYXRoLnNpbihhKSAqIHIpO1xuICAgICAgICBlbHNlIGN0eC5saW5lVG8oTWF0aC5jb3MoYSkgKiByLCBNYXRoLnNpbihhKSAqIHIpO1xuICAgICAgfVxuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZmZmNWI4JztcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2UwYTk0Myc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMi41O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgdGV4LnJlZnJlc2goKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgREVGQVVMVF9TVEFUUywgU1RPUkFHRV9LRVlfU1RBVFMgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgdHlwZSB7IFNhdmVTdGF0cyB9IGZyb20gJy4vdHlwZXMnO1xuXG5sZXQgY2FjaGVkU3RhdHM6IFNhdmVTdGF0cyA9IHsgLi4uREVGQVVMVF9TVEFUUyB9O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q2FjaGVkU3RhdHMoKTogU2F2ZVN0YXRzIHtcbiAgcmV0dXJuIGNhY2hlZFN0YXRzO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaHlkcmF0ZVN0YXRzKCk6IFByb21pc2U8U2F2ZVN0YXRzPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gYXdhaXQgbG9hZFN0YXRlPFBhcnRpYWw8U2F2ZVN0YXRzPj4oU1RPUkFHRV9LRVlfU1RBVFMsIERFRkFVTFRfU1RBVFMpO1xuICAgIGNhY2hlZFN0YXRzID0ge1xuICAgICAgZ2FtZXNQbGF5ZWQ6IE51bWJlci5pc0Zpbml0ZShyYXc/LmdhbWVzUGxheWVkKSA/IE51bWJlcihyYXcuZ2FtZXNQbGF5ZWQpIDogMCxcbiAgICAgIHdpbnM6IE51bWJlci5pc0Zpbml0ZShyYXc/LndpbnMpID8gTnVtYmVyKHJhdy53aW5zKSA6IDAsXG4gICAgICBqb2tlckxvc3NlczogTnVtYmVyLmlzRmluaXRlKHJhdz8uam9rZXJMb3NzZXMpID8gTnVtYmVyKHJhdy5qb2tlckxvc3NlcykgOiAwLFxuICAgICAgYmVzdFJhbms6XG4gICAgICAgIHJhdz8uYmVzdFJhbmsgIT09IG51bGwgJiYgcmF3Py5iZXN0UmFuayAhPT0gdW5kZWZpbmVkICYmIE51bWJlci5pc0Zpbml0ZShyYXcuYmVzdFJhbmspXG4gICAgICAgICAgPyBOdW1iZXIocmF3LmJlc3RSYW5rKVxuICAgICAgICAgIDogbnVsbCxcbiAgICB9O1xuICB9IGNhdGNoIHtcbiAgICBjYWNoZWRTdGF0cyA9IHsgLi4uREVGQVVMVF9TVEFUUyB9O1xuICB9XG4gIHJldHVybiBjYWNoZWRTdGF0cztcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlY29yZE1hdGNoUmVzdWx0KHBsYXllclJhbms6IG51bWJlcik6IFByb21pc2U8U2F2ZVN0YXRzPiB7XG4gIGNvbnN0IG5leHQ6IFNhdmVTdGF0cyA9IHtcbiAgICBnYW1lc1BsYXllZDogY2FjaGVkU3RhdHMuZ2FtZXNQbGF5ZWQgKyAxLFxuICAgIHdpbnM6IGNhY2hlZFN0YXRzLndpbnMgKyAocGxheWVyUmFuayA9PT0gMSA/IDEgOiAwKSxcbiAgICBqb2tlckxvc3NlczogY2FjaGVkU3RhdHMuam9rZXJMb3NzZXMgKyAocGxheWVyUmFuayA9PT0gNCA/IDEgOiAwKSxcbiAgICBiZXN0UmFuazpcbiAgICAgIGNhY2hlZFN0YXRzLmJlc3RSYW5rID09PSBudWxsID8gcGxheWVyUmFuayA6IE1hdGgubWluKGNhY2hlZFN0YXRzLmJlc3RSYW5rLCBwbGF5ZXJSYW5rKSxcbiAgfTtcbiAgY2FjaGVkU3RhdHMgPSBuZXh0O1xuICB0cnkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShTVE9SQUdFX0tFWV9TVEFUUywgbmV4dCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBzdG9yYWdlIHF1b3RhIG9yIGlmcmFtZSBlcnJvcnMgZ3JhY2VmdWxseVxuICB9XG4gIHJldHVybiBuZXh0O1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEFjb3JuU3Bpbm5lciB9IGZyb20gJy4uL2Fjb3JuU3Bpbm5lcic7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQge1xuICBDQVJEX0ZSQU1FX0JBQ0ssXG4gIENBUkRfRlJBTUVfSk9LRVIsXG4gIENBUkRfUkVDVCxcbiAgQ0FSRF9TSEVFVF9LRVksXG4gIENBUkRfVEVYX1NJWkUsXG59IGZyb20gJy4uL2NhcmRUZXh0dXJlcyc7XG5pbXBvcnQgeyBBTklNQUxfTElTVCwgQU5JTUFMUywgRk9OVF9GQU1JTFksIFBBTEVUVEUgfSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHtcbiAgY291bnRBY3RpdmVQbGF5ZXJzLFxuICBjcmVhdGVEZWNrLFxuICBkZWFsRGVja1RvRm91cixcbiAgZXh0cmFjdFBhaXJzLFxuICBmaW5kUGFpckluZGV4LFxuICBnZXROZXh0QWN0aXZlU2VhdCxcbiAgc2h1ZmZsZUFycmF5LFxufSBmcm9tICcuLi9kZWNrJztcbmltcG9ydCB7IGdldENhY2hlZFN0YXRzLCByZWNvcmRNYXRjaFJlc3VsdCB9IGZyb20gJy4uL3N0b3JhZ2UnO1xuaW1wb3J0IHR5cGUgeyBBbmltYWxJZCwgQ2FyZERhdGEsIEV4cHJlc3Npb25JbmRleCwgUGxheWVyU3RhdGUsIFNlYXRJbmRleCB9IGZyb20gJy4uL3R5cGVzJztcblxudHlwZSBUdXJuUGhhc2UgPVxuICB8ICdkZWFsaW5nJ1xuICB8ICdpbml0aWFsX3BhaXJzJ1xuICB8ICdhY29ybl9zcGluJ1xuICB8ICd3YWl0aW5nX2h1bWFuX2RyYXcnXG4gIHwgJ2NwdV90aGlua2luZydcbiAgfCAnYW5pbWF0aW5nJ1xuICB8ICdnYW1lb3Zlcic7XG5cbmludGVyZmFjZSBTZWF0VmlzdWFscyB7XG4gIGJhZGdlQ29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiYWRnZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHBvcnRyYWl0OiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBzd2VhdERyb3A6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbmFtZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBjb3VudFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0dXNUYWc6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICB0dXJuR2xvdzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xufVxuXG5pbnRlcmZhY2UgVGFibGVMYXlvdXQge1xuICB3OiBudW1iZXI7XG4gIGg6IG51bWJlcjtcbiAgY29tcGFjdDogYm9vbGVhbjtcbiAgY2FyZFNjYWxlSHVtYW46IG51bWJlcjtcbiAgY2FyZFNjYWxlQ3B1OiBudW1iZXI7XG4gIGNlbnRlclg6IG51bWJlcjtcbiAgY2VudGVyWTogbnVtYmVyO1xuICBzZWF0czogUmVjb3JkPFxuICAgIFNlYXRJbmRleCxcbiAgICB7XG4gICAgICBiYWRnZVg6IG51bWJlcjtcbiAgICAgIGJhZGdlWTogbnVtYmVyO1xuICAgICAgYmFkZ2VXOiBudW1iZXI7XG4gICAgICBiYWRnZUg6IG51bWJlcjtcbiAgICAgIGhhbmRYOiBudW1iZXI7XG4gICAgICBoYW5kWTogbnVtYmVyO1xuICAgICAgdmVydGljYWw6IGJvb2xlYW47XG4gICAgICBtYXhTcGFuOiBudW1iZXI7XG4gICAgfVxuICA+O1xufVxuXG5leHBvcnQgY2xhc3MgR2FtZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzZWxlY3RlZEFuaW1hbDogQW5pbWFsSWQgPSAncmFiYml0JztcbiAgcHJpdmF0ZSBwbGF5ZXJzOiBQbGF5ZXJTdGF0ZVtdID0gW107XG4gIHByaXZhdGUgY3VycmVudFR1cm46IFNlYXRJbmRleCA9IDA7XG4gIHByaXZhdGUgZHJhd1RhcmdldFNlYXQ6IFNlYXRJbmRleCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBoYXNlOiBUdXJuUGhhc2UgPSAnZGVhbGluZyc7XG4gIHByaXZhdGUgdHVybkNvdW50ID0gMDtcbiAgcHJpdmF0ZSBuZXh0RmluaXNoUmFuayA9IDE7XG4gIHByaXZhdGUgdG90YWxQYWlyc0Rpc2NhcmRlZCA9IDA7XG4gIHByaXZhdGUgc2NvcmUgPSAwO1xuXG4gIHByaXZhdGUgaG92ZXJlZENhcmRJbmRleCA9IC0xO1xuICBwcml2YXRlIGtiZFNlbGVjdGVkSW5kZXggPSAwO1xuICBwcml2YXRlIGxhc3RHYW1lcGFkRGlyID0gMDtcbiAgcHJpdmF0ZSBsYXN0R2FtZXBhZENvbmZpcm0gPSBmYWxzZTtcblxuICBwcml2YXRlIGxheW91dCE6IFRhYmxlTGF5b3V0O1xuXG4gIC8vIERpc3BsYXkgb2JqZWN0c1xuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc2VhdFZpc3VhbHM6IFNlYXRWaXN1YWxzW10gPSBbXTtcbiAgcHJpdmF0ZSBoYW5kU3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW11bXSA9IFtbXSwgW10sIFtdLCBbXV07XG4gIHByaXZhdGUgZGlzY2FyZFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgZGlzY2FyZExhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gSFVEXG4gIHByaXZhdGUgYmFubmVyQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBiYW5uZXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBiYW5uZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdGFyZ2V0QXJyb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIHNodWZmbGVCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHNodWZmbGVCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzaHVmZmxlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgbXV0ZUJ0biE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbXV0ZUJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG11dGVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gVG9hc3QgLyBmbG9hdGluZyBmZWVkYmFja1xuICBwcml2YXRlIHRvYXN0VGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIEpva2VyIGRyYW1hdGljIG92ZXJsYXlcbiAgcHJpdmF0ZSBqb2tlckRpbU92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGpva2VyU3BvdGxpZ2h0ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGpva2VyQmFubmVyITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gUmVzdWx0IG92ZXJsYXlcbiAgcHJpdmF0ZSByZXN1bHRDb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgfCBudWxsID0gbnVsbDtcblxuICAvLyAzRCBBY29ybiBmaXJzdC10dXJuIHNwaW5uZXJcbiAgcHJpdmF0ZSBhY29yblNwaW5uZXI6IEFjb3JuU3Bpbm5lciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFjb3JuV2lubmVyU2VhdDogU2VhdEluZGV4IHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gU3dlYXQgYW5pbWF0aW9uIHRpbWVyXG4gIHByaXZhdGUgc3dlYXRUaW1lciA9IDA7XG4gIHByaXZhdGUgaXNTaHV0dGluZ0Rvd24gPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignR2FtZVNjZW5lJyk7XG4gIH1cblxuICBpbml0KGRhdGE/OiB7IHNlbGVjdGVkQW5pbWFsPzogQW5pbWFsSWQgfSk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRBbmltYWwgPSBkYXRhPy5zZWxlY3RlZEFuaW1hbCA/PyAncmFiYml0JztcbiAgICB0aGlzLnBsYXllcnMgPSBbXTtcbiAgICB0aGlzLmN1cnJlbnRUdXJuID0gMDtcbiAgICB0aGlzLmRyYXdUYXJnZXRTZWF0ID0gbnVsbDtcbiAgICB0aGlzLnBoYXNlID0gJ2RlYWxpbmcnO1xuICAgIHRoaXMudHVybkNvdW50ID0gMDtcbiAgICB0aGlzLm5leHRGaW5pc2hSYW5rID0gMTtcbiAgICB0aGlzLnRvdGFsUGFpcnNEaXNjYXJkZWQgPSAwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuaG92ZXJlZENhcmRJbmRleCA9IC0xO1xuICAgIHRoaXMua2JkU2VsZWN0ZWRJbmRleCA9IDA7XG4gICAgdGhpcy5zZWF0VmlzdWFscyA9IFtdO1xuICAgIHRoaXMuaGFuZFNwcml0ZXMgPSBbW10sIFtdLCBbXSwgW11dO1xuICAgIHRoaXMuZGlzY2FyZFNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLnJlc3VsdENvbnRhaW5lciA9IG51bGw7XG4gICAgdGhpcy5hY29yblNwaW5uZXIgPSBudWxsO1xuICAgIHRoaXMuYWNvcm5XaW5uZXJTZWF0ID0gbnVsbDtcbiAgICB0aGlzLnN3ZWF0VGltZXIgPSAwO1xuICAgIHRoaXMuaXNTaHV0dGluZ0Rvd24gPSBmYWxzZTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoUEFMRVRURS53b29kQmcpO1xuICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCB0YWJsZVxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdiZ19mb3Jlc3RfdGFibGUnKS5zZXRPcmlnaW4oMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIFNldHVwIDQgcGxheWVycyAoU2VhdCAwID0gSHVtYW4sIFNlYXRzIDEuLjMgPSByZW1haW5pbmcgMyBhbmltYWxzIGNsb2Nrd2lzZSlcbiAgICBjb25zdCBvdGhlcnMgPSBBTklNQUxfTElTVC5maWx0ZXIoKGlkKSA9PiBpZCAhPT0gdGhpcy5zZWxlY3RlZEFuaW1hbCk7XG4gICAgY29uc3Qgc2VhdEFuaW1hbHM6IEFuaW1hbElkW10gPSBbdGhpcy5zZWxlY3RlZEFuaW1hbCwgb3RoZXJzWzBdLCBvdGhlcnNbMV0sIG90aGVyc1syXV07XG4gICAgdGhpcy5wbGF5ZXJzID0gc2VhdEFuaW1hbHMubWFwKChhbmltYWxJZCwgaSkgPT4gKHtcbiAgICAgIHNlYXQ6IGkgYXMgU2VhdEluZGV4LFxuICAgICAgYW5pbWFsSWQsXG4gICAgICBuYW1lOiBBTklNQUxTW2FuaW1hbElkXS5uYW1lLFxuICAgICAgaXNIdW1hbjogaSA9PT0gMCxcbiAgICAgIGhhbmQ6IFtdLFxuICAgICAgZmluaXNoZWRSYW5rOiBudWxsLFxuICAgICAgZXhwcmVzc2lvbjogMCxcbiAgICAgIHBhaXJzRGlzY2FyZGVkOiAwLFxuICAgIH0pKTtcblxuICAgIC8vIDMuIENlbnRlciBkaXNjYXJkIHBpbGUgbGFiZWxcbiAgICB0aGlzLmRpc2NhcmRMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgMjQ4LCAyMzYsIDAuODUpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI1KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gNC4gQ3JlYXRlIDQgc2VhdCBwb3J0cmFpdCBiYWRnZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tpXTtcbiAgICAgIGNvbnN0IG1ldGEgPSBBTklNQUxTW3AuYW5pbWFsSWRdO1xuICAgICAgY29uc3QgYmFkZ2VDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNDApO1xuICAgICAgY29uc3QgdHVybkdsb3cgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBwb3J0cmFpdCA9IHRoaXMuYWRkLnNwcml0ZSgwLCAwLCBtZXRhLnNwcml0ZUtleSwgMCkuc2V0T3JpZ2luKDAuNSwgMSk7XG4gICAgICBjb25zdCBzd2VhdERyb3AgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAndWlfc3dlYXRfZHJvcCcpLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBwLmlzSHVtYW4gPyBgJHtwLm5hbWV9IChcdTMwNDJcdTMwNkFcdTMwNUYpYCA6IHAubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICAgIGNvbnN0IGNvdW50VGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICcwXHUzMDdFXHUzMDQ0Jywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IFBBTEVUVEUuc29mdEJyb3duSGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBjb25zdCBzdGF0dXNUYWcgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZThiNTVkJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgYmFkZ2VDb250YWluZXIuYWRkKFt0dXJuR2xvdywgYmFkZ2VCZywgcG9ydHJhaXQsIHN3ZWF0RHJvcCwgbmFtZVRleHQsIGNvdW50VGV4dCwgc3RhdHVzVGFnXSk7XG4gICAgICB0aGlzLnNlYXRWaXN1YWxzLnB1c2goe1xuICAgICAgICBiYWRnZUNvbnRhaW5lcixcbiAgICAgICAgYmFkZ2VCZyxcbiAgICAgICAgcG9ydHJhaXQsXG4gICAgICAgIHN3ZWF0RHJvcCxcbiAgICAgICAgbmFtZVRleHQsXG4gICAgICAgIGNvdW50VGV4dCxcbiAgICAgICAgc3RhdHVzVGFnLFxuICAgICAgICB0dXJuR2xvdyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDUuIFRvcCB0dXJuIGJhbm5lclxuICAgIHRoaXMuYmFubmVyQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDgwKTtcbiAgICB0aGlzLmJhbm5lckJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmJhbm5lclRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1MzBBQlx1MzBGQ1x1MzBDOVx1MzA5Mlx1MzA0Rlx1MzA3MFx1MzA2M1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1OS4uLicsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5iYW5uZXJDb250YWluZXIuYWRkKFt0aGlzLmJhbm5lckJnLCB0aGlzLmJhbm5lclRleHRdKTtcblxuICAgIC8vIDYuIEJvdW5jaW5nIHRhcmdldCBhcnJvd1xuICAgIHRoaXMudGFyZ2V0QXJyb3cgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1MjVCQyBcdTMwNTNcdTMwNTNcdTMwOTJcdTVGMTVcdTMwNEZcdUZGMDEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBQQUxFVFRFLmNvcmFsSGV4LFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDEwLCB5OiA0IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoOTApXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy50YXJnZXRBcnJvdyxcbiAgICAgIHNjYWxlWDogMS4wNixcbiAgICAgIHNjYWxlWTogMS4wNixcbiAgICAgIGR1cmF0aW9uOiA1MDAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICAvLyA3LiBCb3R0b20tcmlnaHQgU2h1ZmZsZSBidXR0b25cbiAgICB0aGlzLnNodWZmbGVCdG4gPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoODUpO1xuICAgIHRoaXMuc2h1ZmZsZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLnNodWZmbGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdUQ4M0RcdUREMDAgXHUzMEI3XHUzMEUzXHUzMEMzXHUzMEQ1XHUzMEVCJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBzaHVmZmxlWm9uZSA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgMTI2LCA0Nikuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMuc2h1ZmZsZUJ0bi5hZGQoW3RoaXMuc2h1ZmZsZUJnLCB0aGlzLnNodWZmbGVUZXh0LCBzaHVmZmxlWm9uZV0pO1xuICAgIHNodWZmbGVab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMuc2h1ZmZsZUh1bWFuSGFuZCgpKTtcbiAgICBzaHVmZmxlWm9uZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiB0aGlzLnNodWZmbGVCdG4sIHNjYWxlOiAxLjA1LCBkdXJhdGlvbjogODAgfSk7XG4gICAgfSk7XG4gICAgc2h1ZmZsZVpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiB0aGlzLnNodWZmbGVCdG4sIHNjYWxlOiAxLjAsIGR1cmF0aW9uOiA4MCB9KTtcbiAgICB9KTtcblxuICAgIC8vIDguIFRvcC1yaWdodCBNdXRlIGJ1dHRvblxuICAgIHRoaXMubXV0ZUJ0biA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg4NSk7XG4gICAgdGhpcy5tdXRlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMubXV0ZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgZ2FtZUF1ZGlvLmlzTXV0ZWQoKSA/ICdcdUQ4M0RcdUREMDcgXHUzMEFBXHUzMEQ1JyA6ICdcdUQ4M0RcdUREMEEgXHUzMDRBXHUzMDY4Jywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBtdXRlWm9uZSA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgOTIsIDQ0KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5tdXRlQnRuLmFkZChbdGhpcy5tdXRlQmcsIHRoaXMubXV0ZVRleHQsIG11dGVab25lXSk7XG4gICAgbXV0ZVpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5tdXRlVGV4dC5zZXRUZXh0KG11dGVkID8gJ1x1RDgzRFx1REQwNyBcdTMwQUFcdTMwRDUnIDogJ1x1RDgzRFx1REQwQSBcdTMwNEFcdTMwNjgnKTtcbiAgICAgIGlmICghbXV0ZWQpIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gOS4gQ2VudGVyIHRvYXN0IHRleHQgKFBhaXIgbWF0Y2ggLyBBZ2FyaSEpXG4gICAgdGhpcy50b2FzdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMzBweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZWMnLFxuICAgICAgICBzdHJva2U6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNjApXG4gICAgICAuc2V0QWxwaGEoMCk7XG5cbiAgICAvLyAxMC4gRHJhbWF0aWMgSm9rZXIgZHJhdyBvdmVybGF5IChkaW0gKyBzcG90bGlnaHQgKyBzaG9jayB0ZXh0KVxuICAgIHRoaXMuam9rZXJEaW1PdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMTAwLCAxMDAsIDB4MWEwZTI0LCAwLjcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg0MDApXG4gICAgICAuc2V0QWxwaGEoMCk7XG4gICAgdGhpcy5qb2tlclNwb3RsaWdodCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNDAxKS5zZXRBbHBoYSgwKTtcbiAgICB0aGlzLmpva2VyQmFubmVyID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzM0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZlNTdmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzNhMWM1NCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogOCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg0MjApXG4gICAgICAuc2V0QWxwaGEoMCk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1MRUZUJywgKCkgPT4gdGhpcy5tb3ZlS2V5Ym9hcmRDYXJkQ3Vyc29yKC0xKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tQScsICgpID0+IHRoaXMubW92ZUtleWJvYXJkQ2FyZEN1cnNvcigtMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLVJJR0hUJywgKCkgPT4gdGhpcy5tb3ZlS2V5Ym9hcmRDYXJkQ3Vyc29yKDEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1EJywgKCkgPT4gdGhpcy5tb3ZlS2V5Ym9hcmRDYXJkQ3Vyc29yKDEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1VUCcsICgpID0+IHRoaXMubW92ZUtleWJvYXJkQ2FyZEN1cnNvcigtMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLURPV04nLCAoKSA9PiB0aGlzLm1vdmVLZXlib2FyZENhcmRDdXJzb3IoMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUVOVEVSJywgKCkgPT4gdGhpcy5jb25maXJtS2V5Ym9hcmREcmF3KCkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLVNQQUNFJywgKCkgPT4gdGhpcy5jb25maXJtS2V5Ym9hcmREcmF3KCkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLVMnLCAoKSA9PiB0aGlzLnNodWZmbGVIdW1hbkhhbmQoKSk7XG5cbiAgICAvLyAxMS4gM0QgQWNvcm4gZmlyc3QtdHVybiBzcGlubmVyXG4gICAgdGhpcy5hY29yblNwaW5uZXIgPSBuZXcgQWNvcm5TcGlubmVyKHRoaXMpO1xuXG4gICAgLy8gSW5pdGlhbCBsYXlvdXQgJiByZXNpemUgbGlzdGVuZXJcbiAgICB0aGlzLmxheW91dFNjZW5lKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICBjb25zdCBvblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgIHRoaXMubGF5b3V0U2NlbmUoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgICB0aGlzLnJlYnVpbGRBbGxIYW5kU3ByaXRlcygpO1xuICAgICAgaWYgKHRoaXMucGhhc2UgPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgdGhpcy5zaG93UmVzdWx0T3ZlcmxheSgpO1xuICAgICAgfVxuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc1NodXR0aW5nRG93biA9IHRydWU7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgICAgdGhpcy5hY29yblNwaW5uZXI/LmRlc3Ryb3koKTtcbiAgICAgIHRoaXMuYWNvcm5TcGlubmVyID0gbnVsbDtcbiAgICB9KTtcblxuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgICB0aGlzLnN0YXJ0TWF0Y2hTZXF1ZW5jZSgpO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuYWNvcm5TcGlubmVyPy5pc0FjdGl2ZSgpKSB7XG4gICAgICB0aGlzLmFjb3JuU3Bpbm5lci51cGRhdGUoZGVsdGEpO1xuICAgIH1cblxuICAgIC8vIE1pY3JvLWV4cHJlc3Npb25zICYgcGVyaW9kaWMgbmVydm91cyBzd2VhdCBkcm9wIGFuaW1hdGlvblxuICAgIHRoaXMuc3dlYXRUaW1lciArPSBkZWx0YTtcbiAgICBjb25zdCBwdWxzZSA9IE1hdGguc2luKHRoaXMuc3dlYXRUaW1lciAqIDAuMDA2KTtcbiAgICBjb25zdCBkcm9wT2Zmc2V0ID0gKCh0aGlzLnN3ZWF0VGltZXIgJSAxMjAwKSAvIDEyMDApICogMTA7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tpXTtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuc2VhdFZpc3VhbHNbaV07XG4gICAgICBpZiAoIXAgfHwgIXZpcykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGhhc0pva2VyID0gcC5oYW5kLnNvbWUoKGMpID0+IGMuaXNKb2tlcik7XG4gICAgICBjb25zdCBpc1RhcmdldGVkID1cbiAgICAgICAgdGhpcy5waGFzZSA9PT0gJ3dhaXRpbmdfaHVtYW5fZHJhdycgJiYgdGhpcy5kcmF3VGFyZ2V0U2VhdCA9PT0gKGkgYXMgU2VhdEluZGV4KTtcbiAgICAgIGNvbnN0IGhvdmVyaW5nSm9rZXIgPVxuICAgICAgICBpc1RhcmdldGVkICYmXG4gICAgICAgIHRoaXMuaG92ZXJlZENhcmRJbmRleCA+PSAwICYmXG4gICAgICAgIHRoaXMuaG92ZXJlZENhcmRJbmRleCA8IHAuaGFuZC5sZW5ndGggJiZcbiAgICAgICAgcC5oYW5kW3RoaXMuaG92ZXJlZENhcmRJbmRleF0/LmlzSm9rZXI7XG5cbiAgICAgIGNvbnN0IHNob3dTd2VhdCA9IHAuZmluaXNoZWRSYW5rID09PSBudWxsICYmIChoYXNKb2tlciB8fCBpc1RhcmdldGVkKTtcbiAgICAgIHZpcy5zd2VhdERyb3Auc2V0VmlzaWJsZShzaG93U3dlYXQpO1xuICAgICAgaWYgKHNob3dTd2VhdCkge1xuICAgICAgICBjb25zdCBiYXNlWSA9IC10aGlzLmxheW91dC5zZWF0c1tpIGFzIFNlYXRJbmRleF0uYmFkZ2VIICogMC4yNDtcbiAgICAgICAgY29uc3QgYmFzZVggPSB0aGlzLmxheW91dC5zZWF0c1tpIGFzIFNlYXRJbmRleF0uYmFkZ2VXICogMC4yNTtcbiAgICAgICAgdmlzLnN3ZWF0RHJvcC5zZXRQb3NpdGlvbihiYXNlWCwgYmFzZVkgKyBkcm9wT2Zmc2V0KTtcbiAgICAgICAgY29uc3QgcyA9IGhvdmVyaW5nSm9rZXIgPyAwLjM2ICsgTWF0aC5hYnMocHVsc2UpICogMC4xIDogMC4yNiArIE1hdGguYWJzKHB1bHNlKSAqIDAuMDQ7XG4gICAgICAgIHZpcy5zd2VhdERyb3Auc2V0U2NhbGUocyk7XG4gICAgICAgIHZpcy5zd2VhdERyb3Auc2V0QWxwaGEoMSAtIChkcm9wT2Zmc2V0IC8gMTApICogMC4zNSk7XG5cbiAgICAgICAgLy8gU3VidGxlIG5lcnZvdXMgdHJlbWJsZSB3aGVuIGhvdmVyaW5nIHRoZWlyIEpva2VyIVxuICAgICAgICBpZiAoaG92ZXJpbmdKb2tlcikge1xuICAgICAgICAgIHZpcy5wb3J0cmFpdC54ID0gTWF0aC5zaW4odGhpcy5zd2VhdFRpbWVyICogMC4wNDUpICogMy41O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZpcy5wb3J0cmFpdC54ID0gMDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnBvcnRyYWl0LnggPSAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgc3VwcG9ydCBkdXJpbmcgaHVtYW4gdHVyblxuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHNbMF07XG4gICAgaWYgKHBhZCAmJiB0aGlzLnBoYXNlID09PSAnd2FpdGluZ19odW1hbl9kcmF3Jykge1xuICAgICAgY29uc3QgYXhpc1ggPSBwYWQuYXhlc1swXSA/PyAwO1xuICAgICAgY29uc3QgZHBhZExlZnQgPSBwYWQuYnV0dG9uc1sxNF0/LnByZXNzZWQ7XG4gICAgICBjb25zdCBkcGFkUmlnaHQgPSBwYWQuYnV0dG9uc1sxNV0/LnByZXNzZWQ7XG4gICAgICBjb25zdCBkaXIgPSBheGlzWCA8IC0wLjUgfHwgZHBhZExlZnQgPyAtMSA6IGF4aXNYID4gMC41IHx8IGRwYWRSaWdodCA/IDEgOiAwO1xuICAgICAgaWYgKGRpciAhPT0gMCAmJiBkaXIgIT09IHRoaXMubGFzdEdhbWVwYWREaXIpIHtcbiAgICAgICAgdGhpcy5tb3ZlS2V5Ym9hcmRDYXJkQ3Vyc29yKGRpcik7XG4gICAgICB9XG4gICAgICB0aGlzLmxhc3RHYW1lcGFkRGlyID0gZGlyO1xuXG4gICAgICBjb25zdCBjb25maXJtID0gQm9vbGVhbihwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCk7XG4gICAgICBpZiAoY29uZmlybSAmJiAhdGhpcy5sYXN0R2FtZXBhZENvbmZpcm0pIHtcbiAgICAgICAgdGhpcy5jb25maXJtS2V5Ym9hcmREcmF3KCk7XG4gICAgICB9XG4gICAgICB0aGlzLmxhc3RHYW1lcGFkQ29uZmlybSA9IGNvbmZpcm07XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlTGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogVGFibGVMYXlvdXQge1xuICAgIGNvbnN0IGNvbXBhY3QgPSBoIDwgNDgwIHx8IHcgPCA2ODA7XG4gICAgY29uc3QgbWluRGltID0gTWF0aC5taW4odywgaCk7XG5cbiAgICBjb25zdCBjYXJkU2NhbGVIdW1hbiA9IFBoYXNlci5NYXRoLkNsYW1wKChtaW5EaW0gLyA3MjApICogMC41NiwgMC4zMywgMC42KTtcbiAgICBjb25zdCBjYXJkU2NhbGVDcHUgPSBQaGFzZXIuTWF0aC5DbGFtcCgobWluRGltIC8gNzIwKSAqIDAuMzksIDAuMjQsIDAuNDMpO1xuXG4gICAgY29uc3QgYmFkZ2VXID0gY29tcGFjdCA/IDEwNCA6IDEzMjtcbiAgICBjb25zdCBiYWRnZUggPSBjb21wYWN0ID8gOTIgOiAxMjI7XG5cbiAgICBjb25zdCB0b3BCYW5uZXJCb3R0b20gPSBjb21wYWN0ID8gNTIgOiA2NjtcbiAgICBjb25zdCBjZW50ZXJYID0gdyAqIDAuNTtcbiAgICBjb25zdCBjZW50ZXJZID0gaCAqIDAuNTtcblxuICAgIHJldHVybiB7XG4gICAgICB3LFxuICAgICAgaCxcbiAgICAgIGNvbXBhY3QsXG4gICAgICBjYXJkU2NhbGVIdW1hbixcbiAgICAgIGNhcmRTY2FsZUNwdSxcbiAgICAgIGNlbnRlclgsXG4gICAgICBjZW50ZXJZLFxuICAgICAgc2VhdHM6IHtcbiAgICAgICAgLy8gQm90dG9tOiBIdW1hblxuICAgICAgICAwOiB7XG4gICAgICAgICAgYmFkZ2VYOiBNYXRoLm1heChiYWRnZVcgLyAyICsgMTIsIHcgKiAwLjExKSxcbiAgICAgICAgICBiYWRnZVk6IGggLSBiYWRnZUggLyAyIC0gMTIsXG4gICAgICAgICAgYmFkZ2VXLFxuICAgICAgICAgIGJhZGdlSCxcbiAgICAgICAgICBoYW5kWDogdyAqIDAuNSxcbiAgICAgICAgICBoYW5kWTogaCAtIChDQVJEX1RFWF9TSVpFICogY2FyZFNjYWxlSHVtYW4pICogMC41NCAtIDEwLFxuICAgICAgICAgIHZlcnRpY2FsOiBmYWxzZSxcbiAgICAgICAgICBtYXhTcGFuOiBNYXRoLm1pbih3ICogMC41NCwgNTQwKSxcbiAgICAgICAgfSxcbiAgICAgICAgLy8gTGVmdDogQ1BVIDFcbiAgICAgICAgMToge1xuICAgICAgICAgIGJhZGdlWDogTWF0aC5tYXgoYmFkZ2VXIC8gMiArIDEyLCB3ICogMC4wODUpLFxuICAgICAgICAgIGJhZGdlWTogaCAqIDAuNDQsXG4gICAgICAgICAgYmFkZ2VXLFxuICAgICAgICAgIGJhZGdlSCxcbiAgICAgICAgICBoYW5kWDogTWF0aC5tYXgoYmFkZ2VXICsgNTgsIHcgKiAwLjIyKSxcbiAgICAgICAgICBoYW5kWTogaCAqIDAuNDcsXG4gICAgICAgICAgdmVydGljYWw6IHRydWUsXG4gICAgICAgICAgbWF4U3BhbjogTWF0aC5taW4oaCAqIDAuMzYsIDIzMCksXG4gICAgICAgIH0sXG4gICAgICAgIC8vIFRvcDogQ1BVIDJcbiAgICAgICAgMjoge1xuICAgICAgICAgIGJhZGdlWDogdyAqIDAuMzMsXG4gICAgICAgICAgYmFkZ2VZOiB0b3BCYW5uZXJCb3R0b20gKyBiYWRnZUggLyAyICsgNCxcbiAgICAgICAgICBiYWRnZVcsXG4gICAgICAgICAgYmFkZ2VILFxuICAgICAgICAgIGhhbmRYOiB3ICogMC41NixcbiAgICAgICAgICBoYW5kWTogdG9wQmFubmVyQm90dG9tICsgYmFkZ2VIICogMC41MiArIDQsXG4gICAgICAgICAgdmVydGljYWw6IGZhbHNlLFxuICAgICAgICAgIG1heFNwYW46IE1hdGgubWluKHcgKiAwLjMyLCAyNzApLFxuICAgICAgICB9LFxuICAgICAgICAvLyBSaWdodDogQ1BVIDNcbiAgICAgICAgMzoge1xuICAgICAgICAgIGJhZGdlWDogTWF0aC5taW4odyAtIGJhZGdlVyAvIDIgLSAxMiwgdyAqIDAuOTE1KSxcbiAgICAgICAgICBiYWRnZVk6IGggKiAwLjQ0LFxuICAgICAgICAgIGJhZGdlVyxcbiAgICAgICAgICBiYWRnZUgsXG4gICAgICAgICAgaGFuZFg6IE1hdGgubWluKHcgLSBiYWRnZVcgLSA1OCwgdyAqIDAuNzgpLFxuICAgICAgICAgIGhhbmRZOiBoICogMC40NyxcbiAgICAgICAgICB2ZXJ0aWNhbDogdHJ1ZSxcbiAgICAgICAgICBtYXhTcGFuOiBNYXRoLm1pbihoICogMC4zNiwgMjMwKSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0U2NlbmUodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmxheW91dCA9IHRoaXMuY29tcHV0ZUxheW91dCh3LCBoKTtcbiAgICBjb25zdCB7IGNvbXBhY3QgfSA9IHRoaXMubGF5b3V0O1xuXG4gICAgLy8gQ292ZXIgYmFja2dyb3VuZFxuICAgIGNvbnN0IGJnU2NhbGUgPSBNYXRoLm1heCh3IC8gMjA0OCwgaCAvIDEwMjQpO1xuICAgIHRoaXMuYmdJbWFnZS5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIpLnNldFNjYWxlKGJnU2NhbGUpO1xuXG4gICAgLy8gVG9wIGJhbm5lciAoa2VlcCBjbGVhciBvZiB0b3AtcmlnaHQgbXV0ZSBidXR0b24pXG4gICAgY29uc3QgYmFubmVyVyA9IE1hdGgubWluKHcgLSAyMjAsIGNvbXBhY3QgPyAzNjAgOiA0NzApO1xuICAgIGNvbnN0IGJhbm5lckggPSBjb21wYWN0ID8gMzYgOiA0NDtcbiAgICB0aGlzLmJhbm5lckNvbnRhaW5lci5zZXRQb3NpdGlvbih3IC8gMiwgY29tcGFjdCA/IDI0IDogMzIpO1xuICAgIHRoaXMuYmFubmVyVGV4dC5zZXRGb250U2l6ZShjb21wYWN0ID8gMTQgOiAxOCk7XG4gICAgdGhpcy5iYW5uZXJCZy5jbGVhcigpO1xuICAgIHRoaXMuYmFubmVyQmcuZmlsbFN0eWxlKDB4NGUzNjI5LCAwLjE2KTtcbiAgICB0aGlzLmJhbm5lckJnLmZpbGxSb3VuZGVkUmVjdCgtYmFubmVyVyAvIDIgKyAyLCAtYmFubmVySCAvIDIgKyA0LCBiYW5uZXJXLCBiYW5uZXJILCAxOCk7XG4gICAgdGhpcy5iYW5uZXJCZy5maWxsU3R5bGUoUEFMRVRURS5jcmVhbSwgMC45NSk7XG4gICAgdGhpcy5iYW5uZXJCZy5maWxsUm91bmRlZFJlY3QoLWJhbm5lclcgLyAyLCAtYmFubmVySCAvIDIsIGJhbm5lclcsIGJhbm5lckgsIDE4KTtcbiAgICB0aGlzLmJhbm5lckJnLmxpbmVTdHlsZSgyLjUsIFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgIHRoaXMuYmFubmVyQmcuc3Ryb2tlUm91bmRlZFJlY3QoLWJhbm5lclcgLyAyLCAtYmFubmVySCAvIDIsIGJhbm5lclcsIGJhbm5lckgsIDE4KTtcblxuICAgIC8vIE11dGUgYnV0dG9uIHRvcC1yaWdodFxuICAgIHRoaXMubXV0ZUJ0bi5zZXRQb3NpdGlvbih3IC0gNTgsIGNvbXBhY3QgPyAyNCA6IDMyKTtcbiAgICB0aGlzLm11dGVCZy5jbGVhcigpO1xuICAgIHRoaXMubXV0ZUJnLmZpbGxTdHlsZShQQUxFVFRFLmNyZWFtLCAwLjk0KTtcbiAgICB0aGlzLm11dGVCZy5maWxsUm91bmRlZFJlY3QoLTQ2LCAtMjAsIDkyLCA0MCwgMTQpO1xuICAgIHRoaXMubXV0ZUJnLmxpbmVTdHlsZSgyLjUsIFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgIHRoaXMubXV0ZUJnLnN0cm9rZVJvdW5kZWRSZWN0KC00NiwgLTIwLCA5MiwgNDAsIDE0KTtcblxuICAgIC8vIFNodWZmbGUgYnV0dG9uIGJvdHRvbS1yaWdodFxuICAgIHRoaXMuc2h1ZmZsZUJ0bi5zZXRQb3NpdGlvbihNYXRoLm1pbih3IC0gNzQsIHcgKiAwLjg5KSwgaCAtIDM4KTtcbiAgICB0aGlzLnNodWZmbGVUZXh0LnNldEZvbnRTaXplKGNvbXBhY3QgPyAxMyA6IDE1KTtcbiAgICB0aGlzLnNodWZmbGVCZy5jbGVhcigpO1xuICAgIHRoaXMuc2h1ZmZsZUJnLmZpbGxTdHlsZSgweDRlMzYyOSwgMC4yKTtcbiAgICB0aGlzLnNodWZmbGVCZy5maWxsUm91bmRlZFJlY3QoLTYzLCAtMjAsIDEyNiwgNDYsIDE4KTtcbiAgICB0aGlzLnNodWZmbGVCZy5maWxsU3R5bGUoUEFMRVRURS5wYXJjaG1lbnQsIDAuOTYpO1xuICAgIHRoaXMuc2h1ZmZsZUJnLmZpbGxSb3VuZGVkUmVjdCgtNjMsIC0yMywgMTI2LCA0NiwgMTgpO1xuICAgIHRoaXMuc2h1ZmZsZUJnLmxpbmVTdHlsZSgyLjUsIFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgIHRoaXMuc2h1ZmZsZUJnLnN0cm9rZVJvdW5kZWRSZWN0KC02MywgLTIzLCAxMjYsIDQ2LCAxOCk7XG5cbiAgICAvLyBEaXNjYXJkIHBpbGUgbGFiZWxcbiAgICB0aGlzLmRpc2NhcmRMYWJlbC5zZXRQb3NpdGlvbihcbiAgICAgIHRoaXMubGF5b3V0LmNlbnRlclgsXG4gICAgICB0aGlzLmxheW91dC5jZW50ZXJZICsgQ0FSRF9URVhfU0laRSAqIHRoaXMubGF5b3V0LmNhcmRTY2FsZUNwdSAqIDAuNjIsXG4gICAgKTtcblxuICAgIC8vIFRvYXN0ICYgSm9rZXIgZHJhbWF0aWMgb3ZlcmxheVxuICAgIHRoaXMudG9hc3RUZXh0LnNldFBvc2l0aW9uKHcgLyAyLCBoICogMC40NCkuc2V0Rm9udFNpemUoY29tcGFjdCA/IDI0IDogMzIpO1xuICAgIHRoaXMuam9rZXJEaW1PdmVybGF5LnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMikuc2V0U2l6ZSh3ICsgMjAsIGggKyAyMCk7XG4gICAgdGhpcy5qb2tlclNwb3RsaWdodC5jbGVhcigpO1xuICAgIHRoaXMuam9rZXJTcG90bGlnaHQuZmlsbFN0eWxlKDB4ZmZlZWIwLCAwLjI0KTtcbiAgICB0aGlzLmpva2VyU3BvdGxpZ2h0LmZpbGxDaXJjbGUodyAvIDIsIGggKiAwLjQ4LCBNYXRoLm1pbih3LCBoKSAqIDAuMjYpO1xuICAgIHRoaXMuam9rZXJTcG90bGlnaHQuZmlsbFN0eWxlKDB4ZmZmOGRjLCAwLjE4KTtcbiAgICB0aGlzLmpva2VyU3BvdGxpZ2h0LmZpbGxDaXJjbGUodyAvIDIsIGggKiAwLjQ4LCBNYXRoLm1pbih3LCBoKSAqIDAuMTcpO1xuICAgIHRoaXMuam9rZXJCYW5uZXIuc2V0UG9zaXRpb24odyAvIDIsIGggKiAwLjI2KS5zZXRGb250U2l6ZShjb21wYWN0ID8gMjQgOiAzNik7XG5cbiAgICAvLyBMYXlvdXQgNCBzZWF0IHBvcnRyYWl0IGJhZGdlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICBjb25zdCBzZWF0ID0gaSBhcyBTZWF0SW5kZXg7XG4gICAgICBjb25zdCBjZmcgPSB0aGlzLmxheW91dC5zZWF0c1tzZWF0XTtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuc2VhdFZpc3VhbHNbc2VhdF07XG4gICAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXJzW3NlYXRdO1xuICAgICAgY29uc3QgbWV0YSA9IEFOSU1BTFNbcC5hbmltYWxJZF07XG5cbiAgICAgIHZpcy5iYWRnZUNvbnRhaW5lci5zZXRQb3NpdGlvbihjZmcuYmFkZ2VYLCBjZmcuYmFkZ2VZKTtcbiAgICAgIGNvbnN0IHBvcnRyYWl0SCA9IGNmZy5iYWRnZUggKiAwLjU2O1xuICAgICAgY29uc3QgcFNjYWxlID0gcG9ydHJhaXRIIC8gbWV0YS5vcGFxdWVIZWlnaHRQeDtcbiAgICAgIHZpcy5wb3J0cmFpdC5zZXRQb3NpdGlvbigwLCBjZmcuYmFkZ2VIICogMC4xNCkuc2V0U2NhbGUocFNjYWxlKTtcblxuICAgICAgdmlzLm5hbWVUZXh0LnNldFBvc2l0aW9uKDAsIGNmZy5iYWRnZUggKiAwLjI1KS5zZXRGb250U2l6ZShjb21wYWN0ID8gMTEgOiAxMyk7XG4gICAgICB2aXMuY291bnRUZXh0LnNldFBvc2l0aW9uKDAsIGNmZy5iYWRnZUggKiAwLjQxKS5zZXRGb250U2l6ZShjb21wYWN0ID8gMTEgOiAxMik7XG4gICAgICB2aXMuc3RhdHVzVGFnLnNldFBvc2l0aW9uKDAsIC1jZmcuYmFkZ2VIIC8gMiArIDIpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAxMSA6IDEzKTtcblxuICAgICAgdGhpcy5yZWRyYXdTZWF0QmFkZ2Uoc2VhdCk7XG4gICAgfVxuXG4gICAgLy8gUmUtcG9zaXRpb24gZGlzY2FyZCBzcHJpdGVzIGFyb3VuZCBjZW50ZXJcbiAgICB0aGlzLmRpc2NhcmRTcHJpdGVzLmZvckVhY2goKHNwLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGppdHRlclggPSAoKGlkeCAlIDUpIC0gMikgKiA0O1xuICAgICAgY29uc3Qgaml0dGVyWSA9ICgoKGlkeCAqIDMpICUgNSkgLSAyKSAqIDM7XG4gICAgICBzcC5zZXRQb3NpdGlvbih0aGlzLmxheW91dC5jZW50ZXJYICsgaml0dGVyWCwgdGhpcy5sYXlvdXQuY2VudGVyWSArIGppdHRlclkpLnNldFNjYWxlKFxuICAgICAgICB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHUsXG4gICAgICApO1xuICAgIH0pO1xuXG4gICAgLy8gUG9zaXRpb24gM0QgYWNvcm4gc3Bpbm5lciBhdCB0YWJsZSBjZW50ZXJcbiAgICB0aGlzLmFjb3JuU3Bpbm5lcj8uc2V0TGF5b3V0KHRoaXMubGF5b3V0LmNlbnRlclgsIHRoaXMubGF5b3V0LmNlbnRlclksIE1hdGgubWluKHcsIGgpKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3U2VhdEJhZGdlKHNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3NlYXRdO1xuICAgIGNvbnN0IHZpcyA9IHRoaXMuc2VhdFZpc3VhbHNbc2VhdF07XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICBjb25zdCBtZXRhID0gQU5JTUFMU1twLmFuaW1hbElkXTtcbiAgICBjb25zdCBpc0Fjb3JuV2lubmVyID0gdGhpcy5waGFzZSA9PT0gJ2Fjb3JuX3NwaW4nICYmIHRoaXMuYWNvcm5XaW5uZXJTZWF0ID09PSBzZWF0O1xuICAgIGNvbnN0IGlzVHVybiA9XG4gICAgICAodGhpcy5jdXJyZW50VHVybiA9PT0gc2VhdCAmJlxuICAgICAgICB0aGlzLnBoYXNlICE9PSAnZ2FtZW92ZXInICYmXG4gICAgICAgIHRoaXMucGhhc2UgIT09ICdkZWFsaW5nJyAmJlxuICAgICAgICB0aGlzLnBoYXNlICE9PSAnaW5pdGlhbF9wYWlycycgJiZcbiAgICAgICAgdGhpcy5waGFzZSAhPT0gJ2Fjb3JuX3NwaW4nKSB8fFxuICAgICAgaXNBY29ybldpbm5lcjtcbiAgICBjb25zdCBpc1RhcmdldCA9IHRoaXMucGhhc2UgPT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnICYmIHRoaXMuZHJhd1RhcmdldFNlYXQgPT09IHNlYXQ7XG5cbiAgICB2aXMudHVybkdsb3cuY2xlYXIoKTtcbiAgICBpZiAoaXNUdXJuIHx8IGlzVGFyZ2V0KSB7XG4gICAgICB2aXMudHVybkdsb3cuZmlsbFN0eWxlKFxuICAgICAgICBpc0Fjb3JuV2lubmVyID8gUEFMRVRURS5jb3JhbCA6IGlzVGFyZ2V0ID8gUEFMRVRURS5jb3JhbCA6IFBBTEVUVEUuaG9uZXksXG4gICAgICAgIGlzQWNvcm5XaW5uZXIgPyAwLjUyIDogMC4zOCxcbiAgICAgICk7XG4gICAgICB2aXMudHVybkdsb3cuZmlsbFJvdW5kZWRSZWN0KFxuICAgICAgICAtY2ZnLmJhZGdlVyAvIDIgLSA2LFxuICAgICAgICAtY2ZnLmJhZGdlSCAvIDIgLSA2LFxuICAgICAgICBjZmcuYmFkZ2VXICsgMTIsXG4gICAgICAgIGNmZy5iYWRnZUggKyAxMixcbiAgICAgICAgMjAsXG4gICAgICApO1xuICAgIH1cblxuICAgIHZpcy5iYWRnZUJnLmNsZWFyKCk7XG4gICAgdmlzLmJhZGdlQmcuZmlsbFN0eWxlKDB4NGUzNjI5LCAwLjE2KTtcbiAgICB2aXMuYmFkZ2VCZy5maWxsUm91bmRlZFJlY3QoLWNmZy5iYWRnZVcgLyAyICsgMiwgLWNmZy5iYWRnZUggLyAyICsgNCwgY2ZnLmJhZGdlVywgY2ZnLmJhZGdlSCwgMTYpO1xuICAgIHZpcy5iYWRnZUJnLmZpbGxTdHlsZShwLmZpbmlzaGVkUmFuayAhPT0gbnVsbCA/IDB4ZjNmOGVmIDogUEFMRVRURS5jcmVhbSwgMC45NSk7XG4gICAgdmlzLmJhZGdlQmcuZmlsbFJvdW5kZWRSZWN0KC1jZmcuYmFkZ2VXIC8gMiwgLWNmZy5iYWRnZUggLyAyLCBjZmcuYmFkZ2VXLCBjZmcuYmFkZ2VILCAxNik7XG4gICAgdmlzLmJhZGdlQmcubGluZVN0eWxlKFxuICAgICAgaXNUdXJuIHx8IGlzVGFyZ2V0ID8gMy41IDogMi41LFxuICAgICAgaXNUYXJnZXQgPyBQQUxFVFRFLmNvcmFsIDogaXNUdXJuID8gbWV0YS5hY2NlbnRDb2xvciA6IFBBTEVUVEUuYnJvd25JbmssXG4gICAgICAxLFxuICAgICk7XG4gICAgdmlzLmJhZGdlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLWNmZy5iYWRnZVcgLyAyLCAtY2ZnLmJhZGdlSCAvIDIsIGNmZy5iYWRnZVcsIGNmZy5iYWRnZUgsIDE2KTtcblxuICAgIHZpcy5jb3VudFRleHQuc2V0VGV4dChwLmZpbmlzaGVkUmFuayAhPT0gbnVsbCA/ICdcdTMwNDJcdTMwNENcdTMwOEFcdUZGMDEnIDogYCR7cC5oYW5kLmxlbmd0aH1cdTMwN0VcdTMwNDRgKTtcblxuICAgIGlmIChwLmZpbmlzaGVkUmFuayAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgaXNMb3NlciA9IHAuZmluaXNoZWRSYW5rID09PSA0O1xuICAgICAgdmlzLnN0YXR1c1RhZ1xuICAgICAgICAuc2V0VGV4dChpc0xvc2VyID8gJ1x1MzBEMFx1MzBEMFx1MjAyNicgOiBgJHtwLmZpbmlzaGVkUmFua31cdTRGNEQgXHUzMDQyXHUzMDRDXHUzMDhBXHVGRjAxYClcbiAgICAgICAgLnNldFN0eWxlKHtcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IGlzTG9zZXIgPyBQQUxFVFRFLmxhdmVuZGVySGV4IDogUEFMRVRURS5ob25leUhleCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZpcy5zdGF0dXNUYWcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTZWF0RXhwcmVzc2lvbihzZWF0OiBTZWF0SW5kZXgsIG92ZXJyaWRlPzogRXhwcmVzc2lvbkluZGV4KTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICBjb25zdCB2aXMgPSB0aGlzLnNlYXRWaXN1YWxzW3NlYXRdO1xuICAgIGlmICghcCB8fCAhdmlzKSByZXR1cm47XG5cbiAgICBsZXQgZXhwcjogRXhwcmVzc2lvbkluZGV4ID0gMDtcbiAgICBpZiAob3ZlcnJpZGUgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZXhwciA9IG92ZXJyaWRlO1xuICAgIH0gZWxzZSBpZiAocC5maW5pc2hlZFJhbmsgIT09IG51bGwpIHtcbiAgICAgIGV4cHIgPSBwLmZpbmlzaGVkUmFuayA9PT0gNCA/IDIgOiAzO1xuICAgIH0gZWxzZSBpZiAoXG4gICAgICBwLmhhbmQuc29tZSgoYykgPT4gYy5pc0pva2VyKSB8fFxuICAgICAgKHRoaXMucGhhc2UgPT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnICYmIHRoaXMuZHJhd1RhcmdldFNlYXQgPT09IHNlYXQpXG4gICAgKSB7XG4gICAgICBleHByID0gMTtcbiAgICB9XG5cbiAgICBwLmV4cHJlc3Npb24gPSBleHByO1xuICAgIHZpcy5wb3J0cmFpdC5zZXRGcmFtZShleHByKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaEFsbEJhZGdlcygpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgdGhpcy5yZWRyYXdTZWF0QmFkZ2UoaSBhcyBTZWF0SW5kZXgpO1xuICAgICAgdGhpcy51cGRhdGVTZWF0RXhwcmVzc2lvbihpIGFzIFNlYXRJbmRleCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXRCYW5uZXIodGV4dDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5iYW5uZXJUZXh0LnNldFRleHQodGV4dCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdCh0ZXh0OiBzdHJpbmcsIGNvbG9yID0gJyNmZmY4ZWMnKTogdm9pZCB7XG4gICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHRoaXMudG9hc3RUZXh0KTtcbiAgICB0aGlzLnRvYXN0VGV4dC5zZXRUZXh0KHRleHQpLnNldENvbG9yKGNvbG9yKS5zZXRBbHBoYSgxKS5zZXRTY2FsZSgwLjc1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy50b2FzdFRleHQsXG4gICAgICBzY2FsZTogMS4wNSxcbiAgICAgIGR1cmF0aW9uOiAxODAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB0aGlzLnRvYXN0VGV4dCxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICB5OiB0aGlzLmxheW91dC5oICogMC40LFxuICAgICAgICAgIGRlbGF5OiA2NTAsXG4gICAgICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnRvYXN0VGV4dC5zZXRZKHRoaXMubGF5b3V0LmggKiAwLjQ0KTtcbiAgICAgICAgICB9LFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduU3BhcmtsZXMoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvdW50ID0gMTApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwgJ3VpX3NwYXJrbGUnKS5zZXREZXB0aCgyNTApLnNldFNjYWxlKDAuMjUpO1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIGNvdW50ICsgTWF0aC5yYW5kb20oKSAqIDAuNDtcbiAgICAgIGNvbnN0IGRpc3QgPSAzNSArIE1hdGgucmFuZG9tKCkgKiA1NTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNwLFxuICAgICAgICB4OiB4ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCxcbiAgICAgICAgeTogeSArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QsXG4gICAgICAgIHNjYWxlOiAwLjU1LFxuICAgICAgICBhbmdsZTogMTgwLFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgZHVyYXRpb246IDQ2MCArIE1hdGgucmFuZG9tKCkgKiAyMDAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gc3AuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGFydE1hdGNoU2VxdWVuY2UoKTogdm9pZCB7XG4gICAgdGhpcy5waGFzZSA9ICdkZWFsaW5nJztcbiAgICB0aGlzLnNldEJhbm5lcignXHUzMEFCXHUzMEZDXHUzMEM5XHUzMDkyXHUzMDRGXHUzMDcwXHUzMDYzXHUzMDY2XHUzMDQ0XHUzMDdFXHUzMDU5Li4uJyk7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3NodWZmbGUnKTtcblxuICAgIGNvbnN0IGRlY2sgPSBjcmVhdGVEZWNrKCk7XG4gICAgY29uc3QgZGVhbHQgPSBkZWFsRGVja1RvRm91cihkZWNrKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgdGhpcy5wbGF5ZXJzW2ldLmhhbmQgPSBkZWFsdFtpXTtcbiAgICB9XG5cbiAgICB0aGlzLnJlYnVpbGRBbGxIYW5kU3ByaXRlcygpO1xuICAgIHRoaXMucmVmcmVzaEFsbEJhZGdlcygpO1xuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcblxuICAgIC8vIFBhdXNlIGJyaWVmbHkgc28gcGxheWVyIHNlZXMgZGVhbHQgaGFuZHMsIHRoZW4gYXV0by1kaXNjYXJkIGluaXRpYWwgcGFpcnNcbiAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoNjUwLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuICAgICAgdGhpcy5kaXNjYXJkSW5pdGlhbFBhaXJzKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRpc2NhcmRJbml0aWFsUGFpcnMoKTogdm9pZCB7XG4gICAgdGhpcy5waGFzZSA9ICdpbml0aWFsX3BhaXJzJztcbiAgICB0aGlzLnNldEJhbm5lcignXHUzMDU1XHUzMDQ0XHUzMDU3XHUzMDg3XHUzMDZFXHUzMERBXHUzMEEyXHUzMDkyXHUzMDU5XHUzMDY2XHUzMDhCXHUzMDg4XHVGRjAxJyk7XG5cbiAgICBsZXQgaW5pdGlhbFBhaXJzQ291bnQgPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXJzW2ldO1xuICAgICAgY29uc3QgeyBwYWlycywgcmVtYWluaW5nIH0gPSBleHRyYWN0UGFpcnMocC5oYW5kKTtcbiAgICAgIGlmIChwYWlycy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGluaXRpYWxQYWlyc0NvdW50ICs9IHBhaXJzLmxlbmd0aDtcbiAgICAgICAgcC5oYW5kID0gcmVtYWluaW5nO1xuICAgICAgICBwLnBhaXJzRGlzY2FyZGVkICs9IHBhaXJzLmxlbmd0aDtcbiAgICAgICAgaWYgKHAuaXNIdW1hbikge1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gcGFpcnMubGVuZ3RoICogMTAwO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMudG90YWxQYWlyc0Rpc2NhcmRlZCArPSBwYWlycy5sZW5ndGg7XG4gICAgICAgIC8vIFNob3cgdG9wIGNhcmQgb2YgZWFjaCBwYWlyIG9uIHRoZSBjZW50ZXIgcGlsZVxuICAgICAgICBmb3IgKGNvbnN0IFthXSBvZiBwYWlycykge1xuICAgICAgICAgIHRoaXMuYWRkVG9EaXNjYXJkUGlsZShhKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChpbml0aWFsUGFpcnNDb3VudCA+IDApIHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdwYWlyJyk7XG4gICAgICB0aGlzLnNwYXduU3BhcmtsZXModGhpcy5sYXlvdXQuY2VudGVyWCwgdGhpcy5sYXlvdXQuY2VudGVyWSwgMTQpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYFx1MzBEQVx1MzBBMlx1MzA5Mlx1MzA1OVx1MzA2Nlx1MzA1Rlx1MzA4OFx1RkYwMVx1RkYwOCR7aW5pdGlhbFBhaXJzQ291bnR9XHU3RDQ0XHVGRjA5YCk7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgaWYgYW55b25lIGZpbmlzaGVkIG9uIGluaXRpYWwgZGVhbCAocmFyZSBidXQgcG9zc2libGUhKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICB0aGlzLmNoZWNrUGxheWVyRmluaXNoZWQoaSBhcyBTZWF0SW5kZXgpO1xuICAgIH1cblxuICAgIHRoaXMucmVidWlsZEFsbEhhbmRTcHJpdGVzKCk7XG4gICAgdGhpcy5yZWZyZXNoQWxsQmFkZ2VzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDkwMCwgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgIGlmICh0aGlzLmNoZWNrR2FtZU92ZXIoKSkgcmV0dXJuO1xuICAgICAgdGhpcy5zdGFydEFjb3JuRmlyc3RUdXJuRGVjaWRlcigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGFydEFjb3JuRmlyc3RUdXJuRGVjaWRlcigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuXG4gICAgY29uc3QgYWN0aXZlU2VhdHMgPSB0aGlzLnBsYXllcnNcbiAgICAgIC5maWx0ZXIoKHApID0+IHAuZmluaXNoZWRSYW5rID09PSBudWxsICYmIHAuaGFuZC5sZW5ndGggPiAwKVxuICAgICAgLm1hcCgocCkgPT4gcC5zZWF0KTtcbiAgICBpZiAoYWN0aXZlU2VhdHMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmNoZWNrR2FtZU92ZXIoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCB3aW5uZXJTZWF0ID0gYWN0aXZlU2VhdHNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogYWN0aXZlU2VhdHMubGVuZ3RoKV07XG4gICAgdGhpcy5waGFzZSA9ICdhY29ybl9zcGluJztcbiAgICB0aGlzLmFjb3JuV2lubmVyU2VhdCA9IG51bGw7XG4gICAgdGhpcy5zZXRCYW5uZXIoJ1x1MzBDOVx1MzBGM1x1MzBCMFx1MzBFQVx1MzA2NyBcdTMwNTVcdTMwNDRcdTMwNTdcdTMwODdcdTMwNkVcdTc1NkFcdTMwOTJcdTMwNERcdTMwODFcdTMwOEJcdTMwODhcdUZGMDEnKTtcbiAgICB0aGlzLnJlZnJlc2hBbGxCYWRnZXMoKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG5cbiAgICB0aGlzLmFjb3JuU3Bpbm5lcj8uc2V0TGF5b3V0KFxuICAgICAgdGhpcy5sYXlvdXQuY2VudGVyWCxcbiAgICAgIHRoaXMubGF5b3V0LmNlbnRlclksXG4gICAgICBNYXRoLm1pbih0aGlzLmxheW91dC53LCB0aGlzLmxheW91dC5oKSxcbiAgICApO1xuICAgIHRoaXMuYWNvcm5TcGlubmVyPy5zdGFydCh3aW5uZXJTZWF0LCB7XG4gICAgICBvbkxhbmRlZDogKHNlYXQpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgICAgdGhpcy5hY29ybldpbm5lclNlYXQgPSBzZWF0O1xuICAgICAgICB0aGlzLmN1cnJlbnRUdXJuID0gc2VhdDtcblxuICAgICAgICBjb25zdCB3aW5uZXIgPSB0aGlzLnBsYXllcnNbc2VhdF07XG4gICAgICAgIGNvbnN0IHN0YXJ0TXNnID0gd2lubmVyLmlzSHVtYW4gPyAnXHUzMDQyXHUzMDZBXHUzMDVGXHUzMDRCXHUzMDg5XHUzMEI5XHUzMEJGXHUzMEZDXHUzMEM4XHVGRjAxJyA6IGAke3dpbm5lci5uYW1lfVx1MzA0Qlx1MzA4OVx1MzBCOVx1MzBCRlx1MzBGQ1x1MzBDOFx1RkYwMWA7XG4gICAgICAgIHRoaXMuc2V0QmFubmVyKGBcdTI2MDUgJHtzdGFydE1zZ31gKTtcbiAgICAgICAgdGhpcy50b2FzdFRleHQuc2V0WShNYXRoLm1heCh0aGlzLmxheW91dC5jb21wYWN0ID8gODIgOiAxMTIsIHRoaXMubGF5b3V0LmNlbnRlclkgLSAodGhpcy5sYXlvdXQuY29tcGFjdCA/IDg4IDogMTIyKSkpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChzdGFydE1zZywgJyNmZmU4OGEnKTtcblxuICAgICAgICB0aGlzLnVwZGF0ZVNlYXRFeHByZXNzaW9uKHNlYXQsIDMpO1xuICAgICAgICB0aGlzLnJlZHJhd1NlYXRCYWRnZShzZWF0KTtcblxuICAgICAgICBjb25zdCBzZWF0Q2ZnID0gdGhpcy5sYXlvdXQuc2VhdHNbc2VhdF07XG4gICAgICAgIHRoaXMuc3Bhd25TcGFya2xlcyhzZWF0Q2ZnLmJhZGdlWCwgc2VhdENmZy5iYWRnZVksIDE0KTtcblxuICAgICAgICBjb25zdCB2aXMgPSB0aGlzLnNlYXRWaXN1YWxzW3NlYXRdO1xuICAgICAgICBpZiAodmlzKSB7XG4gICAgICAgICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHZpcy5iYWRnZUNvbnRhaW5lcik7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IHZpcy5iYWRnZUNvbnRhaW5lcixcbiAgICAgICAgICAgIHNjYWxlOiAxLjEyLFxuICAgICAgICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgICAgICAgIHlveW86IHRydWUsXG4gICAgICAgICAgICByZXBlYXQ6IDEsXG4gICAgICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgICAgIH0sXG4gICAgICBvbkNvbXBsZXRlOiAoc2VhdCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuICAgICAgICB0aGlzLmFjb3JuV2lubmVyU2VhdCA9IG51bGw7XG4gICAgICAgIHRoaXMuYmVnaW5UdXJuKHNlYXQpO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkVG9EaXNjYXJkUGlsZShjYXJkOiBDYXJkRGF0YSk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuZGlzY2FyZFNwcml0ZXMubGVuZ3RoO1xuICAgIGNvbnN0IGppdHRlclggPSAoKGlkeCAlIDUpIC0gMikgKiA0O1xuICAgIGNvbnN0IGppdHRlclkgPSAoKChpZHggKiAzKSAlIDUpIC0gMikgKiAzO1xuICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLmxheW91dC5jZW50ZXJYICsgaml0dGVyWCwgdGhpcy5sYXlvdXQuY2VudGVyWSArIGppdHRlclksIENBUkRfU0hFRVRfS0VZLCBjYXJkLnRleHR1cmVLZXkpXG4gICAgICAuc2V0U2NhbGUodGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1KVxuICAgICAgLnNldEFuZ2xlKFBoYXNlci5NYXRoLkJldHdlZW4oLTE2LCAxNikpXG4gICAgICAuc2V0RGVwdGgoMTAgKyBNYXRoLm1pbihpZHgsIDE0KSk7XG4gICAgdGhpcy5kaXNjYXJkU3ByaXRlcy5wdXNoKHNwKTtcbiAgICAvLyBLZWVwIGF0IG1vc3QgOCB2aXNpYmxlIHNwcml0ZXMgaW4gdGhlIHN0YWNrIHRvIGtlZXAgZHJhdyBjYWxscyBsZWFuXG4gICAgaWYgKHRoaXMuZGlzY2FyZFNwcml0ZXMubGVuZ3RoID4gOCkge1xuICAgICAgY29uc3Qgb2xkZXN0ID0gdGhpcy5kaXNjYXJkU3ByaXRlcy5zaGlmdCgpO1xuICAgICAgb2xkZXN0Py5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuZGlzY2FyZExhYmVsLnNldFRleHQoYFx1MzBEQVx1MzBBMlx1NjIxMFx1N0FDQjogJHt0aGlzLnRvdGFsUGFpcnNEaXNjYXJkZWR9XHU3RDQ0YCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZEFsbEhhbmRTcHJpdGVzKCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICB0aGlzLnJlYnVpbGRIYW5kRm9yU2VhdChpIGFzIFNlYXRJbmRleCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRDYXJkU2xvdFRyYW5zZm9ybShcbiAgICBzZWF0OiBTZWF0SW5kZXgsXG4gICAgaW5kZXg6IG51bWJlcixcbiAgICB0b3RhbDogbnVtYmVyLFxuICApOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBhbmdsZTogbnVtYmVyOyBzY2FsZTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3NlYXRdO1xuICAgIGNvbnN0IHNjYWxlID0gc2VhdCA9PT0gMCA/IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuIDogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1O1xuICAgIGNvbnN0IG1pZCA9ICh0b3RhbCAtIDEpIC8gMjtcbiAgICBjb25zdCBvZmZzZXQgPSBpbmRleCAtIG1pZDtcbiAgICBjb25zdCBpZGVhbFN0ZXAgPSBzZWF0ID09PSAwID8gNTggKiAoc2NhbGUgLyAwLjUyKSA6IDI4ICogKHNjYWxlIC8gMC4zNik7XG4gICAgY29uc3Qgc3RlcCA9IHRvdGFsID4gMSA/IE1hdGgubWluKGlkZWFsU3RlcCwgY2ZnLm1heFNwYW4gLyAodG90YWwgLSAxKSkgOiAwO1xuICAgIGNvbnN0IG5vcm0gPSBtaWQgPiAwID8gb2Zmc2V0IC8gbWlkIDogMDsgLy8gLTEgLi4gKzFcbiAgICBjb25zdCBub3JtU3EgPSBub3JtICogbm9ybTtcblxuICAgIGlmIChjZmcudmVydGljYWwpIHtcbiAgICAgIGNvbnN0IGRpciA9IHNlYXQgPT09IDEgPyAxIDogLTE7XG4gICAgICBjb25zdCBtYXhBcmNoID0gTWF0aC5taW4oMTIsIHRvdGFsICogMS41KTtcbiAgICAgIGNvbnN0IGFyY2ggPSBub3JtU3EgKiAtbWF4QXJjaCAqIGRpcjtcbiAgICAgIGNvbnN0IG1heEhhbGZBbmdsZSA9IE1hdGgubWluKDEwLCB0b3RhbCAqIDEuOCk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB4OiBjZmcuaGFuZFggKyBhcmNoLFxuICAgICAgICB5OiBjZmcuaGFuZFkgKyBvZmZzZXQgKiBzdGVwLFxuICAgICAgICBhbmdsZTogKHNlYXQgPT09IDEgPyA5MCA6IC05MCkgKyBub3JtICogbWF4SGFsZkFuZ2xlICogZGlyLFxuICAgICAgICBzY2FsZSxcbiAgICAgIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IG1heEFyY2hZID0gc2VhdCA9PT0gMCA/IE1hdGgubWluKDE2LCB0b3RhbCAqIDIuMCkgOiBNYXRoLm1pbig5LCB0b3RhbCAqIDEuNCk7XG4gICAgICBjb25zdCBhcmNoWSA9IG5vcm1TcSAqIChzZWF0ID09PSAwID8gbWF4QXJjaFkgOiAtbWF4QXJjaFkpO1xuICAgICAgY29uc3QgbWF4SGFsZkFuZ2xlID0gc2VhdCA9PT0gMCA/IE1hdGgubWluKDEyLCB0b3RhbCAqIDIuMikgOiBNYXRoLm1pbigxMCwgdG90YWwgKiAxLjgpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgeDogY2ZnLmhhbmRYICsgb2Zmc2V0ICogc3RlcCxcbiAgICAgICAgeTogY2ZnLmhhbmRZICsgYXJjaFksXG4gICAgICAgIGFuZ2xlOiBub3JtICogKHNlYXQgPT09IDAgPyBtYXhIYWxmQW5nbGUgOiAtbWF4SGFsZkFuZ2xlKSxcbiAgICAgICAgc2NhbGUsXG4gICAgICB9O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZEhhbmRGb3JTZWF0KHNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIC8vIERlc3Ryb3kgb2xkIGNhcmQgc3ByaXRlcyBmb3IgdGhpcyBzZWF0XG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLmhhbmRTcHJpdGVzW3NlYXRdKSB7XG4gICAgICBzcC5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuaGFuZFNwcml0ZXNbc2VhdF0gPSBbXTtcblxuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcnNbc2VhdF07XG4gICAgaWYgKCFwIHx8IHAuaGFuZC5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGNvbnN0IGlzRHJhd1RhcmdldCA9XG4gICAgICB0aGlzLnBoYXNlID09PSAnd2FpdGluZ19odW1hbl9kcmF3JyAmJiB0aGlzLmRyYXdUYXJnZXRTZWF0ID09PSBzZWF0O1xuXG4gICAgcC5oYW5kLmZvckVhY2goKGNhcmQsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc2xvdCA9IHRoaXMuZ2V0Q2FyZFNsb3RUcmFuc2Zvcm0oc2VhdCwgaWR4LCBwLmhhbmQubGVuZ3RoKTtcbiAgICAgIGNvbnN0IGZyYW1lTmFtZSA9IHNlYXQgPT09IDAgPyBjYXJkLnRleHR1cmVLZXkgOiBDQVJEX0ZSQU1FX0JBQ0s7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzbG90LngsIHNsb3QueSwgQ0FSRF9TSEVFVF9LRVksIGZyYW1lTmFtZSlcbiAgICAgICAgLnNldFNjYWxlKHNsb3Quc2NhbGUpXG4gICAgICAgIC5zZXRBbmdsZShzbG90LmFuZ2xlKVxuICAgICAgICAuc2V0RGVwdGgoNTAgKyBpZHgpO1xuXG4gICAgICBpZiAoaXNEcmF3VGFyZ2V0KSB7XG4gICAgICAgIC8vIE1ha2UgdGFyZ2V0IENQVSdzIGNhcmRzIGNvbWZvcnRhYmx5IGNsaWNrYWJsZS90YXBwYWJsZVxuICAgICAgICBzcC5zZXRJbnRlcmFjdGl2ZShcbiAgICAgICAgICBuZXcgUGhhc2VyLkdlb20uUmVjdGFuZ2xlKENBUkRfUkVDVC54IC0gMTAsIENBUkRfUkVDVC55IC0gNiwgQ0FSRF9SRUNULncgKyAyMCwgQ0FSRF9SRUNULmggKyAxMiksXG4gICAgICAgICAgUGhhc2VyLkdlb20uUmVjdGFuZ2xlLkNvbnRhaW5zLFxuICAgICAgICApO1xuICAgICAgICBpZiAoc3AuaW5wdXQpIHtcbiAgICAgICAgICBzcC5pbnB1dC5jdXJzb3IgPSAncG9pbnRlcic7XG4gICAgICAgIH1cblxuICAgICAgICBzcC5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnKSByZXR1cm47XG4gICAgICAgICAgdGhpcy5zZXRIb3ZlcmVkVGFyZ2V0Q2FyZChpZHgpO1xuICAgICAgICB9KTtcbiAgICAgICAgc3Aub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnKSByZXR1cm47XG4gICAgICAgICAgaWYgKHRoaXMuaG92ZXJlZENhcmRJbmRleCA9PT0gaWR4KSB7XG4gICAgICAgICAgICB0aGlzLnNldEhvdmVyZWRUYXJnZXRDYXJkKC0xKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICBzcC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnKSByZXR1cm47XG4gICAgICAgICAgdGhpcy5leGVjdXRlRHJhdygwLCBzZWF0LCBpZHgpO1xuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSBpZiAoc2VhdCA9PT0gMCkge1xuICAgICAgICAvLyBHZW50bGUgaG92ZXItcGVlayBvbiBodW1hbidzIG93biBoYW5kIHNvIGNhcmRzIGluIGEgMTMtMTQgY2FyZCBmYW4gYXJlIGVhc3kgdG8gaW5zcGVjdFxuICAgICAgICBzcC5zZXRJbnRlcmFjdGl2ZShcbiAgICAgICAgICBuZXcgUGhhc2VyLkdlb20uUmVjdGFuZ2xlKENBUkRfUkVDVC54LCBDQVJEX1JFQ1QueSwgQ0FSRF9SRUNULncsIENBUkRfUkVDVC5oKSxcbiAgICAgICAgICBQaGFzZXIuR2VvbS5SZWN0YW5nbGUuQ29udGFpbnMsXG4gICAgICAgICk7XG4gICAgICAgIHNwLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2Yoc3ApO1xuICAgICAgICAgIHNwLnNldERlcHRoKDcyKTtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogc3AsXG4gICAgICAgICAgICB5OiBzbG90LnkgLSAxOCxcbiAgICAgICAgICAgIHNjYWxlOiBzbG90LnNjYWxlICogMS4wOCxcbiAgICAgICAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICAgICAgc3Aub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHNwKTtcbiAgICAgICAgICBzcC5zZXREZXB0aCg1MCArIGlkeCk7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IHNwLFxuICAgICAgICAgICAgeTogc2xvdC55LFxuICAgICAgICAgICAgc2NhbGU6IHNsb3Quc2NhbGUsXG4gICAgICAgICAgICBkdXJhdGlvbjogOTAsXG4gICAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuaGFuZFNwcml0ZXNbc2VhdF0ucHVzaChzcCk7XG4gICAgfSk7XG5cbiAgICAvLyBJZiBrZXlib2FyZC9nYW1lcGFkIGN1cnNvciBpcyBhY3RpdmUgb24gdGFyZ2V0IGhhbmQsIGhpZ2hsaWdodCBpdFxuICAgIGlmIChpc0RyYXdUYXJnZXQgJiYgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4ID49IDAgJiYgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4IDwgcC5oYW5kLmxlbmd0aCkge1xuICAgICAgdGhpcy5hcHBseUhvdmVyVmlzdWFscyhzZWF0LCB0aGlzLmhvdmVyZWRDYXJkSW5kZXgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0SG92ZXJlZFRhcmdldENhcmQoaWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kcmF3VGFyZ2V0U2VhdCA9PT0gbnVsbCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmhvdmVyZWRDYXJkSW5kZXggIT09IGlkeCAmJiBpZHggPj0gMCkge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3RpY2snLCB7IHZvbHVtZTogMC40NSwgcmF0ZTogMS4wNSB9KTtcbiAgICB9XG4gICAgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4ID0gaWR4O1xuICAgIGlmIChpZHggPj0gMCkgdGhpcy5rYmRTZWxlY3RlZEluZGV4ID0gaWR4O1xuICAgIHRoaXMuYXBwbHlIb3ZlclZpc3VhbHModGhpcy5kcmF3VGFyZ2V0U2VhdCwgaWR4KTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlIb3ZlclZpc3VhbHMoc2VhdDogU2VhdEluZGV4LCBhY3RpdmVJZHg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNwcml0ZXMgPSB0aGlzLmhhbmRTcHJpdGVzW3NlYXRdO1xuICAgIGNvbnN0IHRvdGFsID0gc3ByaXRlcy5sZW5ndGg7XG4gICAgY29uc3QgY2ZnID0gdGhpcy5sYXlvdXQuc2VhdHNbc2VhdF07XG5cbiAgICBzcHJpdGVzLmZvckVhY2goKHNwLCBpKSA9PiB7XG4gICAgICBjb25zdCBzbG90ID0gdGhpcy5nZXRDYXJkU2xvdFRyYW5zZm9ybShzZWF0LCBpLCB0b3RhbCk7XG4gICAgICBjb25zdCBpc0hvdmVyZWQgPSBpID09PSBhY3RpdmVJZHg7XG4gICAgICBjb25zdCBwdWxsID0gaXNIb3ZlcmVkID8gMjQgOiAwO1xuICAgICAgbGV0IHR4ID0gc2xvdC54O1xuICAgICAgbGV0IHR5ID0gc2xvdC55O1xuICAgICAgaWYgKGNmZy52ZXJ0aWNhbCkge1xuICAgICAgICB0eCArPSBzZWF0ID09PSAxID8gcHVsbCA6IC1wdWxsO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdHkgKz0gc2VhdCA9PT0gMiA/IHB1bGwgOiAtcHVsbDtcbiAgICAgIH1cblxuICAgICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHNwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNwLFxuICAgICAgICB4OiB0eCxcbiAgICAgICAgeTogdHksXG4gICAgICAgIHNjYWxlOiBpc0hvdmVyZWQgPyBzbG90LnNjYWxlICogMS4xOCA6IHNsb3Quc2NhbGUsXG4gICAgICAgIGR1cmF0aW9uOiAxMTAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgICBzcC5zZXREZXB0aChpc0hvdmVyZWQgPyA3NSA6IDUwICsgaSk7XG4gICAgICBpZiAoaXNIb3ZlcmVkKSB7XG4gICAgICAgIHNwLnNldFRpbnQoMHhmZmY2ZDYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3AuY2xlYXJUaW50KCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG1vdmVLZXlib2FyZENhcmRDdXJzb3IoZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBoYXNlICE9PSAnd2FpdGluZ19odW1hbl9kcmF3JyB8fCB0aGlzLmRyYXdUYXJnZXRTZWF0ID09PSBudWxsKSByZXR1cm47XG4gICAgY29uc3QgdGFyZ2V0SGFuZCA9IHRoaXMucGxheWVyc1t0aGlzLmRyYXdUYXJnZXRTZWF0XS5oYW5kO1xuICAgIGlmICh0YXJnZXRIYW5kLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIHRoaXMua2JkU2VsZWN0ZWRJbmRleCA9XG4gICAgICAodGhpcy5rYmRTZWxlY3RlZEluZGV4ICsgZGVsdGEgKyB0YXJnZXRIYW5kLmxlbmd0aCkgJSB0YXJnZXRIYW5kLmxlbmd0aDtcbiAgICB0aGlzLnNldEhvdmVyZWRUYXJnZXRDYXJkKHRoaXMua2JkU2VsZWN0ZWRJbmRleCk7XG4gIH1cblxuICBwcml2YXRlIGNvbmZpcm1LZXlib2FyZERyYXcoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnIHx8IHRoaXMuZHJhd1RhcmdldFNlYXQgPT09IG51bGwpIHJldHVybjtcbiAgICBjb25zdCB0YXJnZXRIYW5kID0gdGhpcy5wbGF5ZXJzW3RoaXMuZHJhd1RhcmdldFNlYXRdLmhhbmQ7XG4gICAgaWYgKHRhcmdldEhhbmQubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgY29uc3QgaWR4ID1cbiAgICAgIHRoaXMuaG92ZXJlZENhcmRJbmRleCA+PSAwICYmIHRoaXMuaG92ZXJlZENhcmRJbmRleCA8IHRhcmdldEhhbmQubGVuZ3RoXG4gICAgICAgID8gdGhpcy5ob3ZlcmVkQ2FyZEluZGV4XG4gICAgICAgIDogTWF0aC5taW4odGhpcy5rYmRTZWxlY3RlZEluZGV4LCB0YXJnZXRIYW5kLmxlbmd0aCAtIDEpO1xuICAgIHRoaXMuZXhlY3V0ZURyYXcoMCwgdGhpcy5kcmF3VGFyZ2V0U2VhdCwgaWR4KTtcbiAgfVxuXG4gIHByaXZhdGUgYmVnaW5UdXJuKHNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgaWYgKHRoaXMuY2hlY2tHYW1lT3ZlcigpKSByZXR1cm47XG5cbiAgICB0aGlzLmN1cnJlbnRUdXJuID0gc2VhdDtcbiAgICB0aGlzLnR1cm5Db3VudCsrO1xuICAgIGNvbnN0IHRhcmdldCA9IGdldE5leHRBY3RpdmVTZWF0KHRoaXMucGxheWVycywgc2VhdCk7XG4gICAgaWYgKHRhcmdldCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5jaGVja0dhbWVPdmVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuZHJhd1RhcmdldFNlYXQgPSB0YXJnZXQ7XG4gICAgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4ID0gLTE7XG4gICAgdGhpcy5rYmRTZWxlY3RlZEluZGV4ID0gMDtcblxuICAgIGNvbnN0IGRyYXdlciA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICBjb25zdCB2aWN0aW0gPSB0aGlzLnBsYXllcnNbdGFyZ2V0XTtcblxuICAgIGlmIChkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgdGhpcy5waGFzZSA9ICd3YWl0aW5nX2h1bWFuX2RyYXcnO1xuICAgICAgdGhpcy5zZXRCYW5uZXIoYFx1MzA0Mlx1MzA2QVx1MzA1Rlx1MzA2RVx1NzU2QVx1RkYwMSAke3ZpY3RpbS5uYW1lfVx1MzA0Qlx1MzA4OSAxXHUzMDdFXHUzMDQ0XHUzMDQ4XHUzMDg5XHUzMDkzXHUzMDY3XHUzMDZEYCk7XG4gICAgICB0aGlzLnJlYnVpbGRIYW5kRm9yU2VhdCh0YXJnZXQpO1xuICAgICAgdGhpcy5wb3NpdGlvblRhcmdldEFycm93KHRhcmdldCk7XG4gICAgICB0aGlzLnRhcmdldEFycm93LnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGhhc2UgPSAnY3B1X3RoaW5raW5nJztcbiAgICAgIHRoaXMudGFyZ2V0QXJyb3cuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnNldEJhbm5lcihgJHtkcmF3ZXIubmFtZX1cdTMwNkVcdTc1NkFcdTIwMjZcdUZGMDgke3ZpY3RpbS5uYW1lfVx1MzA0Qlx1MzA4OVx1NUYxNVx1MzA0Rlx1MzA4OFx1RkYwOWApO1xuICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDY4MCwgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93biB8fCB0aGlzLnBoYXNlICE9PSAnY3B1X3RoaW5raW5nJykgcmV0dXJuO1xuICAgICAgICBjb25zdCBwaWNrSWR4ID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogdmljdGltLmhhbmQubGVuZ3RoKTtcbiAgICAgICAgdGhpcy5leGVjdXRlRHJhdyhzZWF0LCB0YXJnZXQsIHBpY2tJZHgpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWZyZXNoQWxsQmFkZ2VzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3NpdGlvblRhcmdldEFycm93KHRhcmdldFNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3RhcmdldFNlYXRdO1xuICAgIGNvbnN0IHRvcFNhZmVZID0gdGhpcy5sYXlvdXQuY29tcGFjdCA/IDU4IDogNzY7XG4gICAgY29uc3QgY291bnQgPSB0aGlzLnBsYXllcnNbdGFyZ2V0U2VhdF0/LmhhbmQubGVuZ3RoID8/IDE7XG4gICAgY29uc3QgaWRlYWxTdGVwID0gMjggKiAodGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1IC8gMC4zNik7XG4gICAgY29uc3QgYWN0dWFsU3BhbiA9IGNvdW50ID4gMSA/IE1hdGgubWluKGlkZWFsU3RlcCAqIChjb3VudCAtIDEpLCBjZmcubWF4U3BhbikgOiAwO1xuICAgIGNvbnN0IGhhbGZDYXJkSCA9IChDQVJEX1JFQ1QudyAqIHRoaXMubGF5b3V0LmNhcmRTY2FsZUNwdSkgKiAwLjU7XG4gICAgdGhpcy50YXJnZXRBcnJvdy5zZXRGb250U2l6ZSh0aGlzLmxheW91dC5jb21wYWN0ID8gMTIgOiAxNSk7XG4gICAgaWYgKHRhcmdldFNlYXQgPT09IDEgfHwgdGFyZ2V0U2VhdCA9PT0gMykge1xuICAgICAgY29uc3QgYXJyb3dZID0gTWF0aC5tYXgodG9wU2FmZVksIGNmZy5oYW5kWSAtIGFjdHVhbFNwYW4gKiAwLjUgLSBoYWxmQ2FyZEggLSAxNik7XG4gICAgICBjb25zdCB4TnVkZ2UgPSB0aGlzLmxheW91dC5jb21wYWN0ID8gKHRhcmdldFNlYXQgPT09IDEgPyAtMjIgOiAyMikgOiAwO1xuICAgICAgdGhpcy50YXJnZXRBcnJvdy5zZXRUZXh0KCdcdTI1QkMgXHUzMDUzXHUzMDUzXHUzMDkyXHU1RjE1XHUzMDRGXHVGRjAxJykuc2V0UG9zaXRpb24oY2ZnLmhhbmRYICsgeE51ZGdlLCBhcnJvd1kpO1xuICAgIH0gZWxzZSBpZiAodGFyZ2V0U2VhdCA9PT0gMikge1xuICAgICAgY29uc3QgYXJyb3dZID0gY2ZnLmhhbmRZICsgKENBUkRfUkVDVC5oICogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1KSAqIDAuNSArIDE4O1xuICAgICAgdGhpcy50YXJnZXRBcnJvdy5zZXRUZXh0KCdcdTI1QjIgXHUzMDUzXHUzMDUzXHUzMDkyXHU1RjE1XHUzMDRGXHVGRjAxJykuc2V0UG9zaXRpb24oY2ZnLmhhbmRYLCBhcnJvd1kpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZURyYXcoZHJhd2VyU2VhdDogU2VhdEluZGV4LCB2aWN0aW1TZWF0OiBTZWF0SW5kZXgsIGNhcmRJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICBjb25zdCBkcmF3ZXIgPSB0aGlzLnBsYXllcnNbZHJhd2VyU2VhdF07XG4gICAgY29uc3QgdmljdGltID0gdGhpcy5wbGF5ZXJzW3ZpY3RpbVNlYXRdO1xuICAgIGlmIChjYXJkSW5kZXggPCAwIHx8IGNhcmRJbmRleCA+PSB2aWN0aW0uaGFuZC5sZW5ndGgpIHJldHVybjtcblxuICAgIHRoaXMucGhhc2UgPSAnYW5pbWF0aW5nJztcbiAgICB0aGlzLmhvdmVyZWRDYXJkSW5kZXggPSAtMTtcbiAgICB0aGlzLnRhcmdldEFycm93LnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gR2V0IHN0YXJ0IHBvc2l0aW9uIGZyb20gdmljdGltJ3MgY2FyZCBzcHJpdGVcbiAgICBjb25zdCB2aWN0aW1TcHJpdGUgPSB0aGlzLmhhbmRTcHJpdGVzW3ZpY3RpbVNlYXRdW2NhcmRJbmRleF07XG4gICAgY29uc3Qgc3RhcnRYID0gdmljdGltU3ByaXRlID8gdmljdGltU3ByaXRlLnggOiB0aGlzLmxheW91dC5zZWF0c1t2aWN0aW1TZWF0XS5oYW5kWDtcbiAgICBjb25zdCBzdGFydFkgPSB2aWN0aW1TcHJpdGUgPyB2aWN0aW1TcHJpdGUueSA6IHRoaXMubGF5b3V0LnNlYXRzW3ZpY3RpbVNlYXRdLmhhbmRZO1xuICAgIGNvbnN0IHN0YXJ0U2NhbGUgPSB2aWN0aW1TcHJpdGUgPyB2aWN0aW1TcHJpdGUuc2NhbGUgOiB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHU7XG5cbiAgICAvLyBSZW1vdmUgY2FyZCBmcm9tIHZpY3RpbSdzIGhhbmRcbiAgICBjb25zdCBbZHJhd25DYXJkXSA9IHZpY3RpbS5oYW5kLnNwbGljZShjYXJkSW5kZXgsIDEpO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdkcmF3Jyk7XG5cbiAgICAvLyBSZWZyZXNoIHZpY3RpbSdzIHJlbWFpbmluZyBoYW5kIGltbWVkaWF0ZWx5XG4gICAgdGhpcy5yZWJ1aWxkSGFuZEZvclNlYXQodmljdGltU2VhdCk7XG4gICAgdGhpcy5jaGVja1BsYXllckZpbmlzaGVkKHZpY3RpbVNlYXQpO1xuICAgIHRoaXMucmVmcmVzaEFsbEJhZGdlcygpO1xuXG4gICAgLy8gQ3JlYXRlIGZseWluZyBjYXJkIHNwcml0ZVxuICAgIGNvbnN0IHNob3dGYWNlSW1tZWRpYXRlbHkgPSBkcmF3ZXIuaXNIdW1hbiB8fCBkcmF3bkNhcmQuaXNKb2tlcjtcbiAgICBjb25zdCBmbHlpbmdDYXJkID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSwgQ0FSRF9TSEVFVF9LRVksIHNob3dGYWNlSW1tZWRpYXRlbHkgPyBkcmF3bkNhcmQudGV4dHVyZUtleSA6IENBUkRfRlJBTUVfQkFDSylcbiAgICAgIC5zZXRTY2FsZShzdGFydFNjYWxlKVxuICAgICAgLnNldERlcHRoKDQxMCk7XG5cbiAgICAvLyBGbHkgdG8gY2VudGVyIHNwb3RsaWdodCBmaXJzdCBpZiBKb2tlciBvciBodW1hbiBkcmF3LCBvdGhlcndpc2UgZmx5IHRvd2FyZCBkcmF3ZXJcbiAgICBpZiAoZHJhd25DYXJkLmlzSm9rZXIpIHtcbiAgICAgIHRoaXMudHJpZ2dlckpva2VyU2VxdWVuY2UoZHJhd2VyU2VhdCwgZHJhd25DYXJkLCBmbHlpbmdDYXJkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBwYWlySWR4ID0gZmluZFBhaXJJbmRleChkcmF3ZXIuaGFuZCwgZHJhd25DYXJkKTtcbiAgICBjb25zdCBkZXN0Q2ZnID0gdGhpcy5sYXlvdXQuc2VhdHNbZHJhd2VyU2VhdF07XG5cbiAgICBpZiAocGFpcklkeCA+PSAwKSB7XG4gICAgICAvLyBQYWlyIG1hdGNoISBGbHkgZHJhd24gY2FyZCB0byBjZW50ZXIsIHNob3cgYm90aCBjYXJkcywgc3BhcmtsZSAmIGRpc2NhcmRcbiAgICAgIGNvbnN0IFttYXRjaGVkQ2FyZF0gPSBkcmF3ZXIuaGFuZC5zcGxpY2UocGFpcklkeCwgMSk7XG4gICAgICBkcmF3ZXIucGFpcnNEaXNjYXJkZWQgKz0gMTtcbiAgICAgIGlmIChkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgICB0aGlzLnNjb3JlICs9IDEwMDtcbiAgICAgIH1cbiAgICAgIHRoaXMudG90YWxQYWlyc0Rpc2NhcmRlZCArPSAxO1xuXG4gICAgICBjb25zdCBtYXRjaFN0YXJ0U3ByaXRlID0gdGhpcy5oYW5kU3ByaXRlc1tkcmF3ZXJTZWF0XVtwYWlySWR4XTtcbiAgICAgIGNvbnN0IG1TdGFydFggPSBtYXRjaFN0YXJ0U3ByaXRlID8gbWF0Y2hTdGFydFNwcml0ZS54IDogZGVzdENmZy5oYW5kWDtcbiAgICAgIGNvbnN0IG1TdGFydFkgPSBtYXRjaFN0YXJ0U3ByaXRlID8gbWF0Y2hTdGFydFNwcml0ZS55IDogZGVzdENmZy5oYW5kWTtcbiAgICAgIHRoaXMucmVidWlsZEhhbmRGb3JTZWF0KGRyYXdlclNlYXQpO1xuXG4gICAgICBjb25zdCBmbHlpbmdNYXRjaCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShtU3RhcnRYLCBtU3RhcnRZLCBDQVJEX1NIRUVUX0tFWSwgbWF0Y2hlZENhcmQudGV4dHVyZUtleSlcbiAgICAgICAgLnNldFNjYWxlKGRyYXdlci5pc0h1bWFuID8gdGhpcy5sYXlvdXQuY2FyZFNjYWxlSHVtYW4gOiB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHUpXG4gICAgICAgIC5zZXREZXB0aCgyMTApO1xuXG4gICAgICBmbHlpbmdDYXJkLnNldEZyYW1lKGRyYXduQ2FyZC50ZXh0dXJlS2V5KS5zZXREZXB0aCgyMTEpO1xuXG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBmbHlpbmdDYXJkLFxuICAgICAgICB4OiB0aGlzLmxheW91dC5jZW50ZXJYIC0gMzIsXG4gICAgICAgIHk6IHRoaXMubGF5b3V0LmNlbnRlclksXG4gICAgICAgIHNjYWxlOiB0aGlzLmxheW91dC5jYXJkU2NhbGVIdW1hbiAqIDAuOSxcbiAgICAgICAgYW5nbGU6IC04LFxuICAgICAgICBkdXJhdGlvbjogMzIwLFxuICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogZmx5aW5nTWF0Y2gsXG4gICAgICAgIHg6IHRoaXMubGF5b3V0LmNlbnRlclggKyAzMixcbiAgICAgICAgeTogdGhpcy5sYXlvdXQuY2VudGVyWSxcbiAgICAgICAgc2NhbGU6IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuICogMC45LFxuICAgICAgICBhbmdsZTogOCxcbiAgICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdwYWlyJyk7XG4gICAgICAgICAgdGhpcy5zcGF3blNwYXJrbGVzKHRoaXMubGF5b3V0LmNlbnRlclgsIHRoaXMubGF5b3V0LmNlbnRlclksIDE0KTtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdChgXHUzMERBXHUzMEEyXHU2MjEwXHU3QUNCXHVGRjAxXHVGRjA4JHtkcmF3bkNhcmQucmFua0xhYmVsfVx1MzBGQiR7ZHJhd25DYXJkLmFuaW1hbE5hbWV9XHVGRjA5YCwgJyNmZmY1YjgnKTtcblxuICAgICAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCg0MjAsICgpID0+IHtcbiAgICAgICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgICAgICBmbHlpbmdDYXJkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIGZseWluZ01hdGNoLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIHRoaXMuYWRkVG9EaXNjYXJkUGlsZShkcmF3bkNhcmQpO1xuICAgICAgICAgICAgdGhpcy5jaGVja1BsYXllckZpbmlzaGVkKGRyYXdlclNlYXQpO1xuICAgICAgICAgICAgdGhpcy5maW5pc2hUdXJuKGRyYXdlclNlYXQpO1xuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIE5vIHBhaXIgXHUyMDE0IHNsaWRlIGludG8gZHJhd2VyJ3MgaGFuZFxuICAgICAgY29uc3QgbWlkWCA9IGRyYXdlci5pc0h1bWFuID8gdGhpcy5sYXlvdXQuY2VudGVyWCA6IChzdGFydFggKyBkZXN0Q2ZnLmhhbmRYKSAvIDI7XG4gICAgICBjb25zdCBtaWRZID0gZHJhd2VyLmlzSHVtYW4gPyB0aGlzLmxheW91dC5jZW50ZXJZIDogKHN0YXJ0WSArIGRlc3RDZmcuaGFuZFkpIC8gMjtcblxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogZmx5aW5nQ2FyZCxcbiAgICAgICAgeDogbWlkWCxcbiAgICAgICAgeTogbWlkWSxcbiAgICAgICAgc2NhbGU6IGRyYXdlci5pc0h1bWFuID8gdGhpcy5sYXlvdXQuY2FyZFNjYWxlSHVtYW4gKiAxLjEgOiB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHUgKiAxLjE1LFxuICAgICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IGZseWluZ0NhcmQsXG4gICAgICAgICAgICB4OiBkZXN0Q2ZnLmhhbmRYLFxuICAgICAgICAgICAgeTogZGVzdENmZy5oYW5kWSxcbiAgICAgICAgICAgIHNjYWxlOiBkcmF3ZXIuaXNIdW1hbiA/IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuIDogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1LFxuICAgICAgICAgICAgZGVsYXk6IGRyYXdlci5pc0h1bWFuID8gMjYwIDogODAsXG4gICAgICAgICAgICBkdXJhdGlvbjogMjYwLFxuICAgICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZUluT3V0JyxcbiAgICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgICAgICAgICAgZmx5aW5nQ2FyZC5kZXN0cm95KCk7XG4gICAgICAgICAgICAgIGRyYXdlci5oYW5kLnB1c2goZHJhd25DYXJkKTtcbiAgICAgICAgICAgICAgaWYgKCFkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgICAgICAgICAgIGRyYXdlci5oYW5kID0gc2h1ZmZsZUFycmF5KGRyYXdlci5oYW5kKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB0aGlzLnJlYnVpbGRIYW5kRm9yU2VhdChkcmF3ZXJTZWF0KTtcbiAgICAgICAgICAgICAgdGhpcy5maW5pc2hUdXJuKGRyYXdlclNlYXQpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckpva2VyU2VxdWVuY2UoXG4gICAgZHJhd2VyU2VhdDogU2VhdEluZGV4LFxuICAgIGpva2VyQ2FyZDogQ2FyZERhdGEsXG4gICAgZmx5aW5nQ2FyZDogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkcmF3ZXIgPSB0aGlzLnBsYXllcnNbZHJhd2VyU2VhdF07XG4gICAgY29uc3QgZGVzdENmZyA9IHRoaXMubGF5b3V0LnNlYXRzW2RyYXdlclNlYXRdO1xuXG4gICAgLy8gRHJhbWF0aWMgc2NyZWVuIGRpbW1pbmcgKyBzcG90bGlnaHQgKyBjb21pY2FsIHNob2NrIHNvdW5kIVxuICAgIGdhbWVBdWRpby5wbGF5Sm9rZXJTaG9jaygpO1xuICAgIHRoaXMudXBkYXRlU2VhdEV4cHJlc3Npb24oZHJhd2VyU2VhdCwgMik7IC8vIFNob2NrZWQgZXhwcmVzc2lvbiFcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyMjAsIDAuMDA4KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBbdGhpcy5qb2tlckRpbU92ZXJsYXksIHRoaXMuam9rZXJTcG90bGlnaHRdLFxuICAgICAgYWxwaGE6IDEsXG4gICAgICBkdXJhdGlvbjogMjAwLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLmpva2VyQmFubmVyXG4gICAgICAuc2V0VGV4dChkcmF3ZXIuaXNIdW1hbiA/ICdcdTMwNEVcdTMwODNcdTMwRkNcdUZGMDFcdTMwRDBcdTMwRDBcdTMwOTJcdTVGMTVcdTMwNDRcdTMwNjFcdTMwODNcdTMwNjNcdTMwNUZcdUZGMDFcdUZGMDEnIDogYCR7ZHJhd2VyLm5hbWV9XHUzMDRDIFx1MzBEMFx1MzBEMFx1MzA5Mlx1NUYxNVx1MzA0NFx1MzA1Rlx1RkYwMVx1RkYwMWApXG4gICAgICAuc2V0U2NhbGUoMC42KVxuICAgICAgLnNldEFscGhhKDEpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLmpva2VyQmFubmVyLFxuICAgICAgc2NhbGU6IDEuMCxcbiAgICAgIGR1cmF0aW9uOiAyMjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIC8vIEZseSBKb2tlciB0byBjZW50ZXIgc3BvdGxpZ2h0IHdpdGggY29taWNhbCB3b2JibGVcbiAgICBmbHlpbmdDYXJkLnNldEZyYW1lKENBUkRfRlJBTUVfSk9LRVIpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBmbHlpbmdDYXJkLFxuICAgICAgeDogdGhpcy5sYXlvdXQuY2VudGVyWCxcbiAgICAgIHk6IHRoaXMubGF5b3V0LmggKiAwLjUsXG4gICAgICBzY2FsZTogdGhpcy5sYXlvdXQuY2FyZFNjYWxlSHVtYW4gKiAxLjI1LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICBkdXJhdGlvbjogMjYwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogZmx5aW5nQ2FyZCxcbiAgICAgICAgICBhbmdsZTogeyBmcm9tOiAtOSwgdG86IDkgfSxcbiAgICAgICAgICBkdXJhdGlvbjogOTAsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICByZXBlYXQ6IDMsXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIC8vIEhvbGQgZHJhbWF0aWMgYmVhdCwgdGhlbiBmYWRlIHNwb3RsaWdodCAmIHNsaWRlIEpva2VyIGludG8gZHJhd2VyJ3MgaGFuZFxuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgxMTgwLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuXG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBbdGhpcy5qb2tlckRpbU92ZXJsYXksIHRoaXMuam9rZXJTcG90bGlnaHQsIHRoaXMuam9rZXJCYW5uZXJdLFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgZHVyYXRpb246IDI2MCxcbiAgICAgIH0pO1xuXG4gICAgICAvLyBJZiBDUFUgZHJldyBpdCwgZmxpcCBiYWNrIGZhY2UtZG93biBhcyBpdCBlbnRlcnMgdGhlaXIgaGFuZFxuICAgICAgaWYgKCFkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgICBmbHlpbmdDYXJkLnNldEZyYW1lKENBUkRfRlJBTUVfQkFDSyk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGZseWluZ0NhcmQsXG4gICAgICAgIHg6IGRlc3RDZmcuaGFuZFgsXG4gICAgICAgIHk6IGRlc3RDZmcuaGFuZFksXG4gICAgICAgIHNjYWxlOiBkcmF3ZXIuaXNIdW1hbiA/IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuIDogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1LFxuICAgICAgICBhbmdsZTogMCxcbiAgICAgICAgZHVyYXRpb246IDMwMCxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZUluT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgICAgZmx5aW5nQ2FyZC5kZXN0cm95KCk7XG4gICAgICAgICAgZHJhd2VyLmhhbmQucHVzaChqb2tlckNhcmQpO1xuICAgICAgICAgIGlmICghZHJhd2VyLmlzSHVtYW4pIHtcbiAgICAgICAgICAgIGRyYXdlci5oYW5kID0gc2h1ZmZsZUFycmF5KGRyYXdlci5oYW5kKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5yZWJ1aWxkSGFuZEZvclNlYXQoZHJhd2VyU2VhdCk7XG4gICAgICAgICAgdGhpcy5maW5pc2hUdXJuKGRyYXdlclNlYXQpO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrUGxheWVyRmluaXNoZWQoc2VhdDogU2VhdEluZGV4KTogYm9vbGVhbiB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICBpZiAoIXAgfHwgcC5maW5pc2hlZFJhbmsgIT09IG51bGwgfHwgcC5oYW5kLmxlbmd0aCA+IDApIHJldHVybiBmYWxzZTtcblxuICAgIHAuZmluaXNoZWRSYW5rID0gdGhpcy5uZXh0RmluaXNoUmFuaztcbiAgICB0aGlzLm5leHRGaW5pc2hSYW5rKys7XG4gICAgaWYgKHAuaXNIdW1hbikge1xuICAgICAgY29uc3QgcmFua0JvbnVzID0gcC5maW5pc2hlZFJhbmsgPT09IDEgPyA1MDAgOiBwLmZpbmlzaGVkUmFuayA9PT0gMiA/IDMwMCA6IDE1MDtcbiAgICAgIHRoaXMuc2NvcmUgKz0gcmFua0JvbnVzO1xuICAgIH1cblxuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdhZ2FyaScpO1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3NlYXRdO1xuICAgIHRoaXMuc3Bhd25TcGFya2xlcyhjZmcuYmFkZ2VYLCBjZmcuYmFkZ2VZLCAxNik7XG4gICAgdGhpcy5zaG93VG9hc3QoYCR7cC5uYW1lfSBcdTMwNDJcdTMwNENcdTMwOEFcdUZGMDFcdUZGMDgke3AuZmluaXNoZWRSYW5rfVx1NEY0RFx1RkYwOWAsICcjZmZlODhhJyk7XG4gICAgdGhpcy51cGRhdGVTZWF0RXhwcmVzc2lvbihzZWF0LCAzKTtcbiAgICB0aGlzLnJlZHJhd1NlYXRCYWRnZShzZWF0KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoVHVybihwcmV2U2VhdDogU2VhdEluZGV4KTogdm9pZCB7XG4gICAgdGhpcy5yZWZyZXNoQWxsQmFkZ2VzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgaWYgKHRoaXMuY2hlY2tHYW1lT3ZlcigpKSByZXR1cm47XG5cbiAgICBjb25zdCBuZXh0U2VhdCA9IGdldE5leHRBY3RpdmVTZWF0KHRoaXMucGxheWVycywgcHJldlNlYXQpO1xuICAgIGlmIChuZXh0U2VhdCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5jaGVja0dhbWVPdmVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDI2MCwgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgIHRoaXMuYmVnaW5UdXJuKG5leHRTZWF0KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tHYW1lT3ZlcigpOiBib29sZWFuIHtcbiAgICBjb25zdCBhY3RpdmUgPSBjb3VudEFjdGl2ZVBsYXllcnModGhpcy5wbGF5ZXJzKTtcbiAgICBpZiAoYWN0aXZlID4gMSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5waGFzZSA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy50YXJnZXRBcnJvdy5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIEFzc2lnbiA0dGggcGxhY2UgKFx1MzBEMFx1MzBEMCkgdG8gdGhlIGxhc3QgcmVtYWluaW5nIHBsYXllclxuICAgIGNvbnN0IGxvc2VyID0gdGhpcy5wbGF5ZXJzLmZpbmQoKHApID0+IHAuZmluaXNoZWRSYW5rID09PSBudWxsKTtcbiAgICBpZiAobG9zZXIpIHtcbiAgICAgIGxvc2VyLmZpbmlzaGVkUmFuayA9IDQ7XG4gICAgICB0aGlzLnVwZGF0ZVNlYXRFeHByZXNzaW9uKGxvc2VyLnNlYXQsIDIpO1xuICAgICAgdGhpcy5yZWRyYXdTZWF0QmFkZ2UobG9zZXIuc2VhdCk7XG4gICAgfVxuXG4gICAgY29uc3QgaHVtYW5SYW5rID0gdGhpcy5wbGF5ZXJzWzBdLmZpbmlzaGVkUmFuayA/PyA0O1xuICAgIGlmIChodW1hblJhbmsgPT09IDQpIHtcbiAgICAgIGdhbWVBdWRpby5wbGF5Sm9rZXJTaG9jaygpO1xuICAgIH0gZWxzZSB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnZmFuZmFyZScpO1xuICAgIH1cblxuICAgIHRoaXMuc2V0QmFubmVyKCdcdTMwQjJcdTMwRkNcdTMwRTBcdTMwNTdcdTMwODVcdTMwNDZcdTMwOEFcdTMwODdcdTMwNDZcdUZGMDEnKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG5cbiAgICB2b2lkIHJlY29yZE1hdGNoUmVzdWx0KGh1bWFuUmFuaykudGhlbigoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNTaHV0dGluZ0Rvd24gJiYgdGhpcy5waGFzZSA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgICB0aGlzLnNob3dSZXN1bHRPdmVybGF5KCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgc2h1ZmZsZUh1bWFuSGFuZCgpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICB0aGlzLnBoYXNlID09PSAnZGVhbGluZycgfHxcbiAgICAgIHRoaXMucGhhc2UgPT09ICdpbml0aWFsX3BhaXJzJyB8fFxuICAgICAgdGhpcy5waGFzZSA9PT0gJ2Fjb3JuX3NwaW4nIHx8XG4gICAgICB0aGlzLnBoYXNlID09PSAnYW5pbWF0aW5nJyB8fFxuICAgICAgdGhpcy5waGFzZSA9PT0gJ2dhbWVvdmVyJ1xuICAgICkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBodW1hbiA9IHRoaXMucGxheWVyc1swXTtcbiAgICBpZiAoIWh1bWFuIHx8IGh1bWFuLmhhbmQubGVuZ3RoIDw9IDEpIHJldHVybjtcblxuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdzaHVmZmxlJyk7XG4gICAgaHVtYW4uaGFuZCA9IHNodWZmbGVBcnJheShodW1hbi5oYW5kKTtcbiAgICB0aGlzLnJlYnVpbGRIYW5kRm9yU2VhdCgwKTtcblxuICAgIC8vIExpdHRsZSBwb3AgZmVlZGJhY2sgb24gaHVtYW4ncyBjYXJkc1xuICAgIHRoaXMuaGFuZFNwcml0ZXNbMF0uZm9yRWFjaCgoc3AsIGkpID0+IHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNwLFxuICAgICAgICB5OiBzcC55IC0gMTIsXG4gICAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgZGVsYXk6IGkgKiAyNSxcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93UmVzdWx0T3ZlcmxheSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yZXN1bHRDb250YWluZXIpIHtcbiAgICAgIHRoaXMucmVzdWx0Q29udGFpbmVyLmRlc3Ryb3kodHJ1ZSk7XG4gICAgICB0aGlzLnJlc3VsdENvbnRhaW5lciA9IG51bGw7XG4gICAgfVxuXG4gICAgY29uc3QgeyB3LCBoLCBjb21wYWN0IH0gPSB0aGlzLmxheW91dDtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNTAwKTtcbiAgICB0aGlzLnJlc3VsdENvbnRhaW5lciA9IGNvbnRhaW5lcjtcblxuICAgIGNvbnN0IGJhY2tkcm9wID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUodyAvIDIsIGggLyAyLCB3ICsgMjAsIGggKyAyMCwgMHgyYjFkMTUsIDAuNTgpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoKTtcbiAgICBjb250YWluZXIuYWRkKGJhY2tkcm9wKTtcblxuICAgIGNvbnN0IHBhbmVsVyA9IE1hdGgubWluKHcgLSAzMiwgY29tcGFjdCA/IDUyMCA6IDYwMCk7XG4gICAgY29uc3QgcGFuZWxIID0gTWF0aC5taW4oaCAtIDI0LCBjb21wYWN0ID8gMzUwIDogNDgwKTtcbiAgICBjb25zdCBwYW5lbCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgcGFuZWwuZmlsbFN0eWxlKDB4NGUzNjI5LCAwLjI4KTtcbiAgICBwYW5lbC5maWxsUm91bmRlZFJlY3QodyAvIDIgLSBwYW5lbFcgLyAyICsgNSwgaCAvIDIgLSBwYW5lbEggLyAyICsgNywgcGFuZWxXLCBwYW5lbEgsIDI2KTtcbiAgICBwYW5lbC5maWxsU3R5bGUoUEFMRVRURS5jcmVhbSwgMC45OCk7XG4gICAgcGFuZWwuZmlsbFJvdW5kZWRSZWN0KHcgLyAyIC0gcGFuZWxXIC8gMiwgaCAvIDIgLSBwYW5lbEggLyAyLCBwYW5lbFcsIHBhbmVsSCwgMjYpO1xuICAgIHBhbmVsLmxpbmVTdHlsZSg0LCBQQUxFVFRFLmJyb3duSW5rLCAxKTtcbiAgICBwYW5lbC5zdHJva2VSb3VuZGVkUmVjdCh3IC8gMiAtIHBhbmVsVyAvIDIsIGggLyAyIC0gcGFuZWxIIC8gMiwgcGFuZWxXLCBwYW5lbEgsIDI2KTtcbiAgICBjb250YWluZXIuYWRkKHBhbmVsKTtcblxuICAgIGNvbnN0IHRvcFkgPSBoIC8gMiAtIHBhbmVsSCAvIDI7XG4gICAgY29uc3QgaHVtYW5SYW5rID0gdGhpcy5wbGF5ZXJzWzBdLmZpbmlzaGVkUmFuayA/PyA0O1xuICAgIGNvbnN0IGhlYWRsaW5lID1cbiAgICAgIGh1bWFuUmFuayA9PT0gMVxuICAgICAgICA/ICdcdUQ4M0NcdURGODkgXHUzMDRBXHUzMDgxXHUzMDY3XHUzMDY4XHUzMDQ2XHVGRjAxIDFcdTRGNERcdTMwNDJcdTMwNENcdTMwOEFcdUZGMDEnXG4gICAgICAgIDogaHVtYW5SYW5rID09PSA0XG4gICAgICAgICAgPyAnXHVEODNEXHVERTMxIFx1MzBEMFx1MzBEMFx1MzA0Q1x1NkI4Qlx1MzA2M1x1MzA2MVx1MzA4M1x1MzA2M1x1MzA1Rlx1MjAyNlx1RkYwMSdcbiAgICAgICAgICA6IGBcdTI3MjggJHtodW1hblJhbmt9XHU0RjREXHUzMDY3XHUzMDQyXHUzMDRDXHUzMDhBXHVGRjAxYDtcblxuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHcgLyAyLCB0b3BZICsgKGNvbXBhY3QgPyAyOCA6IDM4KSwgJ1x1N0Q1MFx1Njc5Q1x1NzY3QVx1ODg2OFx1RkYwMScsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzIycHgnIDogJzMwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnN0IHN1YiA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC8gMiwgdG9wWSArIChjb21wYWN0ID8gNTYgOiA3NCksIGhlYWRsaW5lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxNnB4JyA6ICcyMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBodW1hblJhbmsgPT09IDQgPyBQQUxFVFRFLmxhdmVuZGVySGV4IDogUEFMRVRURS5jb3JhbEhleCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZChbdGl0bGUsIHN1Yl0pO1xuXG4gICAgLy8gU29ydGVkIHJhbmtpbmdzIDEuLjRcbiAgICBjb25zdCBzb3J0ZWQgPSBbLi4udGhpcy5wbGF5ZXJzXS5zb3J0KChhLCBiKSA9PiAoYS5maW5pc2hlZFJhbmsgPz8gNCkgLSAoYi5maW5pc2hlZFJhbmsgPz8gNCkpO1xuICAgIGNvbnN0IHJvd1N0YXJ0WSA9IHRvcFkgKyAoY29tcGFjdCA/IDk0IDogMTI2KTtcbiAgICBjb25zdCByb3dTdGVwID0gY29tcGFjdCA/IDQyIDogNTg7XG5cbiAgICBzb3J0ZWQuZm9yRWFjaCgocCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCByeSA9IHJvd1N0YXJ0WSArIGlkeCAqIHJvd1N0ZXA7XG4gICAgICBjb25zdCBtZXRhID0gQU5JTUFMU1twLmFuaW1hbElkXTtcbiAgICAgIGNvbnN0IHJhbmsgPSBwLmZpbmlzaGVkUmFuayA/PyA0O1xuICAgICAgY29uc3QgaXNMb3NlciA9IHJhbmsgPT09IDQ7XG5cbiAgICAgIGNvbnN0IHJvd0JnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIHJvd0JnLmZpbGxTdHlsZShwLmlzSHVtYW4gPyAweGZmZjFkNiA6IFBBTEVUVEUucGFyY2htZW50LCAxKTtcbiAgICAgIHJvd0JnLmZpbGxSb3VuZGVkUmVjdCh3IC8gMiAtIHBhbmVsVyAqIDAuNDQsIHJ5IC0gcm93U3RlcCAqIDAuNCwgcGFuZWxXICogMC44OCwgcm93U3RlcCAqIDAuODIsIDE0KTtcbiAgICAgIHJvd0JnLmxpbmVTdHlsZShwLmlzSHVtYW4gPyAyLjUgOiAxLjUsIHAuaXNIdW1hbiA/IFBBTEVUVEUuY29yYWwgOiBQQUxFVFRFLnNvZnRCcm93biwgMC43KTtcbiAgICAgIHJvd0JnLnN0cm9rZVJvdW5kZWRSZWN0KHcgLyAyIC0gcGFuZWxXICogMC40NCwgcnkgLSByb3dTdGVwICogMC40LCBwYW5lbFcgKiAwLjg4LCByb3dTdGVwICogMC44MiwgMTQpO1xuICAgICAgY29udGFpbmVyLmFkZChyb3dCZyk7XG5cbiAgICAgIGNvbnN0IHJhbmtMYWJlbCA9IGlzTG9zZXIgPyAnXHUzMEQwXHUzMEQwJyA6IGAke3Jhbmt9XHU0RjREYDtcbiAgICAgIGNvbnN0IHJhbmtUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQodyAvIDIgLSBwYW5lbFcgKiAwLjM2LCByeSwgcmFua0xhYmVsLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTZweCcgOiAnMjBweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IGlzTG9zZXIgPyBQQUxFVFRFLmxhdmVuZGVySGV4IDogcmFuayA9PT0gMSA/ICcjZDQ4YjFjJyA6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgcG9ydHJhaXRIID0gY29tcGFjdCA/IDMyIDogNDQ7XG4gICAgICBjb25zdCBwb3J0cmFpdCA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUodyAvIDIgLSBwYW5lbFcgKiAwLjIyLCByeSArIHBvcnRyYWl0SCAqIDAuNDUsIG1ldGEuc3ByaXRlS2V5LCBpc0xvc2VyID8gMiA6IDMpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAuc2V0U2NhbGUocG9ydHJhaXRIIC8gbWV0YS5vcGFxdWVIZWlnaHRQeCk7XG5cbiAgICAgIGNvbnN0IG5hbWVUeHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCh3IC8gMiAtIHBhbmVsVyAqIDAuMTIsIHJ5LCBwLmlzSHVtYW4gPyBgJHtwLm5hbWV9XHVGRjA4XHUzMDQyXHUzMDZBXHUzMDVGXHVGRjA5YCA6IHAubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzE1cHgnIDogJzE4cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICAgIGNvbnN0IG5vdGVUeHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCh3IC8gMiArIHBhbmVsVyAqIDAuMzgsIHJ5LCBpc0xvc2VyID8gJ1x1MzBCOFx1MzBFN1x1MzBGQ1x1MzBBQlx1MzBGQ1x1NjI0MFx1NjMwMScgOiBgXHUzMERBXHUzMEEyICR7cC5wYWlyc0Rpc2NhcmRlZH1cdTdENDRgLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTJweCcgOiAnMTRweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IFBBTEVUVEUuc29mdEJyb3duSGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDEsIDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW3JhbmtUZXh0LCBwb3J0cmFpdCwgbmFtZVR4dCwgbm90ZVR4dF0pO1xuICAgIH0pO1xuXG4gICAgLy8gTGlmZXRpbWUgc3RhdHMgc3VtbWFyeVxuICAgIGNvbnN0IHN0YXRzID0gZ2V0Q2FjaGVkU3RhdHMoKTtcbiAgICBjb25zdCBzdGF0c0xpbmUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIHcgLyAyLFxuICAgICAgICB0b3BZICsgcGFuZWxIIC0gKGNvbXBhY3QgPyA2OCA6IDk2KSxcbiAgICAgICAgYFx1OTAxQVx1N0I5N1x1RkYxQSR7c3RhdHMuZ2FtZXNQbGF5ZWR9XHU2MjI2ICR7c3RhdHMud2luc31cdTUyREQgXHUzMEZCIFx1MzBEMFx1MzBEMCAke3N0YXRzLmpva2VyTG9zc2VzfVx1NTZERWAsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxMnB4JyA6ICcxNHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogUEFMRVRURS5zb2Z0QnJvd25IZXgsXG4gICAgICAgIH0sXG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZChzdGF0c0xpbmUpO1xuXG4gICAgLy8gQWN0aW9uIGJ1dHRvbnM6IFx1MzAwQ1x1MzA4Mlx1MzA0Nlx1MzA0NFx1MzA2MVx1MzA2OVx1OTA0QVx1MzA3Nlx1MzAwRCAmIFx1MzAwQ1x1MzBBRFx1MzBFM1x1MzBFOVx1MzA5Mlx1MzA0Qlx1MzA0OFx1MzA4Qlx1MzAwRFxuICAgIGNvbnN0IGJ0blkgPSB0b3BZICsgcGFuZWxIIC0gKGNvbXBhY3QgPyAzMiA6IDQ0KTtcbiAgICBjb25zdCBidG5XID0gY29tcGFjdCA/IDE4MCA6IDIxMDtcbiAgICBjb25zdCBidG5IID0gY29tcGFjdCA/IDQyIDogNDg7XG5cbiAgICBjb25zdCByZXBsYXlCdG4gPSB0aGlzLm1ha2VNb2RhbEJ1dHRvbihcbiAgICAgIHcgLyAyIC0gYnRuVyAqIDAuNTYsXG4gICAgICBidG5ZLFxuICAgICAgYnRuVyxcbiAgICAgIGJ0bkgsXG4gICAgICAnXHUzMDgyXHUzMDQ2XHUzMDQ0XHUzMDYxXHUzMDY5XHU5MDRBXHUzMDc2JyxcbiAgICAgIFBBTEVUVEUuY29yYWwsXG4gICAgICAnI2ZmZmZmZicsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNjZW5lLnJlc3RhcnQoeyBzZWxlY3RlZEFuaW1hbDogdGhpcy5zZWxlY3RlZEFuaW1hbCB9KTtcbiAgICAgIH0sXG4gICAgKTtcbiAgICBjb25zdCB0aXRsZUJ0biA9IHRoaXMubWFrZU1vZGFsQnV0dG9uKFxuICAgICAgdyAvIDIgKyBidG5XICogMC41NixcbiAgICAgIGJ0blksXG4gICAgICBidG5XLFxuICAgICAgYnRuSCxcbiAgICAgICdcdTMwQURcdTMwRTNcdTMwRTlcdTMwOTJcdTMwNEJcdTMwNDhcdTMwOEInLFxuICAgICAgUEFMRVRURS5wYXJjaG1lbnQsXG4gICAgICBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5zY2VuZS5zdGFydCgnVGl0bGVTY2VuZScsIHsgc2VsZWN0ZWRBbmltYWw6IHRoaXMuc2VsZWN0ZWRBbmltYWwgfSk7XG4gICAgICB9LFxuICAgICk7XG5cbiAgICBjb250YWluZXIuYWRkKFtyZXBsYXlCdG4sIHRpdGxlQnRuXSk7XG4gIH1cblxuICBwcml2YXRlIG1ha2VNb2RhbEJ1dHRvbihcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHc6IG51bWJlcixcbiAgICBoOiBudW1iZXIsXG4gICAgbGFiZWw6IHN0cmluZyxcbiAgICBmaWxsQ29sb3I6IG51bWJlcixcbiAgICB0ZXh0Q29sb3I6IHN0cmluZyxcbiAgICBvbkNsaWNrOiAoKSA9PiB2b2lkLFxuICApOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHtcbiAgICBjb25zdCBjID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkpO1xuICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGcuZmlsbFN0eWxlKDB4NGUzNjI5LCAwLjIyKTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCgtdyAvIDIsIC1oIC8gMiArIDQsIHcsIGgsIDIwKTtcbiAgICBnLmZpbGxTdHlsZShmaWxsQ29sb3IsIDEpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KC13IC8gMiwgLWggLyAyLCB3LCBoLCAyMCk7XG4gICAgZy5saW5lU3R5bGUoMywgUEFMRVRURS5icm93bkluaywgMSk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCgtdyAvIDIsIC1oIC8gMiwgdywgaCwgMjApO1xuXG4gICAgY29uc3QgdCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6IHRoaXMubGF5b3V0LmNvbXBhY3QgPyAnMTVweCcgOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogdGV4dENvbG9yLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHogPSB0aGlzLmFkZC56b25lKDAsIDAsIHcsIGgpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB6Lm9uKCdwb2ludGVyZG93bicsIG9uQ2xpY2spO1xuICAgIHoub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4gdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogYywgc2NhbGU6IDEuMDQsIGR1cmF0aW9uOiA4MCB9KSk7XG4gICAgei5vbigncG9pbnRlcm91dCcsICgpID0+IHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGMsIHNjYWxlOiAxLjAsIGR1cmF0aW9uOiA4MCB9KSk7XG5cbiAgICBjLmFkZChbZywgdCwgel0pO1xuICAgIHJldHVybiBjO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2luZG93R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgY29uc3QgaHVtYW4gPSB0aGlzLnBsYXllcnNbMF07XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46IHRoaXMucGhhc2UgPT09ICdnYW1lb3ZlcicgPyAnZ2FtZW92ZXInIDogJ3BsYXlpbmcnLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogaHVtYW4/LmZpbmlzaGVkUmFuayA9PT0gNCA/IDAgOiAxLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIGFuaW1hbElkOiB0aGlzLnNlbGVjdGVkQW5pbWFsLFxuICAgICAgICBuYW1lOiBodW1hbj8ubmFtZSA/PyBBTklNQUxTW3RoaXMuc2VsZWN0ZWRBbmltYWxdLm5hbWUsXG4gICAgICAgIGhhbmRDb3VudDogaHVtYW4/LmhhbmQubGVuZ3RoID8/IDAsXG4gICAgICAgIGhhc0pva2VyOiBCb29sZWFuKGh1bWFuPy5oYW5kLnNvbWUoKGMpID0+IGMuaXNKb2tlcikpLFxuICAgICAgICBmaW5pc2hlZFJhbms6IGh1bWFuPy5maW5pc2hlZFJhbmsgPz8gbnVsbCxcbiAgICAgIH0sXG4gICAgICBjdXJyZW50VHVybjogdGhpcy5jdXJyZW50VHVybixcbiAgICAgIHR1cm5Db3VudDogdGhpcy50dXJuQ291bnQsXG4gICAgICBhY3RpdmVQbGF5ZXJzOiBjb3VudEFjdGl2ZVBsYXllcnModGhpcy5wbGF5ZXJzKSxcbiAgICAgIHBoYXNlOiB0aGlzLnBoYXNlLFxuICAgICAgbXV0ZWQ6IGdhbWVBdWRpby5pc011dGVkKCksXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgUEFMRVRURSB9IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB0eXBlIHsgU2VhdEluZGV4IH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IEFDT1JOX1RFWF9LRVkgPSAnYWNvcm5fM2RfY2FudmFzJztcbmNvbnN0IFRFWF9TSVpFID0gMjU2O1xuXG50eXBlIE1hdGVyaWFsS2luZCA9ICdzdGVtJyB8ICdjYXAnIHwgJ3JpbScgfCAnbnV0JyB8ICd0aXAnO1xuXG5pbnRlcmZhY2UgVmVjMyB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB6OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBQcm9maWxlUmluZyB7XG4gIHM6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xuICBtYXQ6IE1hdGVyaWFsS2luZDtcbiAgY3VydmVYPzogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgTWVzaEZhY2Uge1xuICBpMDogbnVtYmVyO1xuICBpMTogbnVtYmVyO1xuICBpMjogbnVtYmVyO1xuICBpMzogbnVtYmVyO1xuICBtYXQ6IE1hdGVyaWFsS2luZDtcbiAgcmluZzogbnVtYmVyO1xuICBzZWc6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFByb2plY3RlZEZhY2Uge1xuICBwMHg6IG51bWJlcjtcbiAgcDB5OiBudW1iZXI7XG4gIHAxeDogbnVtYmVyO1xuICBwMXk6IG51bWJlcjtcbiAgcDJ4OiBudW1iZXI7XG4gIHAyeTogbnVtYmVyO1xuICBwM3g6IG51bWJlcjtcbiAgcDN5OiBudW1iZXI7XG4gIGRlcHRoOiBudW1iZXI7XG4gIGZpbGw6IHN0cmluZztcbn1cblxuLyoqXG4gKiBUYXJnZXQgeWF3IGFuZ2xlIG9uIHRoZSB0YWJsZSBwbGFuZSAoWCA9IHJpZ2h0LCBZID0gZG93bikgZm9yIGVhY2ggc2VhdDpcbiAqICBTZWF0IDAgKEJvdHRvbSAvIEh1bWFuKTogK1BJLzIgKGRvd24pXG4gKiAgU2VhdCAxIChMZWZ0IC8gQ1BVIDEpOiAgIFBJICAgIChsZWZ0KVxuICogIFNlYXQgMiAoVG9wIC8gQ1BVIDIpOiAgICAtUEkvMiAodXApXG4gKiAgU2VhdCAzIChSaWdodCAvIENQVSAzKTogIDAgICAgIChyaWdodClcbiAqL1xuY29uc3QgU0VBVF9UQVJHRVRfQU5HTEU6IFJlY29yZDxTZWF0SW5kZXgsIG51bWJlcj4gPSB7XG4gIDA6IE1hdGguUEkgKiAwLjUsXG4gIDE6IE1hdGguUEksXG4gIDI6IC1NYXRoLlBJICogMC41LFxuICAzOiAwLFxufTtcblxuLy8gTGF0aGUgcHJvZmlsZSBmcm9tIGN1cnZlZCBzdGVtICgtcykgdGhyb3VnaCB0ZXh0dXJlZCBjYXAgJiBnbG9zc3kgbnV0IHRvIHNoYXJwIHBvaW50ZWQgdGlwICgrcylcbmNvbnN0IEFDT1JOX1BST0ZJTEU6IFByb2ZpbGVSaW5nW10gPSBbXG4gIHsgczogLTEuMzYsIHI6IDAuMDYsIG1hdDogJ3N0ZW0nLCBjdXJ2ZVg6IDAuMTYgfSxcbiAgeyBzOiAtMS4yNCwgcjogMC4wODUsIG1hdDogJ3N0ZW0nLCBjdXJ2ZVg6IDAuMDkgfSxcbiAgeyBzOiAtMS4wOCwgcjogMC4xMSwgbWF0OiAnc3RlbScsIGN1cnZlWDogMC4wMyB9LFxuICB7IHM6IC0wLjk0LCByOiAwLjE1LCBtYXQ6ICdzdGVtJywgY3VydmVYOiAwIH0sXG4gIHsgczogLTAuOTAsIHI6IDAuMzQsIG1hdDogJ2NhcCcgfSxcbiAgeyBzOiAtMC44MCwgcjogMC41NCwgbWF0OiAnY2FwJyB9LFxuICB7IHM6IC0wLjY2LCByOiAwLjY4LCBtYXQ6ICdjYXAnIH0sXG4gIHsgczogLTAuNDgsIHI6IDAuNzYsIG1hdDogJ2NhcCcgfSxcbiAgeyBzOiAtMC4zMCwgcjogMC43OSwgbWF0OiAncmltJyB9LFxuICB7IHM6IC0wLjIyLCByOiAwLjczLCBtYXQ6ICdyaW0nIH0sXG4gIHsgczogLTAuMjIsIHI6IDAuNjQsIG1hdDogJ251dCcgfSxcbiAgeyBzOiAtMC4xNCwgcjogMC42NywgbWF0OiAnbnV0JyB9LFxuICB7IHM6IDAuMDYsIHI6IDAuNjgsIG1hdDogJ251dCcgfSxcbiAgeyBzOiAwLjI4LCByOiAwLjY1LCBtYXQ6ICdudXQnIH0sXG4gIHsgczogMC41MCwgcjogMC41NiwgbWF0OiAnbnV0JyB9LFxuICB7IHM6IDAuNzAsIHI6IDAuNDMsIG1hdDogJ251dCcgfSxcbiAgeyBzOiAwLjg2LCByOiAwLjI3LCBtYXQ6ICdudXQnIH0sXG4gIHsgczogMC45OCwgcjogMC4xNSwgbWF0OiAndGlwJyB9LFxuICB7IHM6IDEuMTAsIHI6IDAuMDY1LCBtYXQ6ICd0aXAnIH0sXG4gIHsgczogMS4yNCwgcjogMC4wMDgsIG1hdDogJ3RpcCcgfSxcbl07XG5cbmNvbnN0IFJBRElBTF9TRUdNRU5UUyA9IDIwO1xuXG4vLyBDYW1lcmEgcGl0Y2ggKHJhZGlhbnMgb2ZmIHZlcnRpY2FsKTogfjM0IGRlZyBnaXZlcyBjcmlzcCAzRCBkZXB0aCBBTkQgY2xlYXIgNC13YXkgdGFibGUgcG9pbnRpbmdcbmNvbnN0IENBTV9QSVRDSCA9ICgzNCAqIE1hdGguUEkpIC8gMTgwO1xuY29uc3QgQ09TX1BJVENIID0gTWF0aC5jb3MoQ0FNX1BJVENIKTtcbmNvbnN0IFNJTl9QSVRDSCA9IE1hdGguc2luKENBTV9QSVRDSCk7XG5jb25zdCBDQU1fRElTVCA9IDYuODtcbmNvbnN0IEZPQ0FMID0gMjc1O1xuXG4vLyBXYXJtIHVwcGVyLWxlZnQgc3Rvcnlib29rIHN1bmxpZ2h0IGRpcmVjdGlvbiAobm9ybWFsaXplZClcbmNvbnN0IExJR0hUX1JBVyA9IHsgeDogLTAuNDgsIHk6IC0wLjUyLCB6OiAwLjcxIH07XG5jb25zdCBMSUdIVF9MRU4gPSBNYXRoLmh5cG90KExJR0hUX1JBVy54LCBMSUdIVF9SQVcueSwgTElHSFRfUkFXLnopO1xuY29uc3QgTElHSFQgPSB7XG4gIHg6IExJR0hUX1JBVy54IC8gTElHSFRfTEVOLFxuICB5OiBMSUdIVF9SQVcueSAvIExJR0hUX0xFTixcbiAgejogTElHSFRfUkFXLnogLyBMSUdIVF9MRU4sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjb3JuU3BpbkNhbGxiYWNrcyB7XG4gIG9uTGFuZGVkOiAod2lubmVyU2VhdDogU2VhdEluZGV4KSA9PiB2b2lkO1xuICBvbkNvbXBsZXRlOiAod2lubmVyU2VhdDogU2VhdEluZGV4KSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgQWNvcm5TcGlubmVyIHtcbiAgcHJpdmF0ZSByZWFkb25seSBzY2VuZTogUGhhc2VyLlNjZW5lO1xuICBwcml2YXRlIHJlYWRvbmx5IGJhc2VWZXJ0aWNlczogVmVjM1tdID0gW107XG4gIHByaXZhdGUgcmVhZG9ubHkgZmFjZXM6IE1lc2hGYWNlW10gPSBbXTtcblxuICBwcml2YXRlIGNhbnZhc1RleCE6IFBoYXNlci5UZXh0dXJlcy5DYW52YXNUZXh0dXJlO1xuICBwcml2YXRlIGN0eCE6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcblxuICBwcml2YXRlIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBjb2FzdGVyR2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcG9pbnRlckdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgYWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgd2lubmVyU2VhdDogU2VhdEluZGV4ID0gMDtcbiAgcHJpdmF0ZSBzdGFydFlhdyA9IDA7XG4gIHByaXZhdGUgdGFyZ2V0WWF3ID0gMDtcbiAgcHJpdmF0ZSBsYW5kZWRGaXJlZCA9IGZhbHNlO1xuICBwcml2YXRlIGNvbXBsZXRlRmlyZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IEFjb3JuU3BpbkNhbGxiYWNrcyB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgYmFzZVNjYWxlID0gMTtcbiAgcHJpdmF0ZSBjZW50ZXJYID0gMDtcbiAgcHJpdmF0ZSBjZW50ZXJZID0gMDtcblxuICAvLyBUaW1pbmcgY29uc3RhbnRzIChzZWNvbmRzKTogc25hcHB5IH4yLjU1cyB0b3RhbFxuICBwcml2YXRlIHJlYWRvbmx5IFRfUE9QID0gMC4xODtcbiAgcHJpdmF0ZSByZWFkb25seSBUX0xBTkQgPSAxLjYyO1xuICBwcml2YXRlIHJlYWRvbmx5IFRfSE9MRF9FTkQgPSAyLjM4O1xuICBwcml2YXRlIHJlYWRvbmx5IFRfRkFERV9FTkQgPSAyLjYyO1xuXG4gIGNvbnN0cnVjdG9yKHNjZW5lOiBQaGFzZXIuU2NlbmUpIHtcbiAgICB0aGlzLnNjZW5lID0gc2NlbmU7XG4gICAgdGhpcy5idWlsZEFjb3JuTWVzaCgpO1xuICAgIHRoaXMuZW5zdXJlQ2FudmFzVGV4dHVyZSgpO1xuXG4gICAgdGhpcy5jb250YWluZXIgPSBzY2VuZS5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDIyMCkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5jb2FzdGVyR2Z4ID0gc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5wb2ludGVyR2Z4ID0gc2NlbmUuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5zcHJpdGUgPSBzY2VuZS5hZGQuaW1hZ2UoMCwgMCwgQUNPUk5fVEVYX0tFWSkuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLmNvbnRhaW5lci5hZGQoW3RoaXMuY29hc3RlckdmeCwgdGhpcy5wb2ludGVyR2Z4LCB0aGlzLnNwcml0ZV0pO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEFjb3JuTWVzaCgpOiB2b2lkIHtcbiAgICBjb25zdCByaW5nQ291bnQgPSBBQ09STl9QUk9GSUxFLmxlbmd0aDtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IHJpbmdDb3VudDsgcisrKSB7XG4gICAgICBjb25zdCBwcm9mID0gQUNPUk5fUFJPRklMRVtyXTtcbiAgICAgIGNvbnN0IGN4ID0gcHJvZi5jdXJ2ZVggPz8gMDtcbiAgICAgIGZvciAobGV0IHMgPSAwOyBzIDwgUkFESUFMX1NFR01FTlRTOyBzKyspIHtcbiAgICAgICAgY29uc3QgYSA9IChzIC8gUkFESUFMX1NFR01FTlRTKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICB0aGlzLmJhc2VWZXJ0aWNlcy5wdXNoKHtcbiAgICAgICAgICB4OiBNYXRoLmNvcyhhKSAqIHByb2YuciArIGN4LFxuICAgICAgICAgIHk6IE1hdGguc2luKGEpICogcHJvZi5yLFxuICAgICAgICAgIHo6IHByb2YucyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCByaW5nQ291bnQgLSAxOyByKyspIHtcbiAgICAgIGNvbnN0IG1hdCA9IEFDT1JOX1BST0ZJTEVbciArIDFdLm1hdDtcbiAgICAgIGNvbnN0IGJhc2UwID0gciAqIFJBRElBTF9TRUdNRU5UUztcbiAgICAgIGNvbnN0IGJhc2UxID0gKHIgKyAxKSAqIFJBRElBTF9TRUdNRU5UUztcbiAgICAgIGZvciAobGV0IHMgPSAwOyBzIDwgUkFESUFMX1NFR01FTlRTOyBzKyspIHtcbiAgICAgICAgY29uc3QgbmV4dFMgPSAocyArIDEpICUgUkFESUFMX1NFR01FTlRTO1xuICAgICAgICB0aGlzLmZhY2VzLnB1c2goe1xuICAgICAgICAgIGkwOiBiYXNlMCArIHMsXG4gICAgICAgICAgaTE6IGJhc2UwICsgbmV4dFMsXG4gICAgICAgICAgaTI6IGJhc2UxICsgbmV4dFMsXG4gICAgICAgICAgaTM6IGJhc2UxICsgcyxcbiAgICAgICAgICBtYXQsXG4gICAgICAgICAgcmluZzogcixcbiAgICAgICAgICBzZWc6IHMsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZW5zdXJlQ2FudmFzVGV4dHVyZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY2VuZS50ZXh0dXJlcy5leGlzdHMoQUNPUk5fVEVYX0tFWSkpIHtcbiAgICAgIHRoaXMuY2FudmFzVGV4ID0gdGhpcy5zY2VuZS50ZXh0dXJlcy5nZXQoQUNPUk5fVEVYX0tFWSkgYXMgUGhhc2VyLlRleHR1cmVzLkNhbnZhc1RleHR1cmU7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGNyZWF0ZWQgPSB0aGlzLnNjZW5lLnRleHR1cmVzLmNyZWF0ZUNhbnZhcyhBQ09STl9URVhfS0VZLCBURVhfU0laRSwgVEVYX1NJWkUpO1xuICAgICAgaWYgKCFjcmVhdGVkKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignRmFpbGVkIHRvIGNyZWF0ZSBhY29ybiAzRCBjYW52YXMgdGV4dHVyZScpO1xuICAgICAgfVxuICAgICAgdGhpcy5jYW52YXNUZXggPSBjcmVhdGVkO1xuICAgIH1cbiAgICB0aGlzLmN0eCA9IHRoaXMuY2FudmFzVGV4LmdldENvbnRleHQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRMYXlvdXQoY2VudGVyWDogbnVtYmVyLCBjZW50ZXJZOiBudW1iZXIsIG1pbkRpbTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5jZW50ZXJYID0gY2VudGVyWDtcbiAgICB0aGlzLmNlbnRlclkgPSBjZW50ZXJZO1xuICAgIHRoaXMuYmFzZVNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAobWluRGltIC8gNjQwLCAwLjYyLCAxLjE1KTtcbiAgICB0aGlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihjZW50ZXJYLCBjZW50ZXJZKTtcbiAgICB0aGlzLnJlZHJhd0NvYXN0ZXIoKTtcbiAgICBpZiAodGhpcy5hY3RpdmUpIHtcbiAgICAgIHRoaXMucmVkcmF3UG9pbnRlckdsb3codGhpcy5lbGFwc2VkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0NvYXN0ZXIoKTogdm9pZCB7XG4gICAgY29uc3QgciA9IDkyICogdGhpcy5iYXNlU2NhbGU7XG4gICAgdGhpcy5jb2FzdGVyR2Z4LmNsZWFyKCk7XG4gICAgLy8gV2FybSBwYXJjaG1lbnQgdGFibGV0b3AgbWF0IHNvIHRoZSAzRCBhY29ybiBhbmQgaXRzIHNoYWRvdyBwb3AgY2xlYW5seSBvdmVyIHRoZSBkaXNjYXJkIHBpbGVcbiAgICB0aGlzLmNvYXN0ZXJHZnguZmlsbFN0eWxlKDB4NGUzNjI5LCAwLjIpO1xuICAgIHRoaXMuY29hc3RlckdmeC5maWxsQ2lyY2xlKDAsIDUgKiB0aGlzLmJhc2VTY2FsZSwgciArIDQgKiB0aGlzLmJhc2VTY2FsZSk7XG4gICAgdGhpcy5jb2FzdGVyR2Z4LmZpbGxTdHlsZShQQUxFVFRFLmNyZWFtLCAwLjk3KTtcbiAgICB0aGlzLmNvYXN0ZXJHZnguZmlsbENpcmNsZSgwLCAwLCByKTtcbiAgICB0aGlzLmNvYXN0ZXJHZngubGluZVN0eWxlKDMgKiB0aGlzLmJhc2VTY2FsZSwgUEFMRVRURS5zb2Z0QnJvd24sIDAuNTUpO1xuICAgIHRoaXMuY29hc3RlckdmeC5zdHJva2VDaXJjbGUoMCwgMCwgciAtIDYgKiB0aGlzLmJhc2VTY2FsZSk7XG4gICAgdGhpcy5jb2FzdGVyR2Z4LmxpbmVTdHlsZSgyLjUgKiB0aGlzLmJhc2VTY2FsZSwgUEFMRVRURS5icm93bkluaywgMC44NSk7XG4gICAgdGhpcy5jb2FzdGVyR2Z4LnN0cm9rZUNpcmNsZSgwLCAwLCByKTtcblxuICAgIC8vIFN1YnRsZSA0LXdheSBjb21wYXNzIHRpY2tzIHBvaW50aW5nIHRvd2FyZCB0aGUgNCBzZWF0c1xuICAgIHRoaXMuY29hc3RlckdmeC5maWxsU3R5bGUoUEFMRVRURS5zb2Z0QnJvd24sIDAuNDUpO1xuICAgIGNvbnN0IHRpY2tSID0gciAtIDEzICogdGhpcy5iYXNlU2NhbGU7XG4gICAgY29uc3QgYW5nbGVzID0gWzAsIE1hdGguUEkgKiAwLjUsIE1hdGguUEksIC1NYXRoLlBJICogMC41XTtcbiAgICBmb3IgKGNvbnN0IGEgb2YgYW5nbGVzKSB7XG4gICAgICB0aGlzLmNvYXN0ZXJHZnguZmlsbENpcmNsZShNYXRoLmNvcyhhKSAqIHRpY2tSLCBNYXRoLnNpbihhKSAqIHRpY2tSLCAzLjIgKiB0aGlzLmJhc2VTY2FsZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdQb2ludGVyR2xvdyh0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnBvaW50ZXJHZnguY2xlYXIoKTtcbiAgICBpZiAodCA8IHRoaXMuVF9MQU5EKSByZXR1cm47XG5cbiAgICBjb25zdCBhZnRlciA9IHQgLSB0aGlzLlRfTEFORDtcbiAgICBjb25zdCBwdWxzZSA9IDAuNzIgKyAwLjI4ICogTWF0aC5zaW4oYWZ0ZXIgKiAxMik7XG4gICAgY29uc3QgYSA9IFNFQVRfVEFSR0VUX0FOR0xFW3RoaXMud2lubmVyU2VhdF07XG4gICAgY29uc3QgY29zQSA9IE1hdGguY29zKGEpO1xuICAgIGNvbnN0IHNpbkEgPSBNYXRoLnNpbihhKTtcbiAgICBjb25zdCBwZXJwWCA9IC1zaW5BO1xuICAgIGNvbnN0IHBlcnBZID0gY29zQTtcblxuICAgIGNvbnN0IGRpc3QgPSAoNjQgKyBNYXRoLnNpbihhZnRlciAqIDkpICogNSkgKiB0aGlzLmJhc2VTY2FsZTtcbiAgICBjb25zdCB0aXBYID0gY29zQSAqIChkaXN0ICsgMjIgKiB0aGlzLmJhc2VTY2FsZSk7XG4gICAgY29uc3QgdGlwWSA9IHNpbkEgKiAoZGlzdCArIDIyICogdGhpcy5iYXNlU2NhbGUpO1xuICAgIGNvbnN0IGJhc2VYID0gY29zQSAqIGRpc3Q7XG4gICAgY29uc3QgYmFzZVkgPSBzaW5BICogZGlzdDtcbiAgICBjb25zdCBoYWxmVyA9IDE0ICogdGhpcy5iYXNlU2NhbGU7XG5cbiAgICAvLyBXYXJtIGdvbGRlbiBjaGV2cm9uIHBvaW50aW5nIGNsZWFubHkgZnJvbSB0aGUgYWNvcm4gdGlwIHRvd2FyZCB0aGUgd2lubmluZyBwbGF5ZXJcbiAgICB0aGlzLnBvaW50ZXJHZnguZmlsbFN0eWxlKFBBTEVUVEUuaG9uZXksIDAuMzUgKiBwdWxzZSk7XG4gICAgdGhpcy5wb2ludGVyR2Z4LmZpbGxDaXJjbGUoY29zQSAqIChkaXN0ICsgOCAqIHRoaXMuYmFzZVNjYWxlKSwgc2luQSAqIChkaXN0ICsgOCAqIHRoaXMuYmFzZVNjYWxlKSwgMjAgKiB0aGlzLmJhc2VTY2FsZSk7XG5cbiAgICB0aGlzLnBvaW50ZXJHZnguZmlsbFN0eWxlKFBBTEVUVEUuY29yYWwsIDAuOTUgKiBwdWxzZSk7XG4gICAgdGhpcy5wb2ludGVyR2Z4LmZpbGxUcmlhbmdsZShcbiAgICAgIHRpcFgsXG4gICAgICB0aXBZLFxuICAgICAgYmFzZVggKyBwZXJwWCAqIGhhbGZXLFxuICAgICAgYmFzZVkgKyBwZXJwWSAqIGhhbGZXLFxuICAgICAgYmFzZVggLSBwZXJwWCAqIGhhbGZXLFxuICAgICAgYmFzZVkgLSBwZXJwWSAqIGhhbGZXLFxuICAgICk7XG4gICAgdGhpcy5wb2ludGVyR2Z4LmxpbmVTdHlsZSgyLjUgKiB0aGlzLmJhc2VTY2FsZSwgUEFMRVRURS5jcmVhbSwgMC45NSk7XG4gICAgdGhpcy5wb2ludGVyR2Z4LnN0cm9rZVRyaWFuZ2xlKFxuICAgICAgdGlwWCxcbiAgICAgIHRpcFksXG4gICAgICBiYXNlWCArIHBlcnBYICogaGFsZlcsXG4gICAgICBiYXNlWSArIHBlcnBZICogaGFsZlcsXG4gICAgICBiYXNlWCAtIHBlcnBYICogaGFsZlcsXG4gICAgICBiYXNlWSAtIHBlcnBZICogaGFsZlcsXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydCh3aW5uZXJTZWF0OiBTZWF0SW5kZXgsIGNhbGxiYWNrczogQWNvcm5TcGluQ2FsbGJhY2tzKTogdm9pZCB7XG4gICAgdGhpcy53aW5uZXJTZWF0ID0gd2lubmVyU2VhdDtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgICB0aGlzLmFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLmxhbmRlZEZpcmVkID0gZmFsc2U7XG4gICAgdGhpcy5jb21wbGV0ZUZpcmVkID0gZmFsc2U7XG5cbiAgICAvLyBTcGluIDMgZnVsbCBwcmVjZXNzaW9uIHJldm9sdXRpb25zIHBsdXMgb2Zmc2V0IHRvIGxhbmQgc3F1YXJlbHkgb24gU0VBVF9UQVJHRVRfQU5HTEVbd2lubmVyU2VhdF1cbiAgICBjb25zdCBnb2FsID0gU0VBVF9UQVJHRVRfQU5HTEVbd2lubmVyU2VhdF07XG4gICAgY29uc3QgZXh0cmFSZXZzID0gTWF0aC5QSSAqIDIgKiAzO1xuICAgIHRoaXMuc3RhcnRZYXcgPSBnb2FsIC0gZXh0cmFSZXZzIC0gKDAuNiArIE1hdGgucmFuZG9tKCkgKiAxLjQpO1xuICAgIHRoaXMudGFyZ2V0WWF3ID0gZ29hbDtcblxuICAgIHRoaXMuY29udGFpbmVyLnNldFBvc2l0aW9uKHRoaXMuY2VudGVyWCwgdGhpcy5jZW50ZXJZKTtcbiAgICB0aGlzLmNvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpLnNldEFscGhhKDEpLnNldFNjYWxlKDAuMjUpO1xuICAgIHRoaXMucG9pbnRlckdmeC5jbGVhcigpO1xuICAgIHRoaXMucmVkcmF3Q29hc3RlcigpO1xuXG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2Fjb3JuU3BpbicsIHsgdm9sdW1lOiAwLjcyIH0pO1xuICAgIHRoaXMucmVuZGVyQXRUaW1lKDApO1xuICB9XG5cbiAgcHVibGljIGlzQWN0aXZlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmFjdGl2ZTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YU1zLCA1MCkgLyAxMDAwO1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdDtcbiAgICBjb25zdCB0ID0gdGhpcy5lbGFwc2VkO1xuXG4gICAgLy8gUG9wLWluIHNjYWxlXG4gICAgaWYgKHQgPCB0aGlzLlRfUE9QKSB7XG4gICAgICBjb25zdCBwID0gdCAvIHRoaXMuVF9QT1A7XG4gICAgICAvLyBCYWNrLW91dCBlYXNlXG4gICAgICBjb25zdCBzID0gMSArIDEuNCAqIE1hdGgucG93KHAgLSAxLCAzKSArIDAuNCAqIE1hdGgucG93KHAgLSAxLCAyKTtcbiAgICAgIHRoaXMuY29udGFpbmVyLnNldFNjYWxlKE1hdGgubWF4KDAuMiwgcykpO1xuICAgICAgdGhpcy5jb250YWluZXIuc2V0QWxwaGEoTWF0aC5taW4oMSwgcCAqIDIuNSkpO1xuICAgIH0gZWxzZSBpZiAodCA8IHRoaXMuVF9IT0xEX0VORCkge1xuICAgICAgdGhpcy5jb250YWluZXIuc2V0U2NhbGUoMSk7XG4gICAgICB0aGlzLmNvbnRhaW5lci5zZXRBbHBoYSgxKTtcbiAgICB9IGVsc2UgaWYgKHQgPCB0aGlzLlRfRkFERV9FTkQpIHtcbiAgICAgIGNvbnN0IGYgPSAodCAtIHRoaXMuVF9IT0xEX0VORCkgLyAodGhpcy5UX0ZBREVfRU5EIC0gdGhpcy5UX0hPTERfRU5EKTtcbiAgICAgIHRoaXMuY29udGFpbmVyLnNldEFscGhhKDEgLSBmKTtcbiAgICAgIHRoaXMuY29udGFpbmVyLnNldFNjYWxlKDEgLSBmICogMC4yMik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLmNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGlmICghdGhpcy5jb21wbGV0ZUZpcmVkKSB7XG4gICAgICAgIHRoaXMuY29tcGxldGVGaXJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vbkNvbXBsZXRlKHRoaXMud2lubmVyU2VhdCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciB3b29kZW4gY2xhY2sgJiB3aW5uZXIgaGlnaGxpZ2h0IGF0IGV4YWN0IGZhbGwgaW1wYWN0XG4gICAgaWYgKCF0aGlzLmxhbmRlZEZpcmVkICYmIHQgPj0gdGhpcy5UX0xBTkQpIHtcbiAgICAgIHRoaXMubGFuZGVkRmlyZWQgPSB0cnVlO1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2Fjb3JuQ2xhY2snLCB7IHZvbHVtZTogMC45MiB9KTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzPy5vbkxhbmRlZCh0aGlzLndpbm5lclNlYXQpO1xuICAgIH1cblxuICAgIHRoaXMucmVuZGVyQXRUaW1lKHQpO1xuICAgIHRoaXMucmVkcmF3UG9pbnRlckdsb3codCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckF0VGltZSh0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByZXN0VGlsdCA9IE1hdGguUEkgKiAwLjUgLSAwLjA2OyAvLyBBY29ybiByZXN0aW5nIG9uIHRhYmxlOiBjYXAgc2xpZ2h0bHkgd2lkZXIgdGhhbiB0aXBcbiAgICBsZXQgeWF3OiBudW1iZXI7XG4gICAgbGV0IHRpbHQ6IG51bWJlcjtcbiAgICBsZXQgc3BpbjogbnVtYmVyO1xuICAgIGxldCBib3VuY2VaID0gMDtcbiAgICBsZXQgd29iYmxlUiA9IDA7XG5cbiAgICBpZiAodCA8IHRoaXMuVF9MQU5EKSB7XG4gICAgICBjb25zdCB1ID0gUGhhc2VyLk1hdGguQ2xhbXAodCAvIHRoaXMuVF9MQU5ELCAwLCAxKTtcbiAgICAgIC8vIFNtb290aCBjdWJpYyBlYXNlLW91dCBwcmVjZXNzaW9uIHlhdyAtPiBsYW5kcyBkaXJlY3RseSBhdCB0YXJnZXRZYXdcbiAgICAgIGNvbnN0IHlhd0Vhc2UgPSAxIC0gTWF0aC5wb3coMSAtIHUsIDMpO1xuICAgICAgeWF3ID0gdGhpcy5zdGFydFlhdyArICh0aGlzLnRhcmdldFlhdyAtIHRoaXMuc3RhcnRZYXcpICogeWF3RWFzZTtcblxuICAgICAgLy8gVGlsdCBzdGF5cyBuZWFybHkgdXByaWdodCB3aGlsZSBzcGlubmluZyBmYXN0LCB0aGVuIGxlYW5zICYgdGlwcyBvdmVyIHdpdGggZ3Jhdml0eVxuICAgICAgaWYgKHUgPCAwLjcyKSB7XG4gICAgICAgIGNvbnN0IHcgPSB1IC8gMC43MjtcbiAgICAgICAgdGlsdCA9IDAuMDggKyAwLjQ0ICogdyAqIHc7XG4gICAgICAgIHdvYmJsZVIgPSAwLjE4ICogdztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGYgPSAodSAtIDAuNzIpIC8gMC4yODtcbiAgICAgICAgLy8gR3Jhdml0eSBmYWxsIGFjY2VsZXJhdGlvbiAocXVhZHJhdGljIGluKVxuICAgICAgICB0aWx0ID0gMC41MiArIChyZXN0VGlsdCAtIDAuNTIpICogKGYgKiBmKTtcbiAgICAgICAgd29iYmxlUiA9IDAuMTggKiAoMSAtIGYpO1xuICAgICAgfVxuXG4gICAgICAvLyBGYXN0IGxvY2FsIHNwaW4gZGVjZWxlcmF0aW5nIGNsZWFubHkgdG8gcmVzdFxuICAgICAgc3BpbiA9IDM0ICogKHUgLSAwLjQyICogdSAqIHUpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBhZnRlciA9IHQgLSB0aGlzLlRfTEFORDtcbiAgICAgIHlhdyA9IHRoaXMudGFyZ2V0WWF3O1xuICAgICAgc3BpbiA9IDM0ICogKDEgLSAwLjQyKTtcbiAgICAgIHdvYmJsZVIgPSAwO1xuXG4gICAgICAvLyBUYWN0aWxlIHdvb2RlbiBkb3VibGUtYm91bmNlIHNldHRsZSAoXCJcdTMwQjNcdTMwQzRcdTMwRjNcdTIwMjZcdTMwQjNcdTMwQzhcdTMwRjNcIilcbiAgICAgIGlmIChhZnRlciA8IDAuMjYpIHtcbiAgICAgICAgY29uc3QgYjEgPSBhZnRlciA8IDAuMTIgPyBNYXRoLnNpbigoYWZ0ZXIgLyAwLjEyKSAqIE1hdGguUEkpIDogMDtcbiAgICAgICAgY29uc3QgYjIgPSBhZnRlciA+PSAwLjEyICYmIGFmdGVyIDwgMC4yMSA/IE1hdGguc2luKCgoYWZ0ZXIgLSAwLjEyKSAvIDAuMDkpICogTWF0aC5QSSkgKiAwLjM1IDogMDtcbiAgICAgICAgYm91bmNlWiA9IChiMSAqIDAuMTggKyBiMiAqIDAuMTgpO1xuICAgICAgICB0aWx0ID0gcmVzdFRpbHQgLSAoYjEgKiAwLjEyICsgYjIgKiAwLjA1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRpbHQgPSByZXN0VGlsdDtcbiAgICAgICAgYm91bmNlWiA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgb2Zmc2V0WCA9IE1hdGguY29zKHlhdykgKiB3b2JibGVSO1xuICAgIGNvbnN0IG9mZnNldFkgPSBNYXRoLnNpbih5YXcpICogd29iYmxlUjtcbiAgICB0aGlzLnJlbmRlckFjb3JuM0QoeWF3LCB0aWx0LCBzcGluLCBvZmZzZXRYLCBvZmZzZXRZLCBib3VuY2VaKTtcbiAgICB0aGlzLnNwcml0ZS5zZXRTY2FsZSh0aGlzLmJhc2VTY2FsZSAqIDAuODYpO1xuICB9XG5cbiAgLyoqXG4gICAqIFJlbmRlcnMgdGhlIDNEIGFjb3JuIG1lc2ggKyBwcm9qZWN0ZWQgdGFibGUgc2hhZG93IG9udG8gdGhlIDI1NngyNTYgQ2FudmFzVGV4dHVyZS5cbiAgICovXG4gIHByaXZhdGUgcmVuZGVyQWNvcm4zRChcbiAgICB5YXc6IG51bWJlcixcbiAgICB0aWx0OiBudW1iZXIsXG4gICAgc3BpbjogbnVtYmVyLFxuICAgIG9mZnNldFg6IG51bWJlcixcbiAgICBvZmZzZXRZOiBudW1iZXIsXG4gICAgYm91bmNlWjogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIFRFWF9TSVpFLCBURVhfU0laRSk7XG5cbiAgICAvLyBCdWlsZCBvcnRob25vcm1hbCBiYXNpcyBmb3IgYWNvcm4gbG9jYWwgZnJhbWU6XG4gICAgLy8gTG9jYWwgK1ogKHRpcCBheGlzKSA9IHVBeGlzOlxuICAgIC8vICAgdGlsdCA9IDAgICAgLT4gKDAsIDAsIC0xKSAgKHRpcCBkb3duIG9uIHRhYmxlLCBjYXAvc3RlbSB1cClcbiAgICAvLyAgIHRpbHQgPSBQSS8yIC0+IChjb3MoeWF3KSwgc2luKHlhdyksIDApICAobHlpbmcgZmxhdCwgdGlwIHBvaW50aW5nIHRvd2FyZCB5YXchKVxuICAgIGNvbnN0IGNvc1kgPSBNYXRoLmNvcyh5YXcpO1xuICAgIGNvbnN0IHNpblkgPSBNYXRoLnNpbih5YXcpO1xuICAgIGNvbnN0IGNvc1QgPSBNYXRoLmNvcyh0aWx0KTtcbiAgICBjb25zdCBzaW5UID0gTWF0aC5zaW4odGlsdCk7XG5cbiAgICBjb25zdCB1ejogVmVjMyA9IHsgeDogc2luVCAqIGNvc1ksIHk6IHNpblQgKiBzaW5ZLCB6OiAtY29zVCB9O1xuICAgIC8vIFJpZ2h0LWhhbmRlZCBvcnRob25vcm1hbCBwZXJwZW5kaWN1bGFyIGJhc2lzIChiYXNlWCB4IGJhc2VZID0gK3V6KSBiZWZvcmUgbG9jYWwgc3BpblxuICAgIGNvbnN0IGJhc2VYOiBWZWMzID0geyB4OiBjb3NUICogY29zWSwgeTogY29zVCAqIHNpblksIHo6IHNpblQgfTtcbiAgICBjb25zdCBiYXNlWTogVmVjMyA9IHsgeDogc2luWSwgeTogLWNvc1ksIHo6IDAgfTtcblxuICAgIGNvbnN0IGNvc1MgPSBNYXRoLmNvcyhzcGluKTtcbiAgICBjb25zdCBzaW5TID0gTWF0aC5zaW4oc3Bpbik7XG4gICAgY29uc3QgdXg6IFZlYzMgPSB7XG4gICAgICB4OiBiYXNlWC54ICogY29zUyArIGJhc2VZLnggKiBzaW5TLFxuICAgICAgeTogYmFzZVgueSAqIGNvc1MgKyBiYXNlWS55ICogc2luUyxcbiAgICAgIHo6IGJhc2VYLnogKiBjb3NTICsgYmFzZVkueiAqIHNpblMsXG4gICAgfTtcbiAgICBjb25zdCB1eTogVmVjMyA9IHtcbiAgICAgIHg6IC1iYXNlWC54ICogc2luUyArIGJhc2VZLnggKiBjb3NTLFxuICAgICAgeTogLWJhc2VYLnkgKiBzaW5TICsgYmFzZVkueSAqIGNvc1MsXG4gICAgICB6OiAtYmFzZVgueiAqIHNpblMgKyBiYXNlWS56ICogY29zUyxcbiAgICB9O1xuXG4gICAgLy8gVHJhbnNmb3JtIGFsbCB2ZXJ0aWNlcyB0byB3b3JsZCBzcGFjZSAodGFibGUgcGxhbmUgaXMgeiA9IDApXG4gICAgY29uc3QgY291bnQgPSB0aGlzLmJhc2VWZXJ0aWNlcy5sZW5ndGg7XG4gICAgY29uc3Qgd29ybGRWZXJ0czogVmVjM1tdID0gbmV3IEFycmF5KGNvdW50KTtcbiAgICBsZXQgbWluWiA9IEluZmluaXR5O1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCB2ID0gdGhpcy5iYXNlVmVydGljZXNbaV07XG4gICAgICBjb25zdCB3eCA9IHYueCAqIHV4LnggKyB2LnkgKiB1eS54ICsgdi56ICogdXoueCArIG9mZnNldFg7XG4gICAgICBjb25zdCB3eSA9IHYueCAqIHV4LnkgKyB2LnkgKiB1eS55ICsgdi56ICogdXoueSArIG9mZnNldFk7XG4gICAgICBjb25zdCB3eiA9IHYueCAqIHV4LnogKyB2LnkgKiB1eS56ICsgdi56ICogdXouejtcbiAgICAgIHdvcmxkVmVydHNbaV0gPSB7IHg6IHd4LCB5OiB3eSwgejogd3ogfTtcbiAgICAgIGlmICh3eiA8IG1pblopIG1pblogPSB3ejtcbiAgICB9XG5cbiAgICAvLyBMaWZ0IGFjb3JuIHNvIGl0cyBsb3dlc3QgcG9pbnQgc2l0cyByaWdodCBvbiB0aGUgdGFibGUgcGxhbmUgKHogPSAwKSArIGJvdW5jZVxuICAgIGNvbnN0IGxpZnRaID0gLW1pblogKyBib3VuY2VaO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgd29ybGRWZXJ0c1tpXS56ICs9IGxpZnRaO1xuICAgIH1cblxuICAgIC8vIEhlbHBlcjogcHJvamVjdCB3b3JsZCBwb2ludCAoeCwgeSwgeikgdG8gMjU2eDI1NiBjYW52YXMgY29vcmRpbmF0ZXNcbiAgICBjb25zdCBoYWxmID0gVEVYX1NJWkUgKiAwLjU7XG4gICAgY29uc3QgcHJvamVjdCA9ICh3eDogbnVtYmVyLCB3eTogbnVtYmVyLCB3ejogbnVtYmVyKTogeyBzeDogbnVtYmVyOyBzeTogbnVtYmVyOyBjYW1aOiBudW1iZXIgfSA9PiB7XG4gICAgICAvLyBDYW1lcmEgc2l0cyBhdCAoMCwgQ0FNX0RJU1QgKiBzaW4ocGl0Y2gpLCBDQU1fRElTVCAqIGNvcyhwaXRjaCkpIGxvb2tpbmcgYXQgKDAsIDAsIDAuMzUpXG4gICAgICBjb25zdCB0eiA9IHd6IC0gMC4zNTtcbiAgICAgIGNvbnN0IGNhbVggPSB3eDtcbiAgICAgIGNvbnN0IGNhbVkgPSB3eSAqIENPU19QSVRDSCAtIHR6ICogU0lOX1BJVENIO1xuICAgICAgY29uc3QgY2FtWiA9IENBTV9ESVNUIC0gKHd5ICogU0lOX1BJVENIICsgdHogKiBDT1NfUElUQ0gpO1xuICAgICAgY29uc3QgaW52WiA9IEZPQ0FMIC8gTWF0aC5tYXgoMS41LCBjYW1aKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN4OiBoYWxmICsgY2FtWCAqIGludlosXG4gICAgICAgIHN5OiBoYWxmICsgY2FtWSAqIGludlosXG4gICAgICAgIGNhbVosXG4gICAgICB9O1xuICAgIH07XG5cbiAgICAvLyAxLiBEcmF3IHNvZnQgcHJvamVjdGVkIHRhYmxlIHNoYWRvdyBhdCB6ID0gMFxuICAgIGN0eC5zYXZlKCk7XG4gICAgY29uc3Qgc2hhZG93U2hpZnQgPSAwLjQyO1xuICAgIGNvbnN0IHNoYWRvd1B0c1g6IG51bWJlcltdID0gW107XG4gICAgY29uc3Qgc2hhZG93UHRzWTogbnVtYmVyW10gPSBbXTtcbiAgICBsZXQgc1N1bVggPSAwO1xuICAgIGxldCBzU3VtWSA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSArPSAyKSB7XG4gICAgICBjb25zdCB3diA9IHdvcmxkVmVydHNbaV07XG4gICAgICAvLyBQcm9qZWN0IGFsb25nIGxpZ2h0IGRpcmVjdGlvbiBvbnRvIHRhYmxlIHBsYW5lIHogPSAwXG4gICAgICBjb25zdCBzaFggPSB3di54IC0gKExJR0hULnggLyBMSUdIVC56KSAqIHd2LnogKiBzaGFkb3dTaGlmdDtcbiAgICAgIGNvbnN0IHNoWSA9IHd2LnkgLSAoTElHSFQueSAvIExJR0hULnopICogd3YueiAqIHNoYWRvd1NoaWZ0O1xuICAgICAgY29uc3Qgc3AgPSBwcm9qZWN0KHNoWCwgc2hZLCAwKTtcbiAgICAgIHNoYWRvd1B0c1gucHVzaChzcC5zeCk7XG4gICAgICBzaGFkb3dQdHNZLnB1c2goc3Auc3kpO1xuICAgICAgc1N1bVggKz0gc3Auc3g7XG4gICAgICBzU3VtWSArPSBzcC5zeTtcbiAgICB9XG4gICAgY29uc3Qgc2N4ID0gc1N1bVggLyBzaGFkb3dQdHNYLmxlbmd0aDtcbiAgICBjb25zdCBzY3kgPSBzU3VtWSAvIHNoYWRvd1B0c1kubGVuZ3RoO1xuICAgIC8vIENvbXB1dGUgc2hhZG93IHNwcmVhZCBhbG9uZyBwcmluY2lwYWwgYXhlcyBmb3IgYSBzb2Z0IHN0b3J5Ym9vayBvdmFsIHNoYWRvd1xuICAgIGNvbnN0IGNhcENlbnRlciA9IHByb2plY3QoXG4gICAgICAtMC40NSAqIHV6LnggKyBvZmZzZXRYIC0gKExJR0hULnggLyBMSUdIVC56KSAqIE1hdGgubWF4KDAsIC0wLjQ1ICogdXoueiArIGxpZnRaKSAqIHNoYWRvd1NoaWZ0LFxuICAgICAgLTAuNDUgKiB1ei55ICsgb2Zmc2V0WSAtIChMSUdIVC55IC8gTElHSFQueikgKiBNYXRoLm1heCgwLCAtMC40NSAqIHV6LnogKyBsaWZ0WikgKiBzaGFkb3dTaGlmdCxcbiAgICAgIDAsXG4gICAgKTtcbiAgICBjb25zdCB0aXBDZW50ZXIgPSBwcm9qZWN0KFxuICAgICAgMC45NSAqIHV6LnggKyBvZmZzZXRYIC0gKExJR0hULnggLyBMSUdIVC56KSAqIE1hdGgubWF4KDAsIDAuOTUgKiB1ei56ICsgbGlmdFopICogc2hhZG93U2hpZnQsXG4gICAgICAwLjk1ICogdXoueSArIG9mZnNldFkgLSAoTElHSFQueSAvIExJR0hULnopICogTWF0aC5tYXgoMCwgMC45NSAqIHV6LnogKyBsaWZ0WikgKiBzaGFkb3dTaGlmdCxcbiAgICAgIDAsXG4gICAgKTtcbiAgICBjb25zdCBzZHggPSB0aXBDZW50ZXIuc3ggLSBjYXBDZW50ZXIuc3g7XG4gICAgY29uc3Qgc2R5ID0gdGlwQ2VudGVyLnN5IC0gY2FwQ2VudGVyLnN5O1xuICAgIGNvbnN0IHNoYWRvd0FuZ2xlID0gTWF0aC5hdGFuMihzZHksIHNkeCk7XG4gICAgY29uc3QgbWFqb3JSID0gTWF0aC5tYXgoMjQsIE1hdGguaHlwb3Qoc2R4LCBzZHkpICogMC42MiArIDE2KTtcbiAgICBjb25zdCBtaW5vclIgPSAyNCArICgxIC0gc2luVCkgKiA2O1xuICAgIGNvbnN0IHNoYWRvd0FscGhhID0gTWF0aC5tYXgoMC4xNCwgMC4yOCAtIGJvdW5jZVogKiAwLjQpO1xuXG4gICAgY3R4LnRyYW5zbGF0ZShzY3gsIHNjeSk7XG4gICAgY3R4LnJvdGF0ZShzaGFkb3dBbmdsZSk7XG4gICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgwLCAwLCBtaW5vclIgKiAwLjIsIDAsIDAsIG1ham9yUik7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgYHJnYmEoNzgsIDU0LCA0MSwgJHtzaGFkb3dBbHBoYS50b0ZpeGVkKDMpfSlgKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgwLjcsIGByZ2JhKDc4LCA1NCwgNDEsICR7KHNoYWRvd0FscGhhICogMC41NSkudG9GaXhlZCgzKX0pYCk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoNzgsIDU0LCA0MSwgMCknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmVsbGlwc2UoMCwgMCwgbWFqb3JSLCBtaW5vclIsIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAvLyAyLiBQcm9qZWN0IGFsbCB2ZXJ0aWNlc1xuICAgIGNvbnN0IHByb2pYID0gbmV3IEZsb2F0MzJBcnJheShjb3VudCk7XG4gICAgY29uc3QgcHJvalkgPSBuZXcgRmxvYXQzMkFycmF5KGNvdW50KTtcbiAgICBjb25zdCBwcm9qWiA9IG5ldyBGbG9hdDMyQXJyYXkoY291bnQpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3Qgd3YgPSB3b3JsZFZlcnRzW2ldO1xuICAgICAgY29uc3QgcCA9IHByb2plY3Qod3YueCwgd3YueSwgd3Yueik7XG4gICAgICBwcm9qWFtpXSA9IHAuc3g7XG4gICAgICBwcm9qWVtpXSA9IHAuc3k7XG4gICAgICBwcm9qWltpXSA9IHAuY2FtWjtcbiAgICB9XG5cbiAgICAvLyBWaWV3IHZlY3RvciAoZnJvbSBvcmlnaW4gdG93YXJkIGNhbWVyYSlcbiAgICBjb25zdCB2aWV3WCA9IDA7XG4gICAgY29uc3Qgdmlld1kgPSBTSU5fUElUQ0g7XG4gICAgY29uc3Qgdmlld1ogPSBDT1NfUElUQ0g7XG5cbiAgICAvLyAzLiBDb2xsZWN0IGZyb250LWZhY2luZyBxdWFkcyB3aXRoIHN0b3J5Ym9vayBsaWdodGluZ1xuICAgIGNvbnN0IGRyYXdMaXN0OiBQcm9qZWN0ZWRGYWNlW10gPSBbXTtcblxuICAgIGZvciAobGV0IGYgPSAwOyBmIDwgdGhpcy5mYWNlcy5sZW5ndGg7IGYrKykge1xuICAgICAgY29uc3QgZmFjZSA9IHRoaXMuZmFjZXNbZl07XG4gICAgICBjb25zdCB2MCA9IHdvcmxkVmVydHNbZmFjZS5pMF07XG4gICAgICBjb25zdCB2MSA9IHdvcmxkVmVydHNbZmFjZS5pMV07XG4gICAgICBjb25zdCB2MiA9IHdvcmxkVmVydHNbZmFjZS5pMl07XG4gICAgICBjb25zdCB2MyA9IHdvcmxkVmVydHNbZmFjZS5pM107XG5cbiAgICAgIC8vIE91dHdhcmQgZmFjZSBub3JtYWwgdmlhIGNyb3NzIHByb2R1Y3QgKHYxIC0gdjApIHggKHYzIC0gdjApXG4gICAgICBjb25zdCBlMXggPSB2MS54IC0gdjAueDtcbiAgICAgIGNvbnN0IGUxeSA9IHYxLnkgLSB2MC55O1xuICAgICAgY29uc3QgZTF6ID0gdjEueiAtIHYwLno7XG4gICAgICBjb25zdCBlMnggPSB2My54IC0gdjAueDtcbiAgICAgIGNvbnN0IGUyeSA9IHYzLnkgLSB2MC55O1xuICAgICAgY29uc3QgZTJ6ID0gdjMueiAtIHYwLno7XG5cbiAgICAgIGxldCBueCA9IGUxeSAqIGUyeiAtIGUxeiAqIGUyeTtcbiAgICAgIGxldCBueSA9IGUxeiAqIGUyeCAtIGUxeCAqIGUyejtcbiAgICAgIGxldCBueiA9IGUxeCAqIGUyeSAtIGUxeSAqIGUyeDtcbiAgICAgIGNvbnN0IG5MZW4gPSBNYXRoLmh5cG90KG54LCBueSwgbnopO1xuICAgICAgaWYgKG5MZW4gPCAxZS02KSBjb250aW51ZTtcbiAgICAgIG54IC89IG5MZW47XG4gICAgICBueSAvPSBuTGVuO1xuICAgICAgbnogLz0gbkxlbjtcblxuICAgICAgLy8gQmFja2ZhY2UgY3VsbGluZyBpbiBzY3JlZW4gc3BhY2UgKHNpZ25lZCBhcmVhIGNoZWNrIGhhbmRsZXMgcGVyc3BlY3RpdmUgY2xlYW5seSlcbiAgICAgIGNvbnN0IHAweCA9IHByb2pYW2ZhY2UuaTBdO1xuICAgICAgY29uc3QgcDB5ID0gcHJvallbZmFjZS5pMF07XG4gICAgICBjb25zdCBwMXggPSBwcm9qWFtmYWNlLmkxXTtcbiAgICAgIGNvbnN0IHAxeSA9IHByb2pZW2ZhY2UuaTFdO1xuICAgICAgY29uc3QgcDJ4ID0gcHJvalhbZmFjZS5pMl07XG4gICAgICBjb25zdCBwMnkgPSBwcm9qWVtmYWNlLmkyXTtcbiAgICAgIGNvbnN0IHAzeCA9IHByb2pYW2ZhY2UuaTNdO1xuICAgICAgY29uc3QgcDN5ID0gcHJvallbZmFjZS5pM107XG5cbiAgICAgIGNvbnN0IG5kb3R2ID0gbnggKiB2aWV3WCArIG55ICogdmlld1kgKyBueiAqIHZpZXdaO1xuICAgICAgaWYgKG5kb3R2IDwgLTAuMTUpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBhdmdEZXB0aCA9IChwcm9qWltmYWNlLmkwXSArIHByb2paW2ZhY2UuaTFdICsgcHJvalpbZmFjZS5pMl0gKyBwcm9qWltmYWNlLmkzXSkgKiAwLjI1O1xuXG4gICAgICAvLyBEaWZmdXNlICsgd2FybSBhbWJpZW50ICsgc3BlY3VsYXIgKyBzdG9yeWJvb2sgZGFyay1icm93biBjb250b3VyIHJpbVxuICAgICAgY29uc3QgbmRvdGwgPSBNYXRoLm1heCgwLCBueCAqIExJR0hULnggKyBueSAqIExJR0hULnkgKyBueiAqIExJR0hULnopO1xuICAgICAgY29uc3QgaHggPSBMSUdIVC54ICsgdmlld1g7XG4gICAgICBjb25zdCBoeSA9IExJR0hULnkgKyB2aWV3WTtcbiAgICAgIGNvbnN0IGh6ID0gTElHSFQueiArIHZpZXdaO1xuICAgICAgY29uc3QgaExlbiA9IE1hdGguaHlwb3QoaHgsIGh5LCBoeikgfHwgMTtcbiAgICAgIGNvbnN0IG5kb3RoID0gTWF0aC5tYXgoMCwgKG54ICogaHggKyBueSAqIGh5ICsgbnogKiBoeikgLyBoTGVuKTtcblxuICAgICAgbGV0IHIgPSAyMDA7XG4gICAgICBsZXQgZyA9IDEzMDtcbiAgICAgIGxldCBiID0gNjg7XG4gICAgICBsZXQgc3BlYyA9IDA7XG5cbiAgICAgIGlmIChmYWNlLm1hdCA9PT0gJ3N0ZW0nKSB7XG4gICAgICAgIHIgPSAxMzI7XG4gICAgICAgIGcgPSA4ODtcbiAgICAgICAgYiA9IDU2O1xuICAgICAgfSBlbHNlIGlmIChmYWNlLm1hdCA9PT0gJ2NhcCcpIHtcbiAgICAgICAgLy8gQ296eSBjaW5uYW1vbi1icm93biB3b3ZlbiBkaWFtb25kIGNyb3NzaGF0Y2ggYWNvcm4tY2FwIHRleHR1cmVcbiAgICAgICAgY29uc3QgY2hlY2tlciA9IChmYWNlLnJpbmcgKyBmYWNlLnNlZykgJSAyID09PSAwO1xuICAgICAgICByID0gY2hlY2tlciA/IDE4MiA6IDE0NjtcbiAgICAgICAgZyA9IGNoZWNrZXIgPyAxMzIgOiA5ODtcbiAgICAgICAgYiA9IGNoZWNrZXIgPyA4OCA6IDYyO1xuICAgICAgfSBlbHNlIGlmIChmYWNlLm1hdCA9PT0gJ3JpbScpIHtcbiAgICAgICAgY29uc3Qgd2F2ZSA9IGZhY2Uuc2VnICUgMiA9PT0gMCA/IDEyIDogLTg7XG4gICAgICAgIHIgPSAxNzIgKyB3YXZlO1xuICAgICAgICBnID0gMTIyICsgd2F2ZTtcbiAgICAgICAgYiA9IDc4ICsgd2F2ZTtcbiAgICAgIH0gZWxzZSBpZiAoZmFjZS5tYXQgPT09ICdudXQnKSB7XG4gICAgICAgIC8vIFdhcm0gZ29sZGVuIGhvbmV5LWNhcmFtZWwgY2hlc3RudXQgd2l0aCBzdWJ0bGUgdmVydGljYWwgZ3JhaW4gc28gc3BpbiByZWFkcyBjbGVhcmx5XG4gICAgICAgIGNvbnN0IGdyYWluID0gTWF0aC5zaW4oKGZhY2Uuc2VnIC8gUkFESUFMX1NFR01FTlRTKSAqIE1hdGguUEkgKiA4KSAqIDExO1xuICAgICAgICByID0gMjM2ICsgZ3JhaW47XG4gICAgICAgIGcgPSAxNjYgKyBncmFpbiAqIDAuNztcbiAgICAgICAgYiA9IDkyICsgZ3JhaW4gKiAwLjQ7XG4gICAgICAgIHNwZWMgPSBNYXRoLnBvdyhuZG90aCwgMTYpICogMC43ODtcbiAgICAgIH0gZWxzZSBpZiAoZmFjZS5tYXQgPT09ICd0aXAnKSB7XG4gICAgICAgIC8vIERpc3RpbmN0IHRvYXN0ZWQgYnJvd24gcG9pbnRlZCB0aXAgbnViIHNvIHRoZSBwb2ludGluZyBkaXJlY3Rpb24gaXMgdW5taXN0YWthYmxlXG4gICAgICAgIHIgPSAxMjY7XG4gICAgICAgIGcgPSA3ODtcbiAgICAgICAgYiA9IDQ0O1xuICAgICAgICBzcGVjID0gTWF0aC5wb3cobmRvdGgsIDE0KSAqIDAuMjg7XG4gICAgICB9XG5cbiAgICAgIC8vIFdhcm0gc3Rvcnlib29rIHBhc3RlbCBsaWdodGluZyBtaXggKGJyaWdodCBzb2Z0IGFtYmllbnQgKyB3YXJtIGtleSlcbiAgICAgIGNvbnN0IHNoYWRlID0gMC41OCArIDAuNTAgKiBuZG90bDtcbiAgICAgIC8vIFN1YnRsZSBzdG9yeWJvb2sgaW5rLWNvbnRvdXIgZGFya2VuaW5nIG5lYXIgdGhlIHNpbGhvdWV0dGUgZWRnZVxuICAgICAgY29uc3QgcmltRWRnZSA9IG5kb3R2IDwgMC4yNCA/IDAuNzggKyAobmRvdHYgLyAwLjI0KSAqIDAuMjIgOiAxLjA7XG5cbiAgICAgIGNvbnN0IGZyID0gTWF0aC5taW4oMjU1LCBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKChyICogc2hhZGUgKyAyNTUgKiBzcGVjKSAqIHJpbUVkZ2UpKSk7XG4gICAgICBjb25zdCBmZyA9IE1hdGgubWluKDI1NSwgTWF0aC5tYXgoMCwgTWF0aC5yb3VuZCgoZyAqIHNoYWRlICsgMjQ2ICogc3BlYykgKiByaW1FZGdlKSkpO1xuICAgICAgY29uc3QgZmIgPSBNYXRoLm1pbigyNTUsIE1hdGgubWF4KDAsIE1hdGgucm91bmQoKGIgKiBzaGFkZSArIDIyMCAqIHNwZWMpICogcmltRWRnZSkpKTtcblxuICAgICAgZHJhd0xpc3QucHVzaCh7XG4gICAgICAgIHAweCxcbiAgICAgICAgcDB5LFxuICAgICAgICBwMXgsXG4gICAgICAgIHAxeSxcbiAgICAgICAgcDJ4LFxuICAgICAgICBwMnksXG4gICAgICAgIHAzeCxcbiAgICAgICAgcDN5LFxuICAgICAgICBkZXB0aDogYXZnRGVwdGgsXG4gICAgICAgIGZpbGw6IGByZ2IoJHtmcn0sJHtmZ30sJHtmYn0pYCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFBhaW50ZXIncyBhbGdvcml0aG06IGZhcnRoZXN0IGZpcnN0XG4gICAgZHJhd0xpc3Quc29ydCgoYSwgYikgPT4gYi5kZXB0aCAtIGEuZGVwdGgpO1xuXG4gICAgY3R4LmxpbmVKb2luID0gJ3JvdW5kJztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGRyYXdMaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBxID0gZHJhd0xpc3RbaV07XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHEucDB4LCBxLnAweSk7XG4gICAgICBjdHgubGluZVRvKHEucDF4LCBxLnAxeSk7XG4gICAgICBjdHgubGluZVRvKHEucDJ4LCBxLnAyeSk7XG4gICAgICBjdHgubGluZVRvKHEucDN4LCBxLnAzeSk7XG4gICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gcS5maWxsO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIC8vIFRpbnkgbWF0Y2hpbmcgc3Ryb2tlIGVsaW1pbmF0ZXMgc3ViLXBpeGVsIGdhcHMgYmV0d2VlbiBhZGphY2VudCBxdWFkc1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gcS5maWxsO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDAuNztcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICB0aGlzLmNhbnZhc1RleC5yZWZyZXNoKCk7XG4gIH1cblxuICBwdWJsaWMgZGVzdHJveSgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuY2FsbGJhY2tzID0gbnVsbDtcbiAgICB0aGlzLmNvbnRhaW5lci5kZXN0cm95KHRydWUpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ0FSRF9TUEVDSUVTLCBDQVJEX1NVSVRTIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgQ0FSRF9GUkFNRV9KT0tFUiwgY2FyZEZhY2VGcmFtZSB9IGZyb20gJy4vY2FyZFRleHR1cmVzJztcbmltcG9ydCB0eXBlIHsgQ2FyZERhdGEsIFBsYXllclN0YXRlLCBTZWF0SW5kZXggfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGZ1bmN0aW9uIHNodWZmbGVBcnJheTxUPihhcnI6IFRbXSk6IFRbXSB7XG4gIGNvbnN0IG91dCA9IFsuLi5hcnJdO1xuICBmb3IgKGxldCBpID0gb3V0Lmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICBjb25zdCBqID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKGkgKyAxKSk7XG4gICAgY29uc3QgdG1wID0gb3V0W2ldO1xuICAgIG91dFtpXSA9IG91dFtqXTtcbiAgICBvdXRbal0gPSB0bXA7XG4gIH1cbiAgcmV0dXJuIG91dDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZURlY2soKTogQ2FyZERhdGFbXSB7XG4gIGNvbnN0IGNhcmRzOiBDYXJkRGF0YVtdID0gW107XG4gIGZvciAoY29uc3Qgc3VpdCBvZiBDQVJEX1NVSVRTKSB7XG4gICAgZm9yIChjb25zdCBzcGVjaWVzIG9mIENBUkRfU1BFQ0lFUykge1xuICAgICAgY2FyZHMucHVzaCh7XG4gICAgICAgIGlkOiBgY18ke3N1aXQuaWR9XyR7c3BlY2llcy5yYW5rfWAsXG4gICAgICAgIHN1aXQ6IHN1aXQuaWQsXG4gICAgICAgIHN1aXRTeW1ib2w6IHN1aXQuc3ltYm9sLFxuICAgICAgICByYW5rOiBzcGVjaWVzLnJhbmssXG4gICAgICAgIHJhbmtMYWJlbDogc3BlY2llcy5yYW5rTGFiZWwsXG4gICAgICAgIGlzSm9rZXI6IGZhbHNlLFxuICAgICAgICBhbmltYWxOYW1lOiBzcGVjaWVzLm5hbWUsXG4gICAgICAgIHRleHR1cmVLZXk6IGNhcmRGYWNlRnJhbWUoc3VpdC5pZCwgc3BlY2llcy5yYW5rKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuICBjYXJkcy5wdXNoKHtcbiAgICBpZDogJ2Nfam9rZXInLFxuICAgIHN1aXQ6IG51bGwsXG4gICAgc3VpdFN5bWJvbDogJycsXG4gICAgcmFuazogMCxcbiAgICByYW5rTGFiZWw6ICdKT0tFUicsXG4gICAgaXNKb2tlcjogdHJ1ZSxcbiAgICBhbmltYWxOYW1lOiAnXHUzMEQwXHUzMEQwJyxcbiAgICB0ZXh0dXJlS2V5OiBDQVJEX0ZSQU1FX0pPS0VSLFxuICB9KTtcbiAgcmV0dXJuIHNodWZmbGVBcnJheShjYXJkcyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkZWFsRGVja1RvRm91cihkZWNrOiBDYXJkRGF0YVtdKTogW0NhcmREYXRhW10sIENhcmREYXRhW10sIENhcmREYXRhW10sIENhcmREYXRhW11dIHtcbiAgY29uc3QgaGFuZHM6IFtDYXJkRGF0YVtdLCBDYXJkRGF0YVtdLCBDYXJkRGF0YVtdLCBDYXJkRGF0YVtdXSA9IFtbXSwgW10sIFtdLCBbXV07XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgZGVjay5sZW5ndGg7IGkrKykge1xuICAgIGhhbmRzW2kgJSA0XS5wdXNoKGRlY2tbaV0pO1xuICB9XG4gIHJldHVybiBoYW5kcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGV4dHJhY3RQYWlycyhoYW5kOiBDYXJkRGF0YVtdKToge1xuICBwYWlyczogW0NhcmREYXRhLCBDYXJkRGF0YV1bXTtcbiAgcmVtYWluaW5nOiBDYXJkRGF0YVtdO1xufSB7XG4gIGNvbnN0IGJ5UmFuayA9IG5ldyBNYXA8bnVtYmVyLCBDYXJkRGF0YVtdPigpO1xuICBjb25zdCByZW1haW5pbmc6IENhcmREYXRhW10gPSBbXTtcbiAgY29uc3QgcGFpcnM6IFtDYXJkRGF0YSwgQ2FyZERhdGFdW10gPSBbXTtcblxuICBmb3IgKGNvbnN0IGNhcmQgb2YgaGFuZCkge1xuICAgIGlmIChjYXJkLmlzSm9rZXIpIHtcbiAgICAgIHJlbWFpbmluZy5wdXNoKGNhcmQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGNvbnN0IGxpc3QgPSBieVJhbmsuZ2V0KGNhcmQucmFuaykgPz8gW107XG4gICAgbGlzdC5wdXNoKGNhcmQpO1xuICAgIGJ5UmFuay5zZXQoY2FyZC5yYW5rLCBsaXN0KTtcbiAgfVxuXG4gIGZvciAoY29uc3QgWywgbGlzdF0gb2YgYnlSYW5rKSB7XG4gICAgd2hpbGUgKGxpc3QubGVuZ3RoID49IDIpIHtcbiAgICAgIGNvbnN0IGEgPSBsaXN0LnNoaWZ0KCkhO1xuICAgICAgY29uc3QgYiA9IGxpc3Quc2hpZnQoKSE7XG4gICAgICBwYWlycy5wdXNoKFthLCBiXSk7XG4gICAgfVxuICAgIGlmIChsaXN0Lmxlbmd0aCA9PT0gMSkge1xuICAgICAgcmVtYWluaW5nLnB1c2gobGlzdFswXSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHsgcGFpcnMsIHJlbWFpbmluZzogc2h1ZmZsZUFycmF5KHJlbWFpbmluZykgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZpbmRQYWlySW5kZXgoaGFuZDogQ2FyZERhdGFbXSwgZHJhd25DYXJkOiBDYXJkRGF0YSk6IG51bWJlciB7XG4gIGlmIChkcmF3bkNhcmQuaXNKb2tlcikgcmV0dXJuIC0xO1xuICByZXR1cm4gaGFuZC5maW5kSW5kZXgoKGMpID0+ICFjLmlzSm9rZXIgJiYgYy5yYW5rID09PSBkcmF3bkNhcmQucmFuayk7XG59XG5cbi8qKlxuICogUmV0dXJucyB0aGUgbmV4dCBhY3RpdmUgc2VhdCBjbG9ja3dpc2UgZnJvbSBgZnJvbVNlYXRgIChleGNsdWRpbmcgYGZyb21TZWF0YCksXG4gKiBvciBudWxsIGlmIG5vIG90aGVyIGFjdGl2ZSBzZWF0IGV4aXN0cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldE5leHRBY3RpdmVTZWF0KHBsYXllcnM6IFBsYXllclN0YXRlW10sIGZyb21TZWF0OiBTZWF0SW5kZXgpOiBTZWF0SW5kZXggfCBudWxsIHtcbiAgZm9yIChsZXQgb2Zmc2V0ID0gMTsgb2Zmc2V0IDw9IDM7IG9mZnNldCsrKSB7XG4gICAgY29uc3QgY2FuZGlkYXRlID0gKChmcm9tU2VhdCArIG9mZnNldCkgJSA0KSBhcyBTZWF0SW5kZXg7XG4gICAgY29uc3QgcCA9IHBsYXllcnNbY2FuZGlkYXRlXTtcbiAgICBpZiAocCAmJiBwLmZpbmlzaGVkUmFuayA9PT0gbnVsbCAmJiBwLmhhbmQubGVuZ3RoID4gMCkge1xuICAgICAgcmV0dXJuIGNhbmRpZGF0ZTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3VudEFjdGl2ZVBsYXllcnMocGxheWVyczogUGxheWVyU3RhdGVbXSk6IG51bWJlciB7XG4gIHJldHVybiBwbGF5ZXJzLmZpbHRlcigocCkgPT4gcC5maW5pc2hlZFJhbmsgPT09IG51bGwgJiYgcC5oYW5kLmxlbmd0aCA+IDApLmxlbmd0aDtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBBTklNQUxfTElTVCwgQU5JTUFMUywgRk9OVF9GQU1JTFksIFBBTEVUVEUgfSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHsgZ2V0Q2FjaGVkU3RhdHMgfSBmcm9tICcuLi9zdG9yYWdlJztcbmltcG9ydCB0eXBlIHsgQW5pbWFsSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBDaGFyQ2FyZFVJIHtcbiAgaWQ6IEFuaW1hbElkO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHBvcnRyYWl0OiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHNwZWNpZXNUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgY2hlY2tCYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGNhcmRXOiBudW1iZXI7XG4gIGNhcmRIOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBUaXRsZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzZWxlY3RlZEFuaW1hbDogQW5pbWFsSWQgPSAncmFiYml0JztcbiAgcHJpdmF0ZSBzdGFydGluZyA9IGZhbHNlO1xuXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBkZWNvckNhcmRzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIHRpdGxlQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB0aXRsZVJpYmJvbiE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0aXRsZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzdWJ0aXRsZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBwcm9tcHRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc3RhdHNUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBjaGFyQ2FyZHM6IENoYXJDYXJkVUlbXSA9IFtdO1xuICBwcml2YXRlIHN0YXJ0QnRuQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBzdGFydEJ0bkJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN0YXJ0QnRuVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN0YXJ0QnRuSGl0ITogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG5cbiAgcHJpdmF0ZSBtdXRlQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBtdXRlQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbXV0ZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIGxhc3RHYW1lcGFkRGlyID0gMDtcbiAgcHJpdmF0ZSBsYXN0R2FtZXBhZENvbmZpcm0gPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignVGl0bGVTY2VuZScpO1xuICB9XG5cbiAgaW5pdChkYXRhPzogeyBzZWxlY3RlZEFuaW1hbD86IEFuaW1hbElkIH0pOiB2b2lkIHtcbiAgICB0aGlzLnN0YXJ0aW5nID0gZmFsc2U7XG4gICAgaWYgKGRhdGE/LnNlbGVjdGVkQW5pbWFsKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkQW5pbWFsID0gZGF0YS5zZWxlY3RlZEFuaW1hbDtcbiAgICB9XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKFBBTEVUVEUud29vZEJnKTtcbiAgICB0aGlzLmNoYXJDYXJkcyA9IFtdO1xuICAgIHRoaXMuZGVjb3JDYXJkcyA9IFtdO1xuXG4gICAgLy8gMS4gTGl2ZSBjb3p5IGZvcmVzdCB0YWJsZSBiYWNrZ3JvdW5kXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX2ZvcmVzdF90YWJsZScpLnNldE9yaWdpbigwLjUpO1xuXG4gICAgLy8gMi4gR2VudGx5IGZsb2F0aW5nIGRlY29yYXRpdmUgY2FyZHMgYXJvdW5kIG91dGVyIGNvcm5lcnNcbiAgICBjb25zdCBkZWNvckZyYW1lcyA9IFsnZmFjZV9oZWFydF8xJywgJ2ZhY2Vfc3BhZGVfMTMnLCAnZmFjZV9kaWFtb25kXzcnLCAnam9rZXInXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGRlY29yRnJhbWVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBjYXJkID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NhcmRzX3NoZWV0JywgZGVjb3JGcmFtZXNbaV0pLnNldEFscGhhKDAuODgpO1xuICAgICAgdGhpcy5kZWNvckNhcmRzLnB1c2goY2FyZCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBjYXJkLFxuICAgICAgICB5OiAnKz04JyxcbiAgICAgICAgYW5nbGU6IGkgJSAyID09PSAwID8gJys9NCcgOiAnLT00JyxcbiAgICAgICAgZHVyYXRpb246IDI0MDAgKyBpICogMzUwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gMy4gVGl0bGUgcmliYm9uICYgaGVhZGVyXG4gICAgdGhpcy50aXRsZUNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICB0aGlzLnRpdGxlUmliYm9uID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLnRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtMTAsICdcdTMwODJcdTMwOEFcdTMwRDFcdTMwQzFcdTMwRDBcdTMwRDBcdTYyOUNcdTMwNEQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzQycHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICAgIHN0cm9rZTogJyNmZmY4ZWMnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDYsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuc3VidGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDI2LCAnXHU2OEVFXHUzMDZFXHUzMDZBXHUzMDRCXHUzMDdFXHUzMDY4IDRcdTRFQkFcdTVCRkVcdTYyMjZcdTMwQUJcdTMwRkNcdTMwQzlcdTMwQjJcdTMwRkNcdTMwRTAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IFBBTEVUVEUuc29mdEJyb3duSGV4LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLnRpdGxlQ29udGFpbmVyLmFkZChbdGhpcy50aXRsZVJpYmJvbiwgdGhpcy50aXRsZVRleHQsIHRoaXMuc3VidGl0bGVUZXh0XSk7XG5cbiAgICAvLyA0LiBDaGFyYWN0ZXIgc2VsZWN0aW9uIHByb21wdFxuICAgIHRoaXMucHJvbXB0VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnXHUzMEFEXHUzMEUzXHUzMEU5XHUzMEFGXHUzMEJGXHUzMEZDXHUzMDkyXHUzMDQ4XHUzMDg5XHUzMDkzXHUzMDY3XHUzMDZEJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgMjQ4LCAyMzYsIDAuODgpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxNiwgeTogNiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIDUuIEZvdXIgY2hhcmFjdGVyIHNlbGVjdGlvbiBjYXJkc1xuICAgIGZvciAoY29uc3QgaWQgb2YgQU5JTUFMX0xJU1QpIHtcbiAgICAgIGNvbnN0IG1ldGEgPSBBTklNQUxTW2lkXTtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IHBvcnRyYWl0ID0gdGhpcy5hZGQuc3ByaXRlKDAsIDAsIG1ldGEuc3ByaXRlS2V5LCAwKS5zZXRPcmlnaW4oMC41LCAxKTtcbiAgICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgbWV0YS5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgY29uc3Qgc3BlY2llc1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBtZXRhLnNwZWNpZXMsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBQQUxFVFRFLnNvZnRCcm93bkhleCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgY29uc3QgY2hlY2tCYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICdcdTMwNDhcdTMwODlcdTMwOTNcdTMwNjBcdUZGMDEnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogbWV0YS5hY2NlbnRIZXgsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAzIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbYmcsIHBvcnRyYWl0LCBuYW1lVGV4dCwgc3BlY2llc1RleHQsIGNoZWNrQmFkZ2VdKTtcblxuICAgICAgY29uc3QgY2FyZFVJOiBDaGFyQ2FyZFVJID0ge1xuICAgICAgICBpZCxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBiZyxcbiAgICAgICAgcG9ydHJhaXQsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICBzcGVjaWVzVGV4dCxcbiAgICAgICAgY2hlY2tCYWRnZSxcbiAgICAgICAgY2FyZFc6IDE1MCxcbiAgICAgICAgY2FyZEg6IDE4NSxcbiAgICAgIH07XG4gICAgICB0aGlzLmNoYXJDYXJkcy5wdXNoKGNhcmRVSSk7XG4gICAgfVxuXG4gICAgLy8gNi4gU3RhcnQgYnV0dG9uXG4gICAgdGhpcy5zdGFydEJ0bkNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuc3RhcnRCdG5UZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTMwQjJcdTMwRkNcdTMwRTBcdTMwQjlcdTMwQkZcdTMwRkNcdTMwQzhcdUZGMDEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzI0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzdhM2IyZScsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5zdGFydEJ0bkhpdCA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgMjYwLCA1OCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMuc3RhcnRCdG5Db250YWluZXIuYWRkKFt0aGlzLnN0YXJ0QnRuQmcsIHRoaXMuc3RhcnRCdG5UZXh0LCB0aGlzLnN0YXJ0QnRuSGl0XSk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuSGl0Lm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IHRoaXMuc3RhcnRCdG5Db250YWluZXIsIHNjYWxlOiAxLjA1LCBkdXJhdGlvbjogMTAwIH0pO1xuICAgIH0pO1xuICAgIHRoaXMuc3RhcnRCdG5IaXQub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiB0aGlzLnN0YXJ0QnRuQ29udGFpbmVyLCBzY2FsZTogMS4wLCBkdXJhdGlvbjogMTAwIH0pO1xuICAgIH0pO1xuICAgIHRoaXMuc3RhcnRCdG5IaXQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy50cmlnZ2VyU3RhcnQoKTtcbiAgICB9KTtcblxuICAgIC8vIDcuIExpZmV0aW1lIHN0YXRzIGxpbmUgKHNob3duIGlmIHBsYXllZCBhdCBsZWFzdCBvbmNlKVxuICAgIGNvbnN0IHN0YXRzID0gZ2V0Q2FjaGVkU3RhdHMoKTtcbiAgICBjb25zdCBzdGF0c0xhYmVsID1cbiAgICAgIHN0YXRzLmdhbWVzUGxheWVkID4gMFxuICAgICAgICA/IGBcdTMwNTNcdTMwOENcdTMwN0VcdTMwNjdcdTMwNkVcdTMwNERcdTMwOERcdTMwNEZcdUZGMUEke3N0YXRzLmdhbWVzUGxheWVkfVx1NjIyNiAke3N0YXRzLndpbnN9XHU1MkREXHVGRjA4XHU2NzAwXHU5QUQ4ICR7c3RhdHMuYmVzdFJhbmsgPz8gJy0nfVx1NEY0RFx1RkYwOWBcbiAgICAgICAgOiAnNFx1NEVCQVx1NUJGRVx1NjIyNiBcdTMwRkIgXHU4MUVBXHU1MjA2XHU0RUU1XHU1OTE2XHUzMDZGQ1BVXHVGRjAxJztcbiAgICB0aGlzLnN0YXRzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBzdGF0c0xhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjU1LCAyNDgsIDIzNiwgMC44MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDEyLCB5OiA0IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgLy8gOC4gVG9wLXJpZ2h0IGF1ZGlvIG11dGUgYnV0dG9uXG4gICAgdGhpcy5tdXRlQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIHRoaXMubXV0ZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLm11dGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIGdhbWVBdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3IFx1MzBBQVx1MzBENScgOiAnXHVEODNEXHVERDBBIFx1MzA0QVx1MzA2OCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29uc3QgbXV0ZVpvbmUgPSB0aGlzLmFkZC56b25lKDAsIDAsIDk2LCA0NCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMubXV0ZUNvbnRhaW5lci5hZGQoW3RoaXMubXV0ZUJnLCB0aGlzLm11dGVUZXh0LCBtdXRlWm9uZV0pO1xuICAgIG11dGVab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5tdXRlVGV4dC5zZXRUZXh0KG11dGVkID8gJ1x1RDgzRFx1REQwNyBcdTMwQUFcdTMwRDUnIDogJ1x1RDgzRFx1REQwQSBcdTMwNEFcdTMwNjgnKTtcbiAgICAgIGlmICghbXV0ZWQpIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgY29udHJvbHNcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1MRUZUJywgKCkgPT4gdGhpcy5jeWNsZVNlbGVjdGlvbigtMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUEnLCAoKSA9PiB0aGlzLmN5Y2xlU2VsZWN0aW9uKC0xKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tUklHSFQnLCAoKSA9PiB0aGlzLmN5Y2xlU2VsZWN0aW9uKDEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1EJywgKCkgPT4gdGhpcy5jeWNsZVNlbGVjdGlvbigxKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tRU5URVInLCAoKSA9PiB0aGlzLnRyaWdnZXJTdGFydCgpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1TUEFDRScsICgpID0+IHRoaXMudHJpZ2dlclN0YXJ0KCkpO1xuXG4gICAgLy8gRmlyc3QgcG9pbnRlciB1bmxvY2sgZm9yIEJHTVxuICAgIHRoaXMuaW5wdXQub25jZSgncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB9KTtcblxuICAgIC8vIExheW91dCAmIHJlc2l6ZSBoYW5kbGluZ1xuICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVmcmVzaFNlbGVjdGlvblZpc3VhbHMoKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gIH1cblxuICB1cGRhdGUoKTogdm9pZCB7XG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0IG9uIHRpdGxlIHNjcmVlblxuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHNbMF07XG4gICAgaWYgKHBhZCkge1xuICAgICAgY29uc3QgYXhpc1ggPSBwYWQuYXhlc1swXSA/PyAwO1xuICAgICAgY29uc3QgZHBhZExlZnQgPSBwYWQuYnV0dG9uc1sxNF0/LnByZXNzZWQ7XG4gICAgICBjb25zdCBkcGFkUmlnaHQgPSBwYWQuYnV0dG9uc1sxNV0/LnByZXNzZWQ7XG4gICAgICBjb25zdCBkaXIgPSBheGlzWCA8IC0wLjUgfHwgZHBhZExlZnQgPyAtMSA6IGF4aXNYID4gMC41IHx8IGRwYWRSaWdodCA/IDEgOiAwO1xuICAgICAgaWYgKGRpciAhPT0gMCAmJiBkaXIgIT09IHRoaXMubGFzdEdhbWVwYWREaXIpIHtcbiAgICAgICAgdGhpcy5jeWNsZVNlbGVjdGlvbihkaXIpO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0R2FtZXBhZERpciA9IGRpcjtcblxuICAgICAgY29uc3QgY29uZmlybSA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbOV0/LnByZXNzZWQpO1xuICAgICAgaWYgKGNvbmZpcm0gJiYgIXRoaXMubGFzdEdhbWVwYWRDb25maXJtKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlclN0YXJ0KCk7XG4gICAgICB9XG4gICAgICB0aGlzLmxhc3RHYW1lcGFkQ29uZmlybSA9IGNvbmZpcm07XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjeWNsZVNlbGVjdGlvbihkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3QgaWR4ID0gQU5JTUFMX0xJU1QuaW5kZXhPZih0aGlzLnNlbGVjdGVkQW5pbWFsKTtcbiAgICBjb25zdCBuZXh0SWR4ID0gKGlkeCArIGRlbHRhICsgQU5JTUFMX0xJU1QubGVuZ3RoKSAlIEFOSU1BTF9MSVNULmxlbmd0aDtcbiAgICB0aGlzLnNlbGVjdENoYXJhY3RlcihBTklNQUxfTElTVFtuZXh0SWR4XSk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2hhcmFjdGVyKGlkOiBBbmltYWxJZCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRBbmltYWwgPSBpZDtcbiAgICBnYW1lQXVkaW8ucGxheVNmeCgndGljaycpO1xuICAgIHRoaXMucmVmcmVzaFNlbGVjdGlvblZpc3VhbHMoKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclN0YXJ0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXJ0aW5nKSByZXR1cm47XG4gICAgdGhpcy5zdGFydGluZyA9IHRydWU7XG4gICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5zdGFydEJ0bkNvbnRhaW5lcixcbiAgICAgIHNjYWxlOiAwLjk0LFxuICAgICAgZHVyYXRpb246IDgwLFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5zdGFydCgnR2FtZVNjZW5lJywgeyBzZWxlY3RlZEFuaW1hbDogdGhpcy5zZWxlY3RlZEFuaW1hbCB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dFNjZW5lKHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY29tcGFjdCA9IGggPCA0NjAgfHwgdyA8IDY0MDtcblxuICAgIC8vIENvdmVyLWZpdCBiYWNrZ3JvdW5kXG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHcgLyAyMDQ4LCBoIC8gMTAyNCk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMikuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICAvLyBEZWNvcmF0aXZlIGNvcm5lciBjYXJkc1xuICAgIGNvbnN0IGRlY29yU2NhbGUgPSBjb21wYWN0ID8gMC4yOCA6IDAuNDI7XG4gICAgY29uc3QgZGVjb3JDb29yZHMgPSBbXG4gICAgICB7IHg6IHcgKiAwLjA4LCB5OiBoICogMC4yMiwgYTogLTE0IH0sXG4gICAgICB7IHg6IHcgKiAwLjkyLCB5OiBoICogMC4yNCwgYTogMTUgfSxcbiAgICAgIHsgeDogdyAqIDAuMDksIHk6IGggKiAwLjgwLCBhOiAxMiB9LFxuICAgICAgeyB4OiB3ICogMC45MSwgeTogaCAqIDAuNzgsIGE6IC0xMiB9LFxuICAgIF07XG4gICAgdGhpcy5kZWNvckNhcmRzLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgIGMuc2V0UG9zaXRpb24oZGVjb3JDb29yZHNbaV0ueCwgZGVjb3JDb29yZHNbaV0ueSlcbiAgICAgICAgLnNldFNjYWxlKGRlY29yU2NhbGUpXG4gICAgICAgIC5zZXRBbmdsZShkZWNvckNvb3Jkc1tpXS5hKVxuICAgICAgICAuc2V0VmlzaWJsZSh3ID49IDYyMCk7XG4gICAgfSk7XG5cbiAgICAvLyBUaXRsZSByaWJib25cbiAgICBjb25zdCB0aXRsZVkgPSBjb21wYWN0ID8gaCAqIDAuMTQgOiBoICogMC4xNTtcbiAgICB0aGlzLnRpdGxlQ29udGFpbmVyLnNldFBvc2l0aW9uKHcgLyAyLCB0aXRsZVkpO1xuICAgIGNvbnN0IHRpdGxlRm9udFNpemUgPSBjb21wYWN0ID8gMjggOiBNYXRoLm1pbig0NCwgTWF0aC5mbG9vcih3ICogMC4wNDIpKTtcbiAgICBjb25zdCBzdWJGb250U2l6ZSA9IGNvbXBhY3QgPyAxMyA6IDE2O1xuICAgIHRoaXMudGl0bGVUZXh0LnNldEZvbnRTaXplKHRpdGxlRm9udFNpemUpLnNldFkoY29tcGFjdCA/IC04IDogLTEyKTtcbiAgICB0aGlzLnN1YnRpdGxlVGV4dC5zZXRGb250U2l6ZShzdWJGb250U2l6ZSkuc2V0WShjb21wYWN0ID8gMTggOiAyNik7XG5cbiAgICBjb25zdCByaWJib25XID0gTWF0aC5taW4odyAtIDM2LCBjb21wYWN0ID8gMzcwIDogNTIwKTtcbiAgICBjb25zdCByaWJib25IID0gY29tcGFjdCA/IDY4IDogOTY7XG4gICAgdGhpcy50aXRsZVJpYmJvbi5jbGVhcigpO1xuICAgIHRoaXMudGl0bGVSaWJib24uZmlsbFN0eWxlKDB4NGUzNjI5LCAwLjE2KTtcbiAgICB0aGlzLnRpdGxlUmliYm9uLmZpbGxSb3VuZGVkUmVjdCgtcmliYm9uVyAvIDIgKyA0LCAtcmliYm9uSCAvIDIgKyA1LCByaWJib25XLCByaWJib25ILCAyNCk7XG4gICAgdGhpcy50aXRsZVJpYmJvbi5maWxsU3R5bGUoUEFMRVRURS5jcmVhbSwgMC45Nik7XG4gICAgdGhpcy50aXRsZVJpYmJvbi5maWxsUm91bmRlZFJlY3QoLXJpYmJvblcgLyAyLCAtcmliYm9uSCAvIDIsIHJpYmJvblcsIHJpYmJvbkgsIDI0KTtcbiAgICB0aGlzLnRpdGxlUmliYm9uLmxpbmVTdHlsZSgzLjUsIFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgIHRoaXMudGl0bGVSaWJib24uc3Ryb2tlUm91bmRlZFJlY3QoLXJpYmJvblcgLyAyLCAtcmliYm9uSCAvIDIsIHJpYmJvblcsIHJpYmJvbkgsIDI0KTtcblxuICAgIC8vIFByb21wdCBsYWJlbFxuICAgIGNvbnN0IHByb21wdFkgPSBjb21wYWN0ID8gaCAqIDAuMzAgOiBoICogMC4zMDtcbiAgICB0aGlzLnByb21wdFRleHQuc2V0UG9zaXRpb24odyAvIDIsIHByb21wdFkpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAxNCA6IDE4KTtcblxuICAgIC8vIDQgQ2hhcmFjdGVyIGNhcmRzXG4gICAgY29uc3QgZ2FwID0gY29tcGFjdCA/IDEwIDogMTg7XG4gICAgY29uc3QgbWF4VG90YWxXID0gTWF0aC5taW4odyAtIDI4LCBjb21wYWN0ID8gNjgwIDogNzYwKTtcbiAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKGNvbXBhY3QgPyAxMzAgOiAxNjQsIChtYXhUb3RhbFcgLSBnYXAgKiAzKSAvIDQpO1xuICAgIGNvbnN0IGNhcmRIID0gY29tcGFjdCA/IE1hdGgubWluKDE0OCwgaCAqIDAuMzcpIDogTWF0aC5taW4oMjA1LCBoICogMC4zMik7XG4gICAgY29uc3QgY2FyZHNZID0gY29tcGFjdCA/IGggKiAwLjU0IDogaCAqIDAuNTM7XG4gICAgY29uc3Qgc3RhcnRYID0gdyAvIDIgLSAoKGNhcmRXICogNCArIGdhcCAqIDMpIC8gMikgKyBjYXJkVyAvIDI7XG5cbiAgICB0aGlzLmNoYXJDYXJkcy5mb3JFYWNoKChjYXJkLCBpKSA9PiB7XG4gICAgICBjYXJkLmNhcmRXID0gY2FyZFc7XG4gICAgICBjYXJkLmNhcmRIID0gY2FyZEg7XG4gICAgICBjYXJkLmNvbnRhaW5lci5zZXRQb3NpdGlvbihzdGFydFggKyBpICogKGNhcmRXICsgZ2FwKSwgY2FyZHNZKTtcblxuICAgICAgY29uc3QgbWV0YSA9IEFOSU1BTFNbY2FyZC5pZF07XG4gICAgICBjb25zdCB0YXJnZXRQb3J0cmFpdEggPSBjYXJkSCAqIDAuNTY7XG4gICAgICBjb25zdCBwU2NhbGUgPSB0YXJnZXRQb3J0cmFpdEggLyBtZXRhLm9wYXF1ZUhlaWdodFB4O1xuICAgICAgY2FyZC5wb3J0cmFpdC5zZXRQb3NpdGlvbigwLCBjYXJkSCAqIDAuMTQpLnNldFNjYWxlKHBTY2FsZSk7XG5cbiAgICAgIGNhcmQubmFtZVRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKDAsIGNhcmRIICogMC4yNylcbiAgICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAxNSA6IDIwKTtcbiAgICAgIGNhcmQuc3BlY2llc1RleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKDAsIGNhcmRIICogMC40MClcbiAgICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAxMSA6IDEzKTtcbiAgICAgIGNhcmQuY2hlY2tCYWRnZVxuICAgICAgICAuc2V0UG9zaXRpb24oMCwgLWNhcmRIIC8gMiArIDIpXG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gMTEgOiAxMik7XG5cbiAgICAgIC8vIEludGVyYWN0aXZlIGhpdCBhcmVhIG9uIGNvbnRhaW5lclxuICAgICAgY2FyZC5jb250YWluZXIucmVtb3ZlSW50ZXJhY3RpdmUoKTtcbiAgICAgIGNhcmQuY29udGFpbmVyLnNldEludGVyYWN0aXZlKFxuICAgICAgICBuZXcgUGhhc2VyLkdlb20uUmVjdGFuZ2xlKC1jYXJkVyAvIDIsIC1jYXJkSCAvIDIsIGNhcmRXLCBjYXJkSCksXG4gICAgICAgIFBoYXNlci5HZW9tLlJlY3RhbmdsZS5Db250YWlucyxcbiAgICAgICk7XG4gICAgICBjYXJkLmNvbnRhaW5lci5yZW1vdmVBbGxMaXN0ZW5lcnMoJ3BvaW50ZXJkb3duJyk7XG4gICAgICBjYXJkLmNvbnRhaW5lci5yZW1vdmVBbGxMaXN0ZW5lcnMoJ3BvaW50ZXJvdmVyJyk7XG4gICAgICBjYXJkLmNvbnRhaW5lci5yZW1vdmVBbGxMaXN0ZW5lcnMoJ3BvaW50ZXJvdXQnKTtcbiAgICAgIGNhcmQuY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2VsZWN0Q2hhcmFjdGVyKGNhcmQuaWQpO1xuICAgICAgfSk7XG4gICAgICBjYXJkLmNvbnRhaW5lci5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNlbGVjdGVkQW5pbWFsICE9PSBjYXJkLmlkKSB7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY2FyZC5jb250YWluZXIsIHNjYWxlOiAxLjAzLCBkdXJhdGlvbjogOTAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgY2FyZC5jb250YWluZXIub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNlbGVjdGVkQW5pbWFsICE9PSBjYXJkLmlkKSB7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY2FyZC5jb250YWluZXIsIHNjYWxlOiAxLjAsIGR1cmF0aW9uOiA5MCB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBTdGFydCBidXR0b25cbiAgICBjb25zdCBidG5XID0gY29tcGFjdCA/IDIyMCA6IDI3MDtcbiAgICBjb25zdCBidG5IID0gY29tcGFjdCA/IDQ4IDogNjA7XG4gICAgY29uc3QgYnRuWSA9IGNvbXBhY3QgPyBoICogMC44MiA6IGggKiAwLjc5O1xuICAgIHRoaXMuc3RhcnRCdG5Db250YWluZXIuc2V0UG9zaXRpb24odyAvIDIsIGJ0blkpO1xuICAgIHRoaXMuc3RhcnRCdG5UZXh0LnNldEZvbnRTaXplKGNvbXBhY3QgPyAyMCA6IDI0KTtcbiAgICB0aGlzLnN0YXJ0QnRuSGl0LnNldFNpemUoYnRuVywgYnRuSCk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuQmcuY2xlYXIoKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcuZmlsbFN0eWxlKDB4N2EzYjJlLCAwLjM1KTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcuZmlsbFJvdW5kZWRSZWN0KC1idG5XIC8gMiwgLWJ0bkggLyAyICsgNSwgYnRuVywgYnRuSCwgMjgpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5maWxsU3R5bGUoUEFMRVRURS5jb3JhbCwgMSk7XG4gICAgdGhpcy5zdGFydEJ0bkJnLmZpbGxSb3VuZGVkUmVjdCgtYnRuVyAvIDIsIC1idG5IIC8gMiwgYnRuVywgYnRuSCwgMjgpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5saW5lU3R5bGUoMy41LCBQQUxFVFRFLmJyb3duSW5rLCAxKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcuc3Ryb2tlUm91bmRlZFJlY3QoLWJ0blcgLyAyLCAtYnRuSCAvIDIsIGJ0blcsIGJ0bkgsIDI4KTtcblxuICAgIC8vIFN0YXRzIGNhcHRpb25cbiAgICB0aGlzLnN0YXRzVGV4dC5zZXRQb3NpdGlvbih3IC8gMiwgY29tcGFjdCA/IGggKiAwLjk0IDogaCAqIDAuOTEpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAxMiA6IDE0KTtcblxuICAgIC8vIE11dGUgYnV0dG9uICh0b3AtcmlnaHQsIHNhZmUgbWFyZ2luKVxuICAgIHRoaXMubXV0ZUNvbnRhaW5lci5zZXRQb3NpdGlvbih3IC0gNjQsIDM0KTtcbiAgICB0aGlzLm11dGVCZy5jbGVhcigpO1xuICAgIHRoaXMubXV0ZUJnLmZpbGxTdHlsZShQQUxFVFRFLmNyZWFtLCAwLjk0KTtcbiAgICB0aGlzLm11dGVCZy5maWxsUm91bmRlZFJlY3QoLTQ4LCAtMjIsIDk2LCA0NCwgMTYpO1xuICAgIHRoaXMubXV0ZUJnLmxpbmVTdHlsZSgyLjUsIFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgIHRoaXMubXV0ZUJnLnN0cm9rZVJvdW5kZWRSZWN0KC00OCwgLTIyLCA5NiwgNDQsIDE2KTtcblxuICAgIHRoaXMucmVmcmVzaFNlbGVjdGlvblZpc3VhbHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaFNlbGVjdGlvblZpc3VhbHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjYXJkIG9mIHRoaXMuY2hhckNhcmRzKSB7XG4gICAgICBjb25zdCBtZXRhID0gQU5JTUFMU1tjYXJkLmlkXTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBjYXJkLmlkID09PSB0aGlzLnNlbGVjdGVkQW5pbWFsO1xuICAgICAgY29uc3QgeyBjYXJkVywgY2FyZEggfSA9IGNhcmQ7XG5cbiAgICAgIGNhcmQuYmcuY2xlYXIoKTtcbiAgICAgIC8vIERyb3Agc2hhZG93XG4gICAgICBjYXJkLmJnLmZpbGxTdHlsZSgweDRlMzYyOSwgaXNTZWxlY3RlZCA/IDAuMjQgOiAwLjE0KTtcbiAgICAgIGNhcmQuYmcuZmlsbFJvdW5kZWRSZWN0KC1jYXJkVyAvIDIgKyAzLCAtY2FyZEggLyAyICsgNSwgY2FyZFcsIGNhcmRILCAxOCk7XG5cbiAgICAgIC8vIENhcmQgYm9keVxuICAgICAgY2FyZC5iZy5maWxsU3R5bGUoaXNTZWxlY3RlZCA/IDB4ZmZmZGY3IDogUEFMRVRURS5wYXJjaG1lbnQsIDAuOTYpO1xuICAgICAgY2FyZC5iZy5maWxsUm91bmRlZFJlY3QoLWNhcmRXIC8gMiwgLWNhcmRIIC8gMiwgY2FyZFcsIGNhcmRILCAxOCk7XG5cbiAgICAgIC8vIEJvcmRlclxuICAgICAgY2FyZC5iZy5saW5lU3R5bGUoaXNTZWxlY3RlZCA/IDQuNSA6IDIuNSwgaXNTZWxlY3RlZCA/IG1ldGEuYWNjZW50Q29sb3IgOiBQQUxFVFRFLmJyb3duSW5rLCAxKTtcbiAgICAgIGNhcmQuYmcuc3Ryb2tlUm91bmRlZFJlY3QoLWNhcmRXIC8gMiwgLWNhcmRIIC8gMiwgY2FyZFcsIGNhcmRILCAxOCk7XG5cbiAgICAgIGNhcmQucG9ydHJhaXQuc2V0RnJhbWUoaXNTZWxlY3RlZCA/IDMgOiAwKTtcbiAgICAgIGNhcmQuY2hlY2tCYWRnZS5zZXRWaXNpYmxlKGlzU2VsZWN0ZWQpO1xuICAgICAgY2FyZC5jb250YWluZXIuc2V0U2NhbGUoaXNTZWxlY3RlZCA/IDEuMDUgOiAxLjApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1dpbmRvd0dhbWUoKTogdm9pZCB7XG4gICAgaWYgKCF3aW5kb3cuZ2FtZSkgcmV0dXJuO1xuICAgIGNvbnN0IG1ldGEgPSBBTklNQUxTW3RoaXMuc2VsZWN0ZWRBbmltYWxdO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlID0ge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBsaXZlczogMSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBhbmltYWxJZDogdGhpcy5zZWxlY3RlZEFuaW1hbCxcbiAgICAgICAgbmFtZTogbWV0YS5uYW1lLFxuICAgICAgICBoYW5kQ291bnQ6IDAsXG4gICAgICAgIGhhc0pva2VyOiBmYWxzZSxcbiAgICAgICAgZmluaXNoZWRSYW5rOiBudWxsLFxuICAgICAgfSxcbiAgICAgIGN1cnJlbnRUdXJuOiAwLFxuICAgICAgdHVybkNvdW50OiAwLFxuICAgICAgYWN0aXZlUGxheWVyczogNCxcbiAgICAgIHBoYXNlOiAndGl0bGUnLFxuICAgICAgbXV0ZWQ6IGdhbWVBdWRpby5pc011dGVkKCksXG4gICAgfTtcbiAgICB3aW5kb3cuZ2FtZS5zZWxlY3RDaGFyYWN0ZXIgPSAoaWQ6IEFuaW1hbElkKSA9PiB0aGlzLnNlbGVjdENoYXJhY3RlcihpZCk7XG4gICAgd2luZG93LmdhbWUuc3RhcnRHYW1lID0gKCkgPT4gdGhpcy50cmlnZ2VyU3RhcnQoKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUNFWixNQUFNLGNBQ1g7QUFFSyxNQUFNLFVBQVU7QUFBQSxJQUNyQixRQUFRO0FBQUEsSUFDUixPQUFPO0FBQUEsSUFDUCxVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFDWCxjQUFjO0FBQUEsSUFDZCxVQUFVO0FBQUEsSUFDVixhQUFhO0FBQUEsSUFDYixXQUFXO0FBQUEsSUFDWCxjQUFjO0FBQUEsSUFDZCxNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxVQUFVO0FBQUEsSUFDVixPQUFPO0FBQUEsSUFDUCxVQUFVO0FBQUEsSUFDVixZQUFZO0FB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UUFBTztBQUFBLElBQ2IsUUFBUTtBQUFBLElBQ1IsaUJBQWlCLFFBQVE7QUFBQSxJQUN6QixPQUFPO0FBQUEsTUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLE1BQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDekIsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxJQUNqQjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsY0FBYztBQUFBLE1BQ2QsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBLE9BQU8sQ0FBQyxXQUFXLFlBQVksU0FBUztBQUFBLEVBQzFDO0FBRUEsTUFBTSxPQUFPLElBQUksZUFBQUEsUUFBTyxLQUFLLE1BQU07QUFHbkMsT0FBSyxPQUFPLEtBQUssU0FBUyxNQUFNO0FBQzlCLFVBQU0sU0FBUyxLQUFLO0FBQ3BCLFFBQUksUUFBUTtBQUNWLGFBQU8saUJBQWlCLG9CQUFvQixDQUFDLE9BQU87QUFDbEQsV0FBRyxlQUFlO0FBQUEsTUFDcEIsQ0FBQztBQUFBLElBQ0g7QUFBQSxFQUNGLENBQUM7QUFHRCxTQUFPLE9BQU87QUFBQSxJQUNaLE9BQU87QUFBQSxNQUNMLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxRQUNOLFVBQVU7QUFBQSxRQUNWLE1BQU07QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLFVBQVU7QUFBQSxRQUNWLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsYUFBYTtBQUFBLE1BQ2IsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLElBQ1Q7QUFBQSxJQUNBLElBQUksU0FBaUI7QUFDbkIsWUFBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxZQUFNLEtBQUssTUFBTztBQUNsQixVQUFJLE1BQU0sWUFBWSxJQUFJO0FBQzFCLGVBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGVBQU87QUFDUCxhQUFLLEtBQUssS0FBSyxFQUFFO0FBQUEsTUFDbkI7QUFBQSxJQUNGO0FBQUEsSUFDQSxRQUFRO0FBQ04sV0FBSyxLQUFLLE1BQU07QUFBQSxJQUNsQjtBQUFBLElBQ0EsU0FBUztBQUNQLFdBQUssS0FBSyxLQUFLO0FBQUEsSUFDakI7QUFBQSxFQUNGOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
