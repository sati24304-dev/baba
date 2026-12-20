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

  // ../tmp/pf-build-phaser-shim-VuLr17/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-VuLr17/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());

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
    fanfare: "assets/audio/sfx_fanfare.wav"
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
  var import_phaser2 = __toESM(require_phaser_global_shim());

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
  var GameScene = class extends import_phaser2.default.Scene {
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
      });
      this.syncWindowGame();
      this.startMatchSequence();
    }
    update(_time, delta) {
      if (this.isShuttingDown) return;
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
      const cardScaleHuman = import_phaser2.default.Math.Clamp(minDim / 720 * 0.56, 0.33, 0.6);
      const cardScaleCpu = import_phaser2.default.Math.Clamp(minDim / 720 * 0.39, 0.24, 0.43);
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
    }
    redrawSeatBadge(seat) {
      const cfg = this.layout.seats[seat];
      const vis = this.seatVisuals[seat];
      const p = this.players[seat];
      const meta = ANIMALS[p.animalId];
      const isTurn = this.currentTurn === seat && this.phase !== "gameover";
      const isTarget = this.phase === "waiting_human_draw" && this.drawTargetSeat === seat;
      vis.turnGlow.clear();
      if (isTurn || isTarget) {
        vis.turnGlow.fillStyle(isTarget ? PALETTE.coral : PALETTE.honey, 0.38);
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
        this.currentTurn = this.players[0].finishedRank === null ? 0 : getNextActiveSeat(this.players, 0) ?? 0;
        this.beginTurn(this.currentTurn);
      });
    }
    addToDiscardPile(card) {
      const idx = this.discardSprites.length;
      const jitterX = (idx % 5 - 2) * 4;
      const jitterY = (idx * 3 % 5 - 2) * 3;
      const sp = this.add.image(this.layout.centerX + jitterX, this.layout.centerY + jitterY, CARD_SHEET_KEY, card.textureKey).setScale(this.layout.cardScaleCpu).setAngle(import_phaser2.default.Math.Between(-16, 16)).setDepth(10 + Math.min(idx, 14));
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
            new import_phaser2.default.Geom.Rectangle(CARD_RECT.x - 10, CARD_RECT.y - 6, CARD_RECT.w + 20, CARD_RECT.h + 12),
            import_phaser2.default.Geom.Rectangle.Contains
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
            new import_phaser2.default.Geom.Rectangle(CARD_RECT.x, CARD_RECT.y, CARD_RECT.w, CARD_RECT.h),
            import_phaser2.default.Geom.Rectangle.Contains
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
      if (this.phase === "dealing" || this.phase === "animating" || this.phase === "gameover") {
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
  var import_phaser3 = __toESM(require_phaser_global_shim());
  var TitleScene = class extends import_phaser3.default.Scene {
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
          new import_phaser3.default.Geom.Rectangle(-cardW / 2, -cardH / 2, cardW, cardH),
          import_phaser3.default.Geom.Rectangle.Contains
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
    type: import_phaser4.default.AUTO,
    parent: "game-container",
    backgroundColor: PALETTE.woodBg,
    scale: {
      mode: import_phaser4.default.Scale.RESIZE,
      autoCenter: import_phaser4.default.Scale.NO_CENTER,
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
  var game = new import_phaser4.default.Game(config);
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVZ1THIxNy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vc3JjL3NjZW5lcy9Cb290U2NlbmUudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvY2FyZFRleHR1cmVzLnRzIiwgIi4uL3NyYy9zdG9yYWdlLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2FtZVNjZW5lLnRzIiwgIi4uL3NyYy9kZWNrLnRzIiwgIi4uL3NyYy9zY2VuZXMvVGl0bGVTY2VuZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQQUxFVFRFIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgQm9vdFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQm9vdFNjZW5lJztcbmltcG9ydCB7IEdhbWVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0dhbWVTY2VuZSc7XG5pbXBvcnQgeyBUaXRsZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVGl0bGVTY2VuZSc7XG5cbmNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgdHlwZTogUGhhc2VyLkFVVE8sXG4gIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgYmFja2dyb3VuZENvbG9yOiBQQUxFVFRFLndvb2RCZyxcbiAgc2NhbGU6IHtcbiAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICB9LFxuICByZW5kZXI6IHtcbiAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIG1heFRleHR1cmVzOiAxLFxuICB9LFxuICBzY2VuZTogW0Jvb3RTY2VuZSwgVGl0bGVTY2VuZSwgR2FtZVNjZW5lXSxcbn07XG5cbmNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcblxuLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG5nYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gIGlmIChjYW52YXMpIHtcbiAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChldikgPT4ge1xuICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfVxufSk7XG5cbi8vIEV4cG9zZSB0eXBlZCBkZXRlcm1pbmlzdGljIGRlYnVnL3BsYXl0ZXN0IGhhbmRsZSBvbiB3aW5kb3cuZ2FtZVxud2luZG93LmdhbWUgPSB7XG4gIHN0YXRlOiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHNjb3JlOiAwLFxuICAgIGxpdmVzOiAxLFxuICAgIHBsYXllcjoge1xuICAgICAgYW5pbWFsSWQ6ICdyYWJiaXQnLFxuICAgICAgbmFtZTogJ1x1MzA0Nlx1MzA1NVx1MzA3RicsXG4gICAgICBoYW5kQ291bnQ6IDAsXG4gICAgICBoYXNKb2tlcjogZmFsc2UsXG4gICAgICBmaW5pc2hlZFJhbms6IG51bGwsXG4gICAgfSxcbiAgICBjdXJyZW50VHVybjogMCxcbiAgICB0dXJuQ291bnQ6IDAsXG4gICAgYWN0aXZlUGxheWVyczogNCxcbiAgICBwaGFzZTogJ2Jvb3QnLFxuICAgIG11dGVkOiBmYWxzZSxcbiAgfSxcbiAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICBjb25zdCBkdCA9IDEwMDAgLyA2MDtcbiAgICBsZXQgbm93ID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICBub3cgKz0gZHQ7XG4gICAgICBnYW1lLnN0ZXAobm93LCBkdCk7XG4gICAgfVxuICB9LFxuICBwYXVzZSgpIHtcbiAgICBnYW1lLmxvb3Auc2xlZXAoKTtcbiAgfSxcbiAgcmVzdW1lKCkge1xuICAgIGdhbWUubG9vcC53YWtlKCk7XG4gIH0sXG59O1xuIiwgImltcG9ydCB0eXBlIHsgQW5pbWFsQ2hhcmFjdGVyTWV0YSwgQW5pbWFsSWQsIENhcmRTcGVjaWVzTWV0YSwgQ2FyZFN1aXRNZXRhLCBTYXZlU3RhdHMgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEZPTlRfRkFNSUxZID1cbiAgJ1wiSGlyYWdpbm8gTWFydSBHb3RoaWMgUHJvTlwiLCBcIll1IEdvdGhpY1wiLCBcIk1laXJ5b1wiLCBcIlJvdW5kZWQgTXBsdXMgMWNcIiwgc2Fucy1zZXJpZic7XG5cbmV4cG9ydCBjb25zdCBQQUxFVFRFID0ge1xuICB3b29kQmc6IDB4ZDhiNjhjLFxuICBjcmVhbTogMHhmZmY4ZWMsXG4gIGNyZWFtSGV4OiAnI2ZmZjhlYycsXG4gIHBhcmNobWVudDogMHhmN2ViZDUsXG4gIHBhcmNobWVudEhleDogJyNmN2ViZDUnLFxuICBicm93bkluazogMHg0ZTM2MjksXG4gIGJyb3duSW5rSGV4OiAnIzRlMzYyOScsXG4gIHNvZnRCcm93bjogMHg3YzVhNDQsXG4gIHNvZnRCcm93bkhleDogJyM3YzVhNDQnLFxuICBzYWdlOiAweDg5YWE4NCxcbiAgc2FnZUhleDogJyM4OWFhODQnLFxuICBzYWdlRGFyazogMHg1YzdkNTgsXG4gIGNvcmFsOiAweGU2ODQ2ZSxcbiAgY29yYWxIZXg6ICcjZTY4NDZlJyxcbiAgY29yYWxIb3ZlcjogMHhmMDk2ODEsXG4gIGhvbmV5OiAweGU4YjU1ZCxcbiAgaG9uZXlIZXg6ICcjZThiNTVkJyxcbiAgbGF2ZW5kZXI6IDB4OGU2ZmI4LFxuICBsYXZlbmRlckhleDogJyM4ZTZmYjgnLFxuICBzd2VhdEJsdWU6IDB4N2NjNmY1LFxufTtcblxuZXhwb3J0IGNvbnN0IEFOSU1BTFM6IFJlY29yZDxBbmltYWxJZCwgQW5pbWFsQ2hhcmFjdGVyTWV0YT4gPSB7XG4gIHJhYmJpdDoge1xuICAgIGlkOiAncmFiYml0JyxcbiAgICBuYW1lOiAnXHUzMDQ2XHUzMDU1XHUzMDdGJyxcbiAgICBzcGVjaWVzOiAnXHUzMEE2XHUzMEI1XHUzMEFFJyxcbiAgICBzcHJpdGVLZXk6ICdjaGFyX3JhYmJpdCcsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2NoYXJfcmFiYml0XzR4MS5wbmcnLFxuICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIG9wYXF1ZUhlaWdodFB4OiAyNDcsXG4gICAgYWNjZW50Q29sb3I6IDB4ZTg4Yjg0LFxuICAgIGFjY2VudEhleDogJyNlODhiODQnLFxuICAgIGJnVGludEhleDogJyNmZmYwZWQnLFxuICAgIHRhZ2xpbmU6ICdcdTMwODRcdTMwNTVcdTMwNTdcdTMwNDRcdTY4RUVcdTMwNkVcdTMwNDZcdTMwNTVcdTMwNEUnLFxuICB9LFxuICBiZWFyOiB7XG4gICAgaWQ6ICdiZWFyJyxcbiAgICBuYW1lOiAnXHUzMDRGXHUzMDdFXHU1NDA5JyxcbiAgICBzcGVjaWVzOiAnXHUzMEFGXHUzMERFJyxcbiAgICBzcHJpdGVLZXk6ICdjaGFyX2JlYXInLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9jaGFyX2JlYXJfNHgxLnBuZycsXG4gICAgZnJhbWVXaWR0aDogMjU2LFxuICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgb3BhcXVlSGVpZ2h0UHg6IDI0NCxcbiAgICBhY2NlbnRDb2xvcjogMHg3Y2E2NzgsXG4gICAgYWNjZW50SGV4OiAnIzdjYTY3OCcsXG4gICAgYmdUaW50SGV4OiAnI2VlZjZlYicsXG4gICAgdGFnbGluZTogJ1x1MzA2RVx1MzA5M1x1MzA3M1x1MzA4QVx1NTI5Qlx1MzA4Mlx1MzA2MScsXG4gIH0sXG4gIGZveDoge1xuICAgIGlkOiAnZm94JyxcbiAgICBuYW1lOiAnXHUzMDUzXHUzMDkzXHUzMDVGJyxcbiAgICBzcGVjaWVzOiAnXHUzMEFEXHUzMEM0XHUzMENEJyxcbiAgICBzcHJpdGVLZXk6ICdjaGFyX2ZveCcsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2NoYXJfZm94XzR4MS5wbmcnLFxuICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIG9wYXF1ZUhlaWdodFB4OiAyNTIsXG4gICAgYWNjZW50Q29sb3I6IDB4ZTU5NzVhLFxuICAgIGFjY2VudEhleDogJyNlNTk3NWEnLFxuICAgIGJnVGludEhleDogJyNmZmY0ZTYnLFxuICAgIHRhZ2xpbmU6ICdcdTMwNjFcdTMwODdcdTMwNjNcdTMwNzRcdTMwOEFcdTdCNTZcdTU4RUInLFxuICB9LFxuICBzcXVpcnJlbDoge1xuICAgIGlkOiAnc3F1aXJyZWwnLFxuICAgIG5hbWU6ICdcdTMwOEFcdTMwNTlcdTMwNTEnLFxuICAgIHNwZWNpZXM6ICdcdTMwRUFcdTMwQjknLFxuICAgIHNwcml0ZUtleTogJ2NoYXJfc3F1aXJyZWwnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9jaGFyX3NxdWlycmVsXzR4MS5wbmcnLFxuICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIG9wYXF1ZUhlaWdodFB4OiAyNDYsXG4gICAgYWNjZW50Q29sb3I6IDB4YzI4YTU5LFxuICAgIGFjY2VudEhleDogJyNjMjhhNTknLFxuICAgIGJnVGludEhleDogJyNmYWYwZTQnLFxuICAgIHRhZ2xpbmU6ICdcdTUxNDNcdTZDMTdcdTMwNDRcdTMwNjNcdTMwNzFcdTMwNDRcdTMwNkVcdTY3MjhcdTc2N0JcdTMwOEEnLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEFOSU1BTF9MSVNUOiBBbmltYWxJZFtdID0gWydyYWJiaXQnLCAnYmVhcicsICdmb3gnLCAnc3F1aXJyZWwnXTtcblxuZXhwb3J0IGNvbnN0IENBUkRfU1VJVFM6IENhcmRTdWl0TWV0YVtdID0gW1xuICB7IGlkOiAnc3BhZGUnLCBzeW1ib2w6ICdcdTI2NjAnLCBjb2xvckhleDogJyMyZjI5MjgnLCBpc1JlZDogZmFsc2UsIGxhYmVsSmE6ICdcdTMwQjlcdTMwREFcdTMwRkNcdTMwQzknIH0sXG4gIHsgaWQ6ICdoZWFydCcsIHN5bWJvbDogJ1x1MjY2NScsIGNvbG9ySGV4OiAnI2Q0M2Y0OCcsIGlzUmVkOiB0cnVlLCBsYWJlbEphOiAnXHUzMENGXHUzMEZDXHUzMEM4JyB9LFxuICB7IGlkOiAnZGlhbW9uZCcsIHN5bWJvbDogJ1x1MjY2NicsIGNvbG9ySGV4OiAnI2Q0M2Y0OCcsIGlzUmVkOiB0cnVlLCBsYWJlbEphOiAnXHUzMEMwXHUzMEE0XHUzMEU0JyB9LFxuICB7IGlkOiAnY2x1YicsIHN5bWJvbDogJ1x1MjY2MycsIGNvbG9ySGV4OiAnIzJmMjkyOCcsIGlzUmVkOiBmYWxzZSwgbGFiZWxKYTogJ1x1MzBBRlx1MzBFOVx1MzBENicgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDQVJEX1NQRUNJRVM6IENhcmRTcGVjaWVzTWV0YVtdID0gW1xuICB7IHJhbms6IDEsIHJhbmtMYWJlbDogJ0EnLCBmcmFtZUluZGV4OiAwLCBuYW1lOiAnXHUzMENGXHUzMEVBXHUzMENEXHUzMEJBXHUzMERGJywgYm9yZGVyQ29sb3I6ICcjYzk5MzZiJywgcGFzdGVsQmc6ICcjZmRmNGViJyB9LFxuICB7IHJhbms6IDIsIHJhbmtMYWJlbDogJzInLCBmcmFtZUluZGV4OiAxLCBuYW1lOiAnXHUzMEQ1XHUzMEFGXHUzMEVEXHUzMEE2JywgYm9yZGVyQ29sb3I6ICcjYTY4MjY1JywgcGFzdGVsQmc6ICcjZjlmMmVhJyB9LFxuICB7IHJhbms6IDMsIHJhbmtMYWJlbDogJzMnLCBmcmFtZUluZGV4OiAyLCBuYW1lOiAnXHUzMEQwXHUzMEYzXHUzMEQzJywgYm9yZGVyQ29sb3I6ICcjZDk5YTZjJywgcGFzdGVsQmc6ICcjZmVmNWVjJyB9LFxuICB7IHJhbms6IDQsIHJhbmtMYWJlbDogJzQnLCBmcmFtZUluZGV4OiAzLCBuYW1lOiAnXHUzMEJGXHUzMENDXHUzMEFEJywgYm9yZGVyQ29sb3I6ICcjOWM3ZDYzJywgcGFzdGVsQmc6ICcjZjZmMGU4JyB9LFxuICB7IHJhbms6IDUsIHJhbmtMYWJlbDogJzUnLCBmcmFtZUluZGV4OiA0LCBuYW1lOiAnXHUzMEFCXHUzMEE4XHUzMEVCJywgYm9yZGVyQ29sb3I6ICcjN2ViMzc2JywgcGFzdGVsQmc6ICcjZWZmOGVkJyB9LFxuICB7IHJhbms6IDYsIHJhbmtMYWJlbDogJzYnLCBmcmFtZUluZGV4OiA1LCBuYW1lOiAnXHUzMEQyXHUzMEU4XHUzMEIzJywgYm9yZGVyQ29sb3I6ICcjZTBiODUzJywgcGFzdGVsQmc6ICcjZmVmYWU4JyB9LFxuICB7IHJhbms6IDcsIHJhbmtMYWJlbDogJzcnLCBmcmFtZUluZGV4OiA2LCBuYW1lOiAnXHUzMERGXHUzMEIxXHUzMENEXHUzMEIzJywgYm9yZGVyQ29sb3I6ICcjZDk4ZjczJywgcGFzdGVsQmc6ICcjZmRmMmVkJyB9LFxuICB7IHJhbms6IDgsIHJhbmtMYWJlbDogJzgnLCBmcmFtZUluZGV4OiA3LCBuYW1lOiAnXHUzMEI3XHUzMEQwXHUzMEE0XHUzMENDJywgYm9yZGVyQ29sb3I6ICcjZDlhMTYyJywgcGFzdGVsQmc6ICcjZmVmNmVhJyB9LFxuICB7IHJhbms6IDksIHJhbmtMYWJlbDogJzknLCBmcmFtZUluZGV4OiA4LCBuYW1lOiAnXHUzMEEyXHUzMEQyXHUzMEVCJywgYm9yZGVyQ29sb3I6ICcjZTBiMDRlJywgcGFzdGVsQmc6ICcjZmVmOGU2JyB9LFxuICB7IHJhbms6IDEwLCByYW5rTGFiZWw6ICcxMCcsIGZyYW1lSW5kZXg6IDksIG5hbWU6ICdcdTMwQjNcdTMwQTJcdTMwRTknLCBib3JkZXJDb2xvcjogJyM4ZTllYTgnLCBwYXN0ZWxCZzogJyNmMWY1ZjcnIH0sXG4gIHsgcmFuazogMTEsIHJhbmtMYWJlbDogJ0onLCBmcmFtZUluZGV4OiAxMCwgbmFtZTogJ1x1MzBBQlx1MzBFRlx1MzBBNlx1MzBCRCcsIGJvcmRlckNvbG9yOiAnI2I1OGQ3MicsIHBhc3RlbEJnOiAnI2Y5ZjJlYycgfSxcbiAgeyByYW5rOiAxMiwgcmFua0xhYmVsOiAnUScsIGZyYW1lSW5kZXg6IDExLCBuYW1lOiAnXHUzMENEXHUzMEJBXHUzMERGJywgYm9yZGVyQ29sb3I6ICcjYjg5Njg0JywgcGFzdGVsQmc6ICcjZmFmM2VmJyB9LFxuICB7IHJhbms6IDEzLCByYW5rTGFiZWw6ICdLJywgZnJhbWVJbmRleDogLTEsIG5hbWU6ICdcdTMwRTlcdTMwQTRcdTMwQUFcdTMwRjMnLCBib3JkZXJDb2xvcjogJyNkOTlhNDUnLCBwYXN0ZWxCZzogJyNmZWY2ZTQnIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9TVEFUUzogU2F2ZVN0YXRzID0ge1xuICBnYW1lc1BsYXllZDogMCxcbiAgd2luczogMCxcbiAgam9rZXJMb3NzZXM6IDAsXG4gIGJlc3RSYW5rOiBudWxsLFxufTtcblxuZXhwb3J0IGNvbnN0IFNUT1JBR0VfS0VZX1NUQVRTID0gJ21vcmlwYWNoaV9zdGF0c192MSc7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgYmFrZUNhcmRUZXh0dXJlcyB9IGZyb20gJy4uL2NhcmRUZXh0dXJlcyc7XG5pbXBvcnQgeyBBTklNQUxfTElTVCwgQU5JTUFMUywgRk9OVF9GQU1JTFksIFBBTEVUVEUgfSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHsgaHlkcmF0ZVN0YXRzIH0gZnJvbSAnLi4vc3RvcmFnZSc7XG5cbmV4cG9ydCBjbGFzcyBCb290U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignQm9vdFNjZW5lJyk7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoUEFMRVRURS53b29kQmcpO1xuXG4gICAgY29uc3QgbG9hZGluZ1RleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQod2lkdGggLyAyLCBoZWlnaHQgLyAyLCAnXHUzMDgyXHUzMDhBXHUzMEQxXHUzMEMxXHUzMEQwXHUzMEQwXHU2MjlDXHUzMDREXFxuXHUzMDU4XHUzMDg1XHUzMDkzXHUzMDczXHUzMDYxXHUzMDg1XHUzMDQ2Li4uJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICcyNnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5sb2FkLm9uKCdjb21wbGV0ZScsICgpID0+IHtcbiAgICAgIGxvYWRpbmdUZXh0LmRlc3Ryb3koKTtcbiAgICB9KTtcblxuICAgIC8vIEJhY2tncm91bmRcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX2ZvcmVzdF90YWJsZScsICdhc3NldHMvYmFja2dyb3VuZHMvZm9yZXN0X3RhYmxlLnBuZycpO1xuXG4gICAgLy8gNCBhbmltYWwgZXhwcmVzc2lvbiBzcHJpdGVzaGVldHMgKDQgZnJhbWVzIGluIDEgcm93OiAwPW5ldXRyYWwsIDE9bmVydm91cywgMj1zaG9ja2VkLCAzPWpveWZ1bClcbiAgICBmb3IgKGNvbnN0IGlkIG9mIEFOSU1BTF9MSVNUKSB7XG4gICAgICBjb25zdCBtZXRhID0gQU5JTUFMU1tpZF07XG4gICAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQobWV0YS5zcHJpdGVLZXksIG1ldGEuc3ByaXRlUGF0aCwge1xuICAgICAgICBmcmFtZVdpZHRoOiBtZXRhLmZyYW1lV2lkdGgsXG4gICAgICAgIGZyYW1lSGVpZ2h0OiBtZXRhLmZyYW1lSGVpZ2h0LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUmF3IGNhcmQgYXJ0IHVzZWQgdG8gYmFrZSBwb3dlci1vZi10d28gY2FyZCB0ZXh0dXJlc1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmF3X2NhcmRfYmFjaycsICdhc3NldHMvc3ByaXRlcy9jYXJkX2JhY2sucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyYXdfY2FyZF9hbmltYWxzJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmRfYW5pbWFsc180eDQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyYXdfY2FyZF9saW9uJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmRfbGlvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Jhd19jYXJkX2pva2VyJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmRfam9rZXIucG5nJyk7XG4gIH1cblxuICBhc3luYyBjcmVhdGUoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYmFrZUNhcmRUZXh0dXJlcyh0aGlzKTtcblxuICAgIC8vIEtpY2sgb2ZmIGF1ZGlvIHByZWxvYWQgYW5kIHBlcnNpc3RlbnQgc3RhdHMgaHlkcmF0aW9uIGluIHBhcmFsbGVsXG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoW2dhbWVBdWRpby5wcmVsb2FkKCkuY2F0Y2goKCkgPT4ge30pLCBoeWRyYXRlU3RhdHMoKV0pO1xuXG4gICAgdGhpcy5zY2VuZS5zdGFydCgnVGl0bGVTY2VuZScpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9mb3Jlc3QubXAzJyxcbiAgZHJhdzogJ2Fzc2V0cy9hdWRpby9zZnhfZHJhdy53YXYnLFxuICB0aWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF90aWNrLndhdicsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICBwYWlyOiAnYXNzZXRzL2F1ZGlvL3NmeF9wYWlyLndhdicsXG4gIHNodWZmbGU6ICdhc3NldHMvYXVkaW8vc2Z4X3NodWZmbGUud2F2JyxcbiAgam9rZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2pva2VyLndhdicsXG4gIGFnYXJpOiAnYXNzZXRzL2F1ZGlvL3NmeF9hZ2FyaS53YXYnLFxuICBmYW5mYXJlOiAnYXNzZXRzL2F1ZGlvL3NmeF9mYW5mYXJlLndhdicsXG59O1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPSAnZHJhdycgfCAndGljaycgfCAnY2xpY2snIHwgJ3BhaXInIHwgJ3NodWZmbGUnIHwgJ2pva2VyJyB8ICdhZ2FyaScgfCAnZmFuZmFyZSc7XG5cbmNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWdyID0gY3JlYXRlQXVkaW8oe1xuICAgIGJnbVZvbHVtZTogMC4zNixcbiAgICBzZnhWb2x1bWU6IDAuNzgsXG4gICAgbXV0ZVN0b3JhZ2VLZXk6ICdtb3JpcGFjaGlfbXV0ZV92MScsXG4gICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0MCxcbiAgfSk7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGR1Y2tUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tZ3IubG9hZChUUkFDS1MpO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IFNmeEtleSwgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyByYXRlPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCBvcHRzKTtcbiAgfVxuXG4gIHBsYXlKb2tlclNob2NrKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIC8vIEJyaWVmbHkgZHVjayBCR00gc28gdGhlIGNvbWljYWwgc2hvY2sgbGFuZHMgd2l0aCBwdW5jaFxuICAgIGlmICghdGhpcy5tZ3IuaXNNdXRlZCgpKSB7XG4gICAgICB0aGlzLm1nci5zZXRCZ21Wb2x1bWUoMC4wOCk7XG4gICAgICBpZiAodGhpcy5kdWNrVGltZXIgIT09IG51bGwpIHtcbiAgICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmR1Y2tUaW1lcik7XG4gICAgICB9XG4gICAgICB0aGlzLmR1Y2tUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy5tZ3Iuc2V0QmdtVm9sdW1lKDAuMzYpO1xuICAgICAgICB0aGlzLmR1Y2tUaW1lciA9IG51bGw7XG4gICAgICB9LCAxMjUwKTtcbiAgICB9XG4gICAgdGhpcy5tZ3IucGxheVNmeCgnam9rZXInLCB7IHZvbHVtZTogMC45NSB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgcmV0dXJuIHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2FtZUF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENBUkRfU1BFQ0lFUywgQ0FSRF9TVUlUUywgRk9OVF9GQU1JTFkgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgdHlwZSB7IENhcmRTdWl0IH0gZnJvbSAnLi90eXBlcyc7XG5cbi8qKlxuICogQWxsIDU0IGNhcmRzIChiYWNrICsgNTIgc3RhbmRhcmQgcGxheWluZyBjYXJkcyArIEpva2VyKSBhcmUgYmFrZWQgaW50byBPTkUgc2luZ2xlXG4gKiAyMDQ4eDIwNDggcG93ZXItb2YtdHdvIENhbnZhc1RleHR1cmUgKCdjYXJkc19zaGVldCcsIDh4OCBncmlkIG9mIDI1NngyNTYgY2VsbHMpLlxuICogVXNpbmcgYSBzaW5nbGUgUE9UIGF0bGFzIGtlZXBzIFdlYkdMIG1pcG1hcHMgY3Jpc3AgYW5kIGd1YXJhbnRlZXMgc2luZ2xlLXRleHR1cmVcbiAqIGJhdGNoaW5nIHdpdGggemVybyBtdWx0aS1DYW52YXNUZXh0dXJlIGRyaXZlciBnbGl0Y2hlcy5cbiAqL1xuZXhwb3J0IGNvbnN0IENBUkRfU0hFRVRfS0VZID0gJ2NhcmRzX3NoZWV0JztcbmV4cG9ydCBjb25zdCBDQVJEX1RFWF9TSVpFID0gMjU2O1xuZXhwb3J0IGNvbnN0IENBUkRfQVRMQVNfQ09MUyA9IDg7XG5leHBvcnQgY29uc3QgQ0FSRF9BVExBU19TSVpFID0gQ0FSRF9URVhfU0laRSAqIENBUkRfQVRMQVNfQ09MUzsgLy8gMjA0OFxuZXhwb3J0IGNvbnN0IENBUkRfUkVDVCA9IHsgeDogMzgsIHk6IDQsIHc6IDE4MCwgaDogMjQ4LCByYWRpdXM6IDE4IH07XG5cbmV4cG9ydCBjb25zdCBDQVJEX0ZSQU1FX0JBQ0sgPSAnYmFjayc7XG5leHBvcnQgY29uc3QgQ0FSRF9GUkFNRV9KT0tFUiA9ICdqb2tlcic7XG5leHBvcnQgZnVuY3Rpb24gY2FyZEZhY2VGcmFtZShzdWl0OiBDYXJkU3VpdCwgcmFuazogbnVtYmVyKTogc3RyaW5nIHtcbiAgcmV0dXJuIGBmYWNlXyR7c3VpdH1fJHtyYW5rfWA7XG59XG5cbmZ1bmN0aW9uIHJvdW5kUmVjdFBhdGgoXG4gIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgdzogbnVtYmVyLFxuICBoOiBudW1iZXIsXG4gIHI6IG51bWJlcixcbik6IHZvaWQge1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5tb3ZlVG8oeCArIHIsIHkpO1xuICBjdHgubGluZVRvKHggKyB3IC0gciwgeSk7XG4gIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHggKyB3LCB5LCB4ICsgdywgeSArIHIpO1xuICBjdHgubGluZVRvKHggKyB3LCB5ICsgaCAtIHIpO1xuICBjdHgucXVhZHJhdGljQ3VydmVUbyh4ICsgdywgeSArIGgsIHggKyB3IC0gciwgeSArIGgpO1xuICBjdHgubGluZVRvKHggKyByLCB5ICsgaCk7XG4gIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHgsIHkgKyBoLCB4LCB5ICsgaCAtIHIpO1xuICBjdHgubGluZVRvKHgsIHkgKyByKTtcbiAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oeCwgeSwgeCArIHIsIHkpO1xuICBjdHguY2xvc2VQYXRoKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWtlQ2FyZFRleHR1cmVzKHNjZW5lOiBQaGFzZXIuU2NlbmUpOiB2b2lkIHtcbiAgaWYgKCFzY2VuZS50ZXh0dXJlcy5leGlzdHMoQ0FSRF9TSEVFVF9LRVkpKSB7XG4gICAgY29uc3QgdGV4ID0gc2NlbmUudGV4dHVyZXMuY3JlYXRlQ2FudmFzKENBUkRfU0hFRVRfS0VZLCBDQVJEX0FUTEFTX1NJWkUsIENBUkRfQVRMQVNfU0laRSk7XG4gICAgaWYgKHRleCkge1xuICAgICAgY29uc3QgY3R4ID0gdGV4LmdldENvbnRleHQoKTtcbiAgICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgQ0FSRF9BVExBU19TSVpFLCBDQVJEX0FUTEFTX1NJWkUpO1xuXG4gICAgICBjb25zdCB7IHgsIHksIHcsIGgsIHJhZGl1cyB9ID0gQ0FSRF9SRUNUO1xuXG4gICAgICAvLyBDZWxsIDAgKDAsIDApOiBDYXJkIGJhY2tcbiAgICAgIHtcbiAgICAgICAgY29uc3Qgb3ggPSAwO1xuICAgICAgICBjb25zdCBveSA9IDA7XG4gICAgICAgIGNvbnN0IHNyY0ltZyA9IHNjZW5lLnRleHR1cmVzLmdldCgncmF3X2NhcmRfYmFjaycpLmdldFNvdXJjZUltYWdlKCkgYXMgSFRNTEltYWdlRWxlbWVudDtcbiAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgY3R4LnRyYW5zbGF0ZShveCwgb3kpO1xuICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICByb3VuZFJlY3RQYXRoKGN0eCwgeCwgeSwgdywgaCwgcmFkaXVzKTtcbiAgICAgICAgY3R4LmNsaXAoKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZjhmMmU0JztcbiAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIHcsIGgpO1xuICAgICAgICBjdHguZHJhd0ltYWdlKHNyY0ltZywgMTEsIDE2OCwgMjMzLCAzMzksIHggKyAyLCB5ICsgMiwgdyAtIDQsIGggLSA0KTtcbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcblxuICAgICAgICByb3VuZFJlY3RQYXRoKGN0eCwgeCArIDEsIHkgKyAxLCB3IC0gMiwgaCAtIDIsIHJhZGl1cyk7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjNWE0MTMyJztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDMuNTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgICAgIHRleC5hZGQoQ0FSRF9GUkFNRV9CQUNLLCAwLCBveCwgb3ksIENBUkRfVEVYX1NJWkUsIENBUkRfVEVYX1NJWkUpO1xuICAgICAgfVxuXG4gICAgICAvLyBDZWxscyAxLi41MjogNCBzdWl0cyB4IDEzIHJhbmtzIChBLi5LKSB3aXRoIGNvenkgYW5pbWFsIGFydFxuICAgICAgY29uc3QgYW5pbWFsc0ltZyA9IHNjZW5lLnRleHR1cmVzLmdldCgncmF3X2NhcmRfYW5pbWFscycpLmdldFNvdXJjZUltYWdlKCkgYXMgSFRNTEltYWdlRWxlbWVudDtcbiAgICAgIGNvbnN0IGxpb25JbWcgPSBzY2VuZS50ZXh0dXJlcy5nZXQoJ3Jhd19jYXJkX2xpb24nKS5nZXRTb3VyY2VJbWFnZSgpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG5cbiAgICAgIGxldCBjZWxsSWR4ID0gMTtcbiAgICAgIGZvciAoY29uc3Qgc3VpdCBvZiBDQVJEX1NVSVRTKSB7XG4gICAgICAgIGZvciAoY29uc3Qgc3BlY2llcyBvZiBDQVJEX1NQRUNJRVMpIHtcbiAgICAgICAgICBjb25zdCBveCA9IChjZWxsSWR4ICUgQ0FSRF9BVExBU19DT0xTKSAqIENBUkRfVEVYX1NJWkU7XG4gICAgICAgICAgY29uc3Qgb3kgPSBNYXRoLmZsb29yKGNlbGxJZHggLyBDQVJEX0FUTEFTX0NPTFMpICogQ0FSRF9URVhfU0laRTtcbiAgICAgICAgICBjZWxsSWR4Kys7XG5cbiAgICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICAgIGN0eC50cmFuc2xhdGUob3gsIG95KTtcblxuICAgICAgICAgIC8vIEJhc2UgY3JlYW0gY2FyZFxuICAgICAgICAgIHJvdW5kUmVjdFBhdGgoY3R4LCB4LCB5LCB3LCBoLCByYWRpdXMpO1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2ZmZmFmMCc7XG4gICAgICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgICAgIC8vIElubmVyIHBhc3RlbCByb3VuZGVkIGZyYW1lXG4gICAgICAgICAgcm91bmRSZWN0UGF0aChjdHgsIHggKyA5LCB5ICsgOSwgdyAtIDE4LCBoIC0gMTgsIHJhZGl1cyAtIDYpO1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSBzcGVjaWVzLnBhc3RlbEJnO1xuICAgICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gc3VpdC5pc1JlZCA/ICcjZGZhM2EwJyA6IHNwZWNpZXMuYm9yZGVyQ29sb3I7XG4gICAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDIuODtcbiAgICAgICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgICAgICAvLyBTdWJ0bGUgd2hpdGUgY2lyY3VsYXIgbWVkYWxsaW9uIGJlaGluZCB0aGUgYW5pbWFsIGljb25cbiAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgY3R4LmFyYyh4ICsgdyAvIDIsIHkgKyAxMjIsIDQ4LCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuODQpJztcbiAgICAgICAgICBjdHguZmlsbCgpO1xuXG4gICAgICAgICAgLy8gRHJhdyBhbmltYWwgaGVhZCBpY29uICg0eDQgc2hlZXQgZm9yIHJhbmtzIDEuLjEyLCBsaW9uIGljb24gZm9yIEs9MTMpXG4gICAgICAgICAgaWYgKHNwZWNpZXMuZnJhbWVJbmRleCA+PSAwKSB7XG4gICAgICAgICAgICBjb25zdCBjb2wgPSBzcGVjaWVzLmZyYW1lSW5kZXggJSA0O1xuICAgICAgICAgICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcihzcGVjaWVzLmZyYW1lSW5kZXggLyA0KTtcbiAgICAgICAgICAgIGNvbnN0IHN4ID0gY29sICogNTEyICsgODY7XG4gICAgICAgICAgICBjb25zdCBzeSA9IHJvdyAqIDUxMiArIDI0NTtcbiAgICAgICAgICAgIGNvbnN0IHN3ID0gMzQwO1xuICAgICAgICAgICAgY29uc3Qgc2ggPSAyNjc7XG4gICAgICAgICAgICBjdHguZHJhd0ltYWdlKGFuaW1hbHNJbWcsIHN4LCBzeSwgc3csIHNoLCB4ICsgMzEsIHkgKyA3NiwgMTE4LCA5Myk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGN0eC5kcmF3SW1hZ2UobGlvbkltZywgMCwgMCwgbGlvbkltZy53aWR0aCwgbGlvbkltZy5oZWlnaHQsIHggKyA0MSwgeSArIDczLCA5OCwgOTgpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIFRvcC1sZWZ0IGNvcm5lciBpbmRleDogYm9sZCByYW5rICsgc3VpdCBzeW1ib2wgc3RhY2tlZCB2ZXJ0aWNhbGx5IChjbGVhcmx5IGxlZ2libGUgaW4gZmFubmVkIGhhbmRzKVxuICAgICAgICAgIGNvbnN0IHJhbmtGb250U2l6ZSA9IHNwZWNpZXMucmFua0xhYmVsLmxlbmd0aCA+IDEgPyAyMyA6IDI3O1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSBzdWl0LmNvbG9ySGV4O1xuICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgICAgICAgY3R4LmZvbnQgPSBgOTAwICR7cmFua0ZvbnRTaXplfXB4ICR7Rk9OVF9GQU1JTFl9YDtcbiAgICAgICAgICBjdHguZmlsbFRleHQoc3BlY2llcy5yYW5rTGFiZWwsIHggKyAyOCwgeSArIDE0KTtcbiAgICAgICAgICBjdHguZm9udCA9IGA5MDAgMjJweCAke0ZPTlRfRkFNSUxZfWA7XG4gICAgICAgICAgY3R4LmZpbGxUZXh0KHN1aXQuc3ltYm9sLCB4ICsgMjgsIHkgKyA0Mik7XG5cbiAgICAgICAgICAvLyBTdWJ0bGUgdG9wLXJpZ2h0IHN1aXQgcGlwIGZvciBiYWxhbmNlZCBwbGF5aW5nLWNhcmQgcmVhZGFiaWxpdHlcbiAgICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IDAuODU7XG4gICAgICAgICAgY3R4LmZvbnQgPSBgOTAwIDE5cHggJHtGT05UX0ZBTUlMWX1gO1xuICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgICAgICAgY3R4LmZpbGxUZXh0KHN1aXQuc3ltYm9sLCB4ICsgdyAtIDI1LCB5ICsgMTcpO1xuICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAgICAgICAvLyBCb3R0b20tcmlnaHQgaW52ZXJ0ZWQgY29ybmVyIGluZGV4XG4gICAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgICBjdHgudHJhbnNsYXRlKHggKyB3IC0gMjgsIHkgKyBoIC0gMTQpO1xuICAgICAgICAgIGN0eC5yb3RhdGUoTWF0aC5QSSk7XG4gICAgICAgICAgY3R4LmZpbGxTdHlsZSA9IHN1aXQuY29sb3JIZXg7XG4gICAgICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAndG9wJztcbiAgICAgICAgICBjdHguZm9udCA9IGA5MDAgJHtyYW5rRm9udFNpemV9cHggJHtGT05UX0ZBTUlMWX1gO1xuICAgICAgICAgIGN0eC5maWxsVGV4dChzcGVjaWVzLnJhbmtMYWJlbCwgMCwgMCk7XG4gICAgICAgICAgY3R4LmZvbnQgPSBgOTAwIDIycHggJHtGT05UX0ZBTUlMWX1gO1xuICAgICAgICAgIGN0eC5maWxsVGV4dChzdWl0LnN5bWJvbCwgMCwgMjgpO1xuICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAgICAgICAvLyBBbmltYWwgbmFtZSBiZWxvdyBtZWRhbGxpb24gKGNlbnRlcmVkIGNsZWFubHkgY2xlYXIgb2YgYm90dG9tLXJpZ2h0IGluZGV4KVxuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzVhNDEzMic7XG4gICAgICAgICAgY3R4LmZvbnQgPSBgNzAwIDE0cHggJHtGT05UX0ZBTUlMWX1gO1xuICAgICAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICAgICAgY3R4LmZpbGxUZXh0KHNwZWNpZXMubmFtZSwgeCArIHcgLyAyIC0gNCwgeSArIDE5MCk7XG5cbiAgICAgICAgICAvLyBPdXRlciBzdG9yeWJvb2sgaW5rIGJvcmRlclxuICAgICAgICAgIHJvdW5kUmVjdFBhdGgoY3R4LCB4ICsgMSwgeSArIDEsIHcgLSAyLCBoIC0gMiwgcmFkaXVzKTtcbiAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzVhNDEzMic7XG4gICAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDMuNTtcbiAgICAgICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgICAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgICAgICAgdGV4LmFkZChjYXJkRmFjZUZyYW1lKHN1aXQuaWQsIHNwZWNpZXMucmFuayksIDAsIG94LCBveSwgQ0FSRF9URVhfU0laRSwgQ0FSRF9URVhfU0laRSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gQ2VsbCA1MzogSm9rZXIgKFwiXHUzMEQwXHUzMEQwXCIpIGNhcmQgZmFjZVxuICAgICAge1xuICAgICAgICBjb25zdCBveCA9IChjZWxsSWR4ICUgQ0FSRF9BVExBU19DT0xTKSAqIENBUkRfVEVYX1NJWkU7XG4gICAgICAgIGNvbnN0IG95ID0gTWF0aC5mbG9vcihjZWxsSWR4IC8gQ0FSRF9BVExBU19DT0xTKSAqIENBUkRfVEVYX1NJWkU7XG4gICAgICAgIGNvbnN0IGpva2VySW1nID0gc2NlbmUudGV4dHVyZXMuZ2V0KCdyYXdfY2FyZF9qb2tlcicpLmdldFNvdXJjZUltYWdlKCkgYXMgSFRNTEltYWdlRWxlbWVudDtcblxuICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICBjdHgudHJhbnNsYXRlKG94LCBveSk7XG5cbiAgICAgICAgcm91bmRSZWN0UGF0aChjdHgsIHgsIHksIHcsIGgsIHJhZGl1cyk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoeCwgeSwgeCwgeSArIGgpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAnI2YzZThmZicpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAnI2U0ZDJmOCcpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgICByb3VuZFJlY3RQYXRoKGN0eCwgeCArIDksIHkgKyA5LCB3IC0gMTgsIGggLSAxOCwgcmFkaXVzIC0gNik7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjN2U1YmE2JztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDMuNTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmFyYyh4ICsgdyAvIDIsIHkgKyBoICogMC41LCA1OCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LCAyNTAsIDIzNSwgMC44NSknO1xuICAgICAgICBjdHguZmlsbCgpO1xuXG4gICAgICAgIGN0eC5kcmF3SW1hZ2Uoam9rZXJJbWcsIDQ0LCA0MCwgMTY4LCAyMTIsIHggKyAyNiwgeSArIDQ4LCAxMjgsIDE1MCk7XG5cbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjNWMzNDg1JztcbiAgICAgICAgY3R4LmZvbnQgPSBgOTAwIDIycHggJHtGT05UX0ZBTUlMWX1gO1xuICAgICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAndG9wJztcbiAgICAgICAgY3R4LmZpbGxUZXh0KCdcdTI2MDUgXHUzMEQwXHUzMEQwIFx1MjYwNScsIHggKyB3IC8gMiwgeSArIDE4KTtcblxuICAgICAgICBjdHguZm9udCA9IGA4MDAgMTdweCAke0ZPTlRfRkFNSUxZfWA7XG4gICAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnYm90dG9tJztcbiAgICAgICAgY3R4LmZpbGxUZXh0KCdKT0tFUicsIHggKyB3IC8gMiwgeSArIGggLSAxNik7XG5cbiAgICAgICAgcm91bmRSZWN0UGF0aChjdHgsIHggKyAxLCB5ICsgMSwgdyAtIDIsIGggLSAyLCByYWRpdXMpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzRjMzI2Nic7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSA0O1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcblxuICAgICAgICB0ZXguYWRkKENBUkRfRlJBTUVfSk9LRVIsIDAsIG94LCBveSwgQ0FSRF9URVhfU0laRSwgQ0FSRF9URVhfU0laRSk7XG4gICAgICB9XG5cbiAgICAgIHRleC5yZWZyZXNoKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gQ3V0ZSB3YXRlcmNvbG9yIHN3ZWF0IGRyb3AgdGV4dHVyZSAoNjR4NjQgUE9UKVxuICBpZiAoIXNjZW5lLnRleHR1cmVzLmV4aXN0cygndWlfc3dlYXRfZHJvcCcpKSB7XG4gICAgY29uc3QgdGV4ID0gc2NlbmUudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd1aV9zd2VhdF9kcm9wJywgNjQsIDY0KTtcbiAgICBpZiAodGV4KSB7XG4gICAgICBjb25zdCBjdHggPSB0ZXguZ2V0Q29udGV4dCgpO1xuICAgICAgY3R4LmNsZWFyUmVjdCgwLCAwLCA2NCwgNjQpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygzMiwgNik7XG4gICAgICBjdHguYmV6aWVyQ3VydmVUbyg0OCwgMjgsIDUyLCA0MiwgMzIsIDU2KTtcbiAgICAgIGN0eC5iZXppZXJDdXJ2ZVRvKDEyLCA0MiwgMTYsIDI4LCAzMiwgNik7XG4gICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDMyLCA2LCAzMiwgNTYpO1xuICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJyNjOGVjZmYnKTtcbiAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICcjNThiNGViJyk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzM4NmY5NCc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmVsbGlwc2UoMjYsIDM0LCA0LCA4LCAtMC4yNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1NSwyNTUsMjU1LDAuODUpJztcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICB0ZXgucmVmcmVzaCgpO1xuICAgIH1cbiAgfVxuXG4gIC8vIFBhc3RlbCBzdGFyIHNwYXJrbGUgcGFydGljbGUgdGV4dHVyZSAoNjR4NjQgUE9UKVxuICBpZiAoIXNjZW5lLnRleHR1cmVzLmV4aXN0cygndWlfc3BhcmtsZScpKSB7XG4gICAgY29uc3QgdGV4ID0gc2NlbmUudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd1aV9zcGFya2xlJywgNjQsIDY0KTtcbiAgICBpZiAodGV4KSB7XG4gICAgICBjb25zdCBjdHggPSB0ZXguZ2V0Q29udGV4dCgpO1xuICAgICAgY3R4LmNsZWFyUmVjdCgwLCAwLCA2NCwgNjQpO1xuICAgICAgY3R4LnRyYW5zbGF0ZSgzMiwgMzIpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA4OyBpKyspIHtcbiAgICAgICAgY29uc3QgciA9IGkgJSAyID09PSAwID8gMjYgOiAxMDtcbiAgICAgICAgY29uc3QgYSA9IChpICogTWF0aC5QSSkgLyA0O1xuICAgICAgICBpZiAoaSA9PT0gMCkgY3R4Lm1vdmVUbyhNYXRoLmNvcyhhKSAqIHIsIE1hdGguc2luKGEpICogcik7XG4gICAgICAgIGVsc2UgY3R4LmxpbmVUbyhNYXRoLmNvcyhhKSAqIHIsIE1hdGguc2luKGEpICogcik7XG4gICAgICB9XG4gICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJyNmZmY1YjgnO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjZTBhOTQzJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjU7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICB0ZXgucmVmcmVzaCgpO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBERUZBVUxUX1NUQVRTLCBTVE9SQUdFX0tFWV9TVEFUUyB9IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB0eXBlIHsgU2F2ZVN0YXRzIH0gZnJvbSAnLi90eXBlcyc7XG5cbmxldCBjYWNoZWRTdGF0czogU2F2ZVN0YXRzID0geyAuLi5ERUZBVUxUX1NUQVRTIH07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDYWNoZWRTdGF0cygpOiBTYXZlU3RhdHMge1xuICByZXR1cm4gY2FjaGVkU3RhdHM7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBoeWRyYXRlU3RhdHMoKTogUHJvbWlzZTxTYXZlU3RhdHM+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlU3RhdHM+PihTVE9SQUdFX0tFWV9TVEFUUywgREVGQVVMVF9TVEFUUyk7XG4gICAgY2FjaGVkU3RhdHMgPSB7XG4gICAgICBnYW1lc1BsYXllZDogTnVtYmVyLmlzRmluaXRlKHJhdz8uZ2FtZXNQbGF5ZWQpID8gTnVtYmVyKHJhdy5nYW1lc1BsYXllZCkgOiAwLFxuICAgICAgd2luczogTnVtYmVyLmlzRmluaXRlKHJhdz8ud2lucykgPyBOdW1iZXIocmF3LndpbnMpIDogMCxcbiAgICAgIGpva2VyTG9zc2VzOiBOdW1iZXIuaXNGaW5pdGUocmF3Py5qb2tlckxvc3NlcykgPyBOdW1iZXIocmF3Lmpva2VyTG9zc2VzKSA6IDAsXG4gICAgICBiZXN0UmFuazpcbiAgICAgICAgcmF3Py5iZXN0UmFuayAhPT0gbnVsbCAmJiByYXc/LmJlc3RSYW5rICE9PSB1bmRlZmluZWQgJiYgTnVtYmVyLmlzRmluaXRlKHJhdy5iZXN0UmFuaylcbiAgICAgICAgICA/IE51bWJlcihyYXcuYmVzdFJhbmspXG4gICAgICAgICAgOiBudWxsLFxuICAgIH07XG4gIH0gY2F0Y2gge1xuICAgIGNhY2hlZFN0YXRzID0geyAuLi5ERUZBVUxUX1NUQVRTIH07XG4gIH1cbiAgcmV0dXJuIGNhY2hlZFN0YXRzO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVjb3JkTWF0Y2hSZXN1bHQocGxheWVyUmFuazogbnVtYmVyKTogUHJvbWlzZTxTYXZlU3RhdHM+IHtcbiAgY29uc3QgbmV4dDogU2F2ZVN0YXRzID0ge1xuICAgIGdhbWVzUGxheWVkOiBjYWNoZWRTdGF0cy5nYW1lc1BsYXllZCArIDEsXG4gICAgd2luczogY2FjaGVkU3RhdHMud2lucyArIChwbGF5ZXJSYW5rID09PSAxID8gMSA6IDApLFxuICAgIGpva2VyTG9zc2VzOiBjYWNoZWRTdGF0cy5qb2tlckxvc3NlcyArIChwbGF5ZXJSYW5rID09PSA0ID8gMSA6IDApLFxuICAgIGJlc3RSYW5rOlxuICAgICAgY2FjaGVkU3RhdHMuYmVzdFJhbmsgPT09IG51bGwgPyBwbGF5ZXJSYW5rIDogTWF0aC5taW4oY2FjaGVkU3RhdHMuYmVzdFJhbmssIHBsYXllclJhbmspLFxuICB9O1xuICBjYWNoZWRTdGF0cyA9IG5leHQ7XG4gIHRyeSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKFNUT1JBR0VfS0VZX1NUQVRTLCBuZXh0KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIHN0b3JhZ2UgcXVvdGEgb3IgaWZyYW1lIGVycm9ycyBncmFjZWZ1bGx5XG4gIH1cbiAgcmV0dXJuIG5leHQ7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHtcbiAgQ0FSRF9GUkFNRV9CQUNLLFxuICBDQVJEX0ZSQU1FX0pPS0VSLFxuICBDQVJEX1JFQ1QsXG4gIENBUkRfU0hFRVRfS0VZLFxuICBDQVJEX1RFWF9TSVpFLFxufSBmcm9tICcuLi9jYXJkVGV4dHVyZXMnO1xuaW1wb3J0IHsgQU5JTUFMX0xJU1QsIEFOSU1BTFMsIEZPTlRfRkFNSUxZLCBQQUxFVFRFIH0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCB7XG4gIGNvdW50QWN0aXZlUGxheWVycyxcbiAgY3JlYXRlRGVjayxcbiAgZGVhbERlY2tUb0ZvdXIsXG4gIGV4dHJhY3RQYWlycyxcbiAgZmluZFBhaXJJbmRleCxcbiAgZ2V0TmV4dEFjdGl2ZVNlYXQsXG4gIHNodWZmbGVBcnJheSxcbn0gZnJvbSAnLi4vZGVjayc7XG5pbXBvcnQgeyBnZXRDYWNoZWRTdGF0cywgcmVjb3JkTWF0Y2hSZXN1bHQgfSBmcm9tICcuLi9zdG9yYWdlJztcbmltcG9ydCB0eXBlIHsgQW5pbWFsSWQsIENhcmREYXRhLCBFeHByZXNzaW9uSW5kZXgsIFBsYXllclN0YXRlLCBTZWF0SW5kZXggfSBmcm9tICcuLi90eXBlcyc7XG5cbnR5cGUgVHVyblBoYXNlID1cbiAgfCAnZGVhbGluZydcbiAgfCAnaW5pdGlhbF9wYWlycydcbiAgfCAnd2FpdGluZ19odW1hbl9kcmF3J1xuICB8ICdjcHVfdGhpbmtpbmcnXG4gIHwgJ2FuaW1hdGluZydcbiAgfCAnZ2FtZW92ZXInO1xuXG5pbnRlcmZhY2UgU2VhdFZpc3VhbHMge1xuICBiYWRnZUNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwb3J0cmFpdDogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgc3dlYXREcm9wOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgY291bnRUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhdHVzVGFnOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdHVybkdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbn1cblxuaW50ZXJmYWNlIFRhYmxlTGF5b3V0IHtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIGNvbXBhY3Q6IGJvb2xlYW47XG4gIGNhcmRTY2FsZUh1bWFuOiBudW1iZXI7XG4gIGNhcmRTY2FsZUNwdTogbnVtYmVyO1xuICBjZW50ZXJYOiBudW1iZXI7XG4gIGNlbnRlclk6IG51bWJlcjtcbiAgc2VhdHM6IFJlY29yZDxcbiAgICBTZWF0SW5kZXgsXG4gICAge1xuICAgICAgYmFkZ2VYOiBudW1iZXI7XG4gICAgICBiYWRnZVk6IG51bWJlcjtcbiAgICAgIGJhZGdlVzogbnVtYmVyO1xuICAgICAgYmFkZ2VIOiBudW1iZXI7XG4gICAgICBoYW5kWDogbnVtYmVyO1xuICAgICAgaGFuZFk6IG51bWJlcjtcbiAgICAgIHZlcnRpY2FsOiBib29sZWFuO1xuICAgICAgbWF4U3BhbjogbnVtYmVyO1xuICAgIH1cbiAgPjtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2VsZWN0ZWRBbmltYWw6IEFuaW1hbElkID0gJ3JhYmJpdCc7XG4gIHByaXZhdGUgcGxheWVyczogUGxheWVyU3RhdGVbXSA9IFtdO1xuICBwcml2YXRlIGN1cnJlbnRUdXJuOiBTZWF0SW5kZXggPSAwO1xuICBwcml2YXRlIGRyYXdUYXJnZXRTZWF0OiBTZWF0SW5kZXggfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwaGFzZTogVHVyblBoYXNlID0gJ2RlYWxpbmcnO1xuICBwcml2YXRlIHR1cm5Db3VudCA9IDA7XG4gIHByaXZhdGUgbmV4dEZpbmlzaFJhbmsgPSAxO1xuICBwcml2YXRlIHRvdGFsUGFpcnNEaXNjYXJkZWQgPSAwO1xuICBwcml2YXRlIHNjb3JlID0gMDtcblxuICBwcml2YXRlIGhvdmVyZWRDYXJkSW5kZXggPSAtMTtcbiAgcHJpdmF0ZSBrYmRTZWxlY3RlZEluZGV4ID0gMDtcbiAgcHJpdmF0ZSBsYXN0R2FtZXBhZERpciA9IDA7XG4gIHByaXZhdGUgbGFzdEdhbWVwYWRDb25maXJtID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBsYXlvdXQhOiBUYWJsZUxheW91dDtcblxuICAvLyBEaXNwbGF5IG9iamVjdHNcbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHNlYXRWaXN1YWxzOiBTZWF0VmlzdWFsc1tdID0gW107XG4gIHByaXZhdGUgaGFuZFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdW10gPSBbW10sIFtdLCBbXSwgW11dO1xuICBwcml2YXRlIGRpc2NhcmRTcHJpdGVzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIGRpc2NhcmRMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIEhVRFxuICBwcml2YXRlIGJhbm5lckNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYmFubmVyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYmFubmVyVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHRhcmdldEFycm93ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBzaHVmZmxlQnRuITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBzaHVmZmxlQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2h1ZmZsZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIG11dGVCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIG11dGVCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtdXRlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIFRvYXN0IC8gZmxvYXRpbmcgZmVlZGJhY2tcbiAgcHJpdmF0ZSB0b2FzdFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICAvLyBKb2tlciBkcmFtYXRpYyBvdmVybGF5XG4gIHByaXZhdGUgam9rZXJEaW1PdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBqb2tlclNwb3RsaWdodCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBqb2tlckJhbm5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIFJlc3VsdCBvdmVybGF5XG4gIHByaXZhdGUgcmVzdWx0Q29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gU3dlYXQgYW5pbWF0aW9uIHRpbWVyXG4gIHByaXZhdGUgc3dlYXRUaW1lciA9IDA7XG4gIHByaXZhdGUgaXNTaHV0dGluZ0Rvd24gPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignR2FtZVNjZW5lJyk7XG4gIH1cblxuICBpbml0KGRhdGE/OiB7IHNlbGVjdGVkQW5pbWFsPzogQW5pbWFsSWQgfSk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRBbmltYWwgPSBkYXRhPy5zZWxlY3RlZEFuaW1hbCA/PyAncmFiYml0JztcbiAgICB0aGlzLnBsYXllcnMgPSBbXTtcbiAgICB0aGlzLmN1cnJlbnRUdXJuID0gMDtcbiAgICB0aGlzLmRyYXdUYXJnZXRTZWF0ID0gbnVsbDtcbiAgICB0aGlzLnBoYXNlID0gJ2RlYWxpbmcnO1xuICAgIHRoaXMudHVybkNvdW50ID0gMDtcbiAgICB0aGlzLm5leHRGaW5pc2hSYW5rID0gMTtcbiAgICB0aGlzLnRvdGFsUGFpcnNEaXNjYXJkZWQgPSAwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuaG92ZXJlZENhcmRJbmRleCA9IC0xO1xuICAgIHRoaXMua2JkU2VsZWN0ZWRJbmRleCA9IDA7XG4gICAgdGhpcy5zZWF0VmlzdWFscyA9IFtdO1xuICAgIHRoaXMuaGFuZFNwcml0ZXMgPSBbW10sIFtdLCBbXSwgW11dO1xuICAgIHRoaXMuZGlzY2FyZFNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLnJlc3VsdENvbnRhaW5lciA9IG51bGw7XG4gICAgdGhpcy5zd2VhdFRpbWVyID0gMDtcbiAgICB0aGlzLmlzU2h1dHRpbmdEb3duID0gZmFsc2U7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKFBBTEVUVEUud29vZEJnKTtcbiAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgdGFibGVcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmdfZm9yZXN0X3RhYmxlJykuc2V0T3JpZ2luKDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBTZXR1cCA0IHBsYXllcnMgKFNlYXQgMCA9IEh1bWFuLCBTZWF0cyAxLi4zID0gcmVtYWluaW5nIDMgYW5pbWFscyBjbG9ja3dpc2UpXG4gICAgY29uc3Qgb3RoZXJzID0gQU5JTUFMX0xJU1QuZmlsdGVyKChpZCkgPT4gaWQgIT09IHRoaXMuc2VsZWN0ZWRBbmltYWwpO1xuICAgIGNvbnN0IHNlYXRBbmltYWxzOiBBbmltYWxJZFtdID0gW3RoaXMuc2VsZWN0ZWRBbmltYWwsIG90aGVyc1swXSwgb3RoZXJzWzFdLCBvdGhlcnNbMl1dO1xuICAgIHRoaXMucGxheWVycyA9IHNlYXRBbmltYWxzLm1hcCgoYW5pbWFsSWQsIGkpID0+ICh7XG4gICAgICBzZWF0OiBpIGFzIFNlYXRJbmRleCxcbiAgICAgIGFuaW1hbElkLFxuICAgICAgbmFtZTogQU5JTUFMU1thbmltYWxJZF0ubmFtZSxcbiAgICAgIGlzSHVtYW46IGkgPT09IDAsXG4gICAgICBoYW5kOiBbXSxcbiAgICAgIGZpbmlzaGVkUmFuazogbnVsbCxcbiAgICAgIGV4cHJlc3Npb246IDAsXG4gICAgICBwYWlyc0Rpc2NhcmRlZDogMCxcbiAgICB9KSk7XG5cbiAgICAvLyAzLiBDZW50ZXIgZGlzY2FyZCBwaWxlIGxhYmVsXG4gICAgdGhpcy5kaXNjYXJkTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNTUsIDI0OCwgMjM2LCAwLjg1KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTAsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIDQuIENyZWF0ZSA0IHNlYXQgcG9ydHJhaXQgYmFkZ2VzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcnNbaV07XG4gICAgICBjb25zdCBtZXRhID0gQU5JTUFMU1twLmFuaW1hbElkXTtcbiAgICAgIGNvbnN0IGJhZGdlQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDQwKTtcbiAgICAgIGNvbnN0IHR1cm5HbG93ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IGJhZGdlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgcG9ydHJhaXQgPSB0aGlzLmFkZC5zcHJpdGUoMCwgMCwgbWV0YS5zcHJpdGVLZXksIDApLnNldE9yaWdpbigwLjUsIDEpO1xuICAgICAgY29uc3Qgc3dlYXREcm9wID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3VpX3N3ZWF0X2Ryb3AnKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgcC5pc0h1bWFuID8gYCR7cC5uYW1lfSAoXHUzMDQyXHUzMDZBXHUzMDVGKWAgOiBwLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBjb25zdCBjb3VudFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnMFx1MzA3RVx1MzA0NCcsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBQQUxFVFRFLnNvZnRCcm93bkhleCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgY29uc3Qgc3RhdHVzVGFnID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2U4YjU1ZCcsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGJhZGdlQ29udGFpbmVyLmFkZChbdHVybkdsb3csIGJhZGdlQmcsIHBvcnRyYWl0LCBzd2VhdERyb3AsIG5hbWVUZXh0LCBjb3VudFRleHQsIHN0YXR1c1RhZ10pO1xuICAgICAgdGhpcy5zZWF0VmlzdWFscy5wdXNoKHtcbiAgICAgICAgYmFkZ2VDb250YWluZXIsXG4gICAgICAgIGJhZGdlQmcsXG4gICAgICAgIHBvcnRyYWl0LFxuICAgICAgICBzd2VhdERyb3AsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICBjb3VudFRleHQsXG4gICAgICAgIHN0YXR1c1RhZyxcbiAgICAgICAgdHVybkdsb3csXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA1LiBUb3AgdHVybiBiYW5uZXJcbiAgICB0aGlzLmJhbm5lckNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg4MCk7XG4gICAgdGhpcy5iYW5uZXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5iYW5uZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTMwQUJcdTMwRkNcdTMwQzlcdTMwOTJcdTMwNEZcdTMwNzBcdTMwNjNcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNTkuLi4nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuYmFubmVyQ29udGFpbmVyLmFkZChbdGhpcy5iYW5uZXJCZywgdGhpcy5iYW5uZXJUZXh0XSk7XG5cbiAgICAvLyA2LiBCb3VuY2luZyB0YXJnZXQgYXJyb3dcbiAgICB0aGlzLnRhcmdldEFycm93ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTI1QkMgXHUzMDUzXHUzMDUzXHUzMDkyXHU1RjE1XHUzMDRGXHVGRjAxJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogUEFMRVRURS5jb3JhbEhleCxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDkwKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMudGFyZ2V0QXJyb3csXG4gICAgICBzY2FsZVg6IDEuMDYsXG4gICAgICBzY2FsZVk6IDEuMDYsXG4gICAgICBkdXJhdGlvbjogNTAwLFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIHJlcGVhdDogLTEsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgIH0pO1xuXG4gICAgLy8gNy4gQm90dG9tLXJpZ2h0IFNodWZmbGUgYnV0dG9uXG4gICAgdGhpcy5zaHVmZmxlQnRuID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDg1KTtcbiAgICB0aGlzLnNodWZmbGVCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5zaHVmZmxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnXHVEODNEXHVERDAwIFx1MzBCN1x1MzBFM1x1MzBDM1x1MzBENVx1MzBFQicsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29uc3Qgc2h1ZmZsZVpvbmUgPSB0aGlzLmFkZC56b25lKDAsIDAsIDEyNiwgNDYpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLnNodWZmbGVCdG4uYWRkKFt0aGlzLnNodWZmbGVCZywgdGhpcy5zaHVmZmxlVGV4dCwgc2h1ZmZsZVpvbmVdKTtcbiAgICBzaHVmZmxlWm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLnNodWZmbGVIdW1hbkhhbmQoKSk7XG4gICAgc2h1ZmZsZVpvbmUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogdGhpcy5zaHVmZmxlQnRuLCBzY2FsZTogMS4wNSwgZHVyYXRpb246IDgwIH0pO1xuICAgIH0pO1xuICAgIHNodWZmbGVab25lLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogdGhpcy5zaHVmZmxlQnRuLCBzY2FsZTogMS4wLCBkdXJhdGlvbjogODAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyA4LiBUb3AtcmlnaHQgTXV0ZSBidXR0b25cbiAgICB0aGlzLm11dGVCdG4gPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoODUpO1xuICAgIHRoaXMubXV0ZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLm11dGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIGdhbWVBdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3IFx1MzBBQVx1MzBENScgOiAnXHVEODNEXHVERDBBIFx1MzA0QVx1MzA2OCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29uc3QgbXV0ZVpvbmUgPSB0aGlzLmFkZC56b25lKDAsIDAsIDkyLCA0NCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMubXV0ZUJ0bi5hZGQoW3RoaXMubXV0ZUJnLCB0aGlzLm11dGVUZXh0LCBtdXRlWm9uZV0pO1xuICAgIG11dGVab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gZ2FtZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMubXV0ZVRleHQuc2V0VGV4dChtdXRlZCA/ICdcdUQ4M0RcdUREMDcgXHUzMEFBXHUzMEQ1JyA6ICdcdUQ4M0RcdUREMEEgXHUzMDRBXHUzMDY4Jyk7XG4gICAgICBpZiAoIW11dGVkKSBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgICB9KTtcblxuICAgIC8vIDkuIENlbnRlciB0b2FzdCB0ZXh0IChQYWlyIG1hdGNoIC8gQWdhcmkhKVxuICAgIHRoaXMudG9hc3RUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzMwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGVjJyxcbiAgICAgICAgc3Ryb2tlOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjYwKVxuICAgICAgLnNldEFscGhhKDApO1xuXG4gICAgLy8gMTAuIERyYW1hdGljIEpva2VyIGRyYXcgb3ZlcmxheSAoZGltICsgc3BvdGxpZ2h0ICsgc2hvY2sgdGV4dClcbiAgICB0aGlzLmpva2VyRGltT3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDEwMCwgMTAwLCAweDFhMGUyNCwgMC43KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNDAwKVxuICAgICAgLnNldEFscGhhKDApO1xuICAgIHRoaXMuam9rZXJTcG90bGlnaHQgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQwMSkuc2V0QWxwaGEoMCk7XG4gICAgdGhpcy5qb2tlckJhbm5lciA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICczNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTU3ZicsXG4gICAgICAgIHN0cm9rZTogJyMzYTFjNTQnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNDIwKVxuICAgICAgLnNldEFscGhhKDApO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tTEVGVCcsICgpID0+IHRoaXMubW92ZUtleWJvYXJkQ2FyZEN1cnNvcigtMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUEnLCAoKSA9PiB0aGlzLm1vdmVLZXlib2FyZENhcmRDdXJzb3IoLTEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1SSUdIVCcsICgpID0+IHRoaXMubW92ZUtleWJvYXJkQ2FyZEN1cnNvcigxKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tRCcsICgpID0+IHRoaXMubW92ZUtleWJvYXJkQ2FyZEN1cnNvcigxKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tVVAnLCAoKSA9PiB0aGlzLm1vdmVLZXlib2FyZENhcmRDdXJzb3IoLTEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1ET1dOJywgKCkgPT4gdGhpcy5tb3ZlS2V5Ym9hcmRDYXJkQ3Vyc29yKDEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1FTlRFUicsICgpID0+IHRoaXMuY29uZmlybUtleWJvYXJkRHJhdygpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1TUEFDRScsICgpID0+IHRoaXMuY29uZmlybUtleWJvYXJkRHJhdygpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1TJywgKCkgPT4gdGhpcy5zaHVmZmxlSHVtYW5IYW5kKCkpO1xuXG4gICAgLy8gSW5pdGlhbCBsYXlvdXQgJiByZXNpemUgbGlzdGVuZXJcbiAgICB0aGlzLmxheW91dFNjZW5lKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICBjb25zdCBvblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgIHRoaXMubGF5b3V0U2NlbmUoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgICB0aGlzLnJlYnVpbGRBbGxIYW5kU3ByaXRlcygpO1xuICAgICAgaWYgKHRoaXMucGhhc2UgPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgdGhpcy5zaG93UmVzdWx0T3ZlcmxheSgpO1xuICAgICAgfVxuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc1NodXR0aW5nRG93biA9IHRydWU7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICAgIHRoaXMuc3RhcnRNYXRjaFNlcXVlbmNlKCk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG5cbiAgICAvLyBNaWNyby1leHByZXNzaW9ucyAmIHBlcmlvZGljIG5lcnZvdXMgc3dlYXQgZHJvcCBhbmltYXRpb25cbiAgICB0aGlzLnN3ZWF0VGltZXIgKz0gZGVsdGE7XG4gICAgY29uc3QgcHVsc2UgPSBNYXRoLnNpbih0aGlzLnN3ZWF0VGltZXIgKiAwLjAwNik7XG4gICAgY29uc3QgZHJvcE9mZnNldCA9ICgodGhpcy5zd2VhdFRpbWVyICUgMTIwMCkgLyAxMjAwKSAqIDEwO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcnNbaV07XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnNlYXRWaXN1YWxzW2ldO1xuICAgICAgaWYgKCFwIHx8ICF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBoYXNKb2tlciA9IHAuaGFuZC5zb21lKChjKSA9PiBjLmlzSm9rZXIpO1xuICAgICAgY29uc3QgaXNUYXJnZXRlZCA9XG4gICAgICAgIHRoaXMucGhhc2UgPT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnICYmIHRoaXMuZHJhd1RhcmdldFNlYXQgPT09IChpIGFzIFNlYXRJbmRleCk7XG4gICAgICBjb25zdCBob3ZlcmluZ0pva2VyID1cbiAgICAgICAgaXNUYXJnZXRlZCAmJlxuICAgICAgICB0aGlzLmhvdmVyZWRDYXJkSW5kZXggPj0gMCAmJlxuICAgICAgICB0aGlzLmhvdmVyZWRDYXJkSW5kZXggPCBwLmhhbmQubGVuZ3RoICYmXG4gICAgICAgIHAuaGFuZFt0aGlzLmhvdmVyZWRDYXJkSW5kZXhdPy5pc0pva2VyO1xuXG4gICAgICBjb25zdCBzaG93U3dlYXQgPSBwLmZpbmlzaGVkUmFuayA9PT0gbnVsbCAmJiAoaGFzSm9rZXIgfHwgaXNUYXJnZXRlZCk7XG4gICAgICB2aXMuc3dlYXREcm9wLnNldFZpc2libGUoc2hvd1N3ZWF0KTtcbiAgICAgIGlmIChzaG93U3dlYXQpIHtcbiAgICAgICAgY29uc3QgYmFzZVkgPSAtdGhpcy5sYXlvdXQuc2VhdHNbaSBhcyBTZWF0SW5kZXhdLmJhZGdlSCAqIDAuMjQ7XG4gICAgICAgIGNvbnN0IGJhc2VYID0gdGhpcy5sYXlvdXQuc2VhdHNbaSBhcyBTZWF0SW5kZXhdLmJhZGdlVyAqIDAuMjU7XG4gICAgICAgIHZpcy5zd2VhdERyb3Auc2V0UG9zaXRpb24oYmFzZVgsIGJhc2VZICsgZHJvcE9mZnNldCk7XG4gICAgICAgIGNvbnN0IHMgPSBob3ZlcmluZ0pva2VyID8gMC4zNiArIE1hdGguYWJzKHB1bHNlKSAqIDAuMSA6IDAuMjYgKyBNYXRoLmFicyhwdWxzZSkgKiAwLjA0O1xuICAgICAgICB2aXMuc3dlYXREcm9wLnNldFNjYWxlKHMpO1xuICAgICAgICB2aXMuc3dlYXREcm9wLnNldEFscGhhKDEgLSAoZHJvcE9mZnNldCAvIDEwKSAqIDAuMzUpO1xuXG4gICAgICAgIC8vIFN1YnRsZSBuZXJ2b3VzIHRyZW1ibGUgd2hlbiBob3ZlcmluZyB0aGVpciBKb2tlciFcbiAgICAgICAgaWYgKGhvdmVyaW5nSm9rZXIpIHtcbiAgICAgICAgICB2aXMucG9ydHJhaXQueCA9IE1hdGguc2luKHRoaXMuc3dlYXRUaW1lciAqIDAuMDQ1KSAqIDMuNTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2aXMucG9ydHJhaXQueCA9IDA7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5wb3J0cmFpdC54ID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHN1cHBvcnQgZHVyaW5nIGh1bWFuIHR1cm5cbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBjb25zdCBwYWQgPSBwYWRzWzBdO1xuICAgIGlmIChwYWQgJiYgdGhpcy5waGFzZSA9PT0gJ3dhaXRpbmdfaHVtYW5fZHJhdycpIHtcbiAgICAgIGNvbnN0IGF4aXNYID0gcGFkLmF4ZXNbMF0gPz8gMDtcbiAgICAgIGNvbnN0IGRwYWRMZWZ0ID0gcGFkLmJ1dHRvbnNbMTRdPy5wcmVzc2VkO1xuICAgICAgY29uc3QgZHBhZFJpZ2h0ID0gcGFkLmJ1dHRvbnNbMTVdPy5wcmVzc2VkO1xuICAgICAgY29uc3QgZGlyID0gYXhpc1ggPCAtMC41IHx8IGRwYWRMZWZ0ID8gLTEgOiBheGlzWCA+IDAuNSB8fCBkcGFkUmlnaHQgPyAxIDogMDtcbiAgICAgIGlmIChkaXIgIT09IDAgJiYgZGlyICE9PSB0aGlzLmxhc3RHYW1lcGFkRGlyKSB7XG4gICAgICAgIHRoaXMubW92ZUtleWJvYXJkQ2FyZEN1cnNvcihkaXIpO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0R2FtZXBhZERpciA9IGRpcjtcblxuICAgICAgY29uc3QgY29uZmlybSA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQpO1xuICAgICAgaWYgKGNvbmZpcm0gJiYgIXRoaXMubGFzdEdhbWVwYWRDb25maXJtKSB7XG4gICAgICAgIHRoaXMuY29uZmlybUtleWJvYXJkRHJhdygpO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0R2FtZXBhZENvbmZpcm0gPSBjb25maXJtO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUxheW91dCh3OiBudW1iZXIsIGg6IG51bWJlcik6IFRhYmxlTGF5b3V0IHtcbiAgICBjb25zdCBjb21wYWN0ID0gaCA8IDQ4MCB8fCB3IDwgNjgwO1xuICAgIGNvbnN0IG1pbkRpbSA9IE1hdGgubWluKHcsIGgpO1xuXG4gICAgY29uc3QgY2FyZFNjYWxlSHVtYW4gPSBQaGFzZXIuTWF0aC5DbGFtcCgobWluRGltIC8gNzIwKSAqIDAuNTYsIDAuMzMsIDAuNik7XG4gICAgY29uc3QgY2FyZFNjYWxlQ3B1ID0gUGhhc2VyLk1hdGguQ2xhbXAoKG1pbkRpbSAvIDcyMCkgKiAwLjM5LCAwLjI0LCAwLjQzKTtcblxuICAgIGNvbnN0IGJhZGdlVyA9IGNvbXBhY3QgPyAxMDQgOiAxMzI7XG4gICAgY29uc3QgYmFkZ2VIID0gY29tcGFjdCA/IDkyIDogMTIyO1xuXG4gICAgY29uc3QgdG9wQmFubmVyQm90dG9tID0gY29tcGFjdCA/IDUyIDogNjY7XG4gICAgY29uc3QgY2VudGVyWCA9IHcgKiAwLjU7XG4gICAgY29uc3QgY2VudGVyWSA9IGggKiAwLjU7XG5cbiAgICByZXR1cm4ge1xuICAgICAgdyxcbiAgICAgIGgsXG4gICAgICBjb21wYWN0LFxuICAgICAgY2FyZFNjYWxlSHVtYW4sXG4gICAgICBjYXJkU2NhbGVDcHUsXG4gICAgICBjZW50ZXJYLFxuICAgICAgY2VudGVyWSxcbiAgICAgIHNlYXRzOiB7XG4gICAgICAgIC8vIEJvdHRvbTogSHVtYW5cbiAgICAgICAgMDoge1xuICAgICAgICAgIGJhZGdlWDogTWF0aC5tYXgoYmFkZ2VXIC8gMiArIDEyLCB3ICogMC4xMSksXG4gICAgICAgICAgYmFkZ2VZOiBoIC0gYmFkZ2VIIC8gMiAtIDEyLFxuICAgICAgICAgIGJhZGdlVyxcbiAgICAgICAgICBiYWRnZUgsXG4gICAgICAgICAgaGFuZFg6IHcgKiAwLjUsXG4gICAgICAgICAgaGFuZFk6IGggLSAoQ0FSRF9URVhfU0laRSAqIGNhcmRTY2FsZUh1bWFuKSAqIDAuNTQgLSAxMCxcbiAgICAgICAgICB2ZXJ0aWNhbDogZmFsc2UsXG4gICAgICAgICAgbWF4U3BhbjogTWF0aC5taW4odyAqIDAuNTQsIDU0MCksXG4gICAgICAgIH0sXG4gICAgICAgIC8vIExlZnQ6IENQVSAxXG4gICAgICAgIDE6IHtcbiAgICAgICAgICBiYWRnZVg6IE1hdGgubWF4KGJhZGdlVyAvIDIgKyAxMiwgdyAqIDAuMDg1KSxcbiAgICAgICAgICBiYWRnZVk6IGggKiAwLjQ0LFxuICAgICAgICAgIGJhZGdlVyxcbiAgICAgICAgICBiYWRnZUgsXG4gICAgICAgICAgaGFuZFg6IE1hdGgubWF4KGJhZGdlVyArIDU4LCB3ICogMC4yMiksXG4gICAgICAgICAgaGFuZFk6IGggKiAwLjQ3LFxuICAgICAgICAgIHZlcnRpY2FsOiB0cnVlLFxuICAgICAgICAgIG1heFNwYW46IE1hdGgubWluKGggKiAwLjM2LCAyMzApLFxuICAgICAgICB9LFxuICAgICAgICAvLyBUb3A6IENQVSAyXG4gICAgICAgIDI6IHtcbiAgICAgICAgICBiYWRnZVg6IHcgKiAwLjMzLFxuICAgICAgICAgIGJhZGdlWTogdG9wQmFubmVyQm90dG9tICsgYmFkZ2VIIC8gMiArIDQsXG4gICAgICAgICAgYmFkZ2VXLFxuICAgICAgICAgIGJhZGdlSCxcbiAgICAgICAgICBoYW5kWDogdyAqIDAuNTYsXG4gICAgICAgICAgaGFuZFk6IHRvcEJhbm5lckJvdHRvbSArIGJhZGdlSCAqIDAuNTIgKyA0LFxuICAgICAgICAgIHZlcnRpY2FsOiBmYWxzZSxcbiAgICAgICAgICBtYXhTcGFuOiBNYXRoLm1pbih3ICogMC4zMiwgMjcwKSxcbiAgICAgICAgfSxcbiAgICAgICAgLy8gUmlnaHQ6IENQVSAzXG4gICAgICAgIDM6IHtcbiAgICAgICAgICBiYWRnZVg6IE1hdGgubWluKHcgLSBiYWRnZVcgLyAyIC0gMTIsIHcgKiAwLjkxNSksXG4gICAgICAgICAgYmFkZ2VZOiBoICogMC40NCxcbiAgICAgICAgICBiYWRnZVcsXG4gICAgICAgICAgYmFkZ2VILFxuICAgICAgICAgIGhhbmRYOiBNYXRoLm1pbih3IC0gYmFkZ2VXIC0gNTgsIHcgKiAwLjc4KSxcbiAgICAgICAgICBoYW5kWTogaCAqIDAuNDcsXG4gICAgICAgICAgdmVydGljYWw6IHRydWUsXG4gICAgICAgICAgbWF4U3BhbjogTWF0aC5taW4oaCAqIDAuMzYsIDIzMCksXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGxheW91dFNjZW5lKHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5sYXlvdXQgPSB0aGlzLmNvbXB1dGVMYXlvdXQodywgaCk7XG4gICAgY29uc3QgeyBjb21wYWN0IH0gPSB0aGlzLmxheW91dDtcblxuICAgIC8vIENvdmVyIGJhY2tncm91bmRcbiAgICBjb25zdCBiZ1NjYWxlID0gTWF0aC5tYXgodyAvIDIwNDgsIGggLyAxMDI0KTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24odyAvIDIsIGggLyAyKS5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIC8vIFRvcCBiYW5uZXIgKGtlZXAgY2xlYXIgb2YgdG9wLXJpZ2h0IG11dGUgYnV0dG9uKVxuICAgIGNvbnN0IGJhbm5lclcgPSBNYXRoLm1pbih3IC0gMjIwLCBjb21wYWN0ID8gMzYwIDogNDcwKTtcbiAgICBjb25zdCBiYW5uZXJIID0gY29tcGFjdCA/IDM2IDogNDQ7XG4gICAgdGhpcy5iYW5uZXJDb250YWluZXIuc2V0UG9zaXRpb24odyAvIDIsIGNvbXBhY3QgPyAyNCA6IDMyKTtcbiAgICB0aGlzLmJhbm5lclRleHQuc2V0Rm9udFNpemUoY29tcGFjdCA/IDE0IDogMTgpO1xuICAgIHRoaXMuYmFubmVyQmcuY2xlYXIoKTtcbiAgICB0aGlzLmJhbm5lckJnLmZpbGxTdHlsZSgweDRlMzYyOSwgMC4xNik7XG4gICAgdGhpcy5iYW5uZXJCZy5maWxsUm91bmRlZFJlY3QoLWJhbm5lclcgLyAyICsgMiwgLWJhbm5lckggLyAyICsgNCwgYmFubmVyVywgYmFubmVySCwgMTgpO1xuICAgIHRoaXMuYmFubmVyQmcuZmlsbFN0eWxlKFBBTEVUVEUuY3JlYW0sIDAuOTUpO1xuICAgIHRoaXMuYmFubmVyQmcuZmlsbFJvdW5kZWRSZWN0KC1iYW5uZXJXIC8gMiwgLWJhbm5lckggLyAyLCBiYW5uZXJXLCBiYW5uZXJILCAxOCk7XG4gICAgdGhpcy5iYW5uZXJCZy5saW5lU3R5bGUoMi41LCBQQUxFVFRFLmJyb3duSW5rLCAxKTtcbiAgICB0aGlzLmJhbm5lckJnLnN0cm9rZVJvdW5kZWRSZWN0KC1iYW5uZXJXIC8gMiwgLWJhbm5lckggLyAyLCBiYW5uZXJXLCBiYW5uZXJILCAxOCk7XG5cbiAgICAvLyBNdXRlIGJ1dHRvbiB0b3AtcmlnaHRcbiAgICB0aGlzLm11dGVCdG4uc2V0UG9zaXRpb24odyAtIDU4LCBjb21wYWN0ID8gMjQgOiAzMik7XG4gICAgdGhpcy5tdXRlQmcuY2xlYXIoKTtcbiAgICB0aGlzLm11dGVCZy5maWxsU3R5bGUoUEFMRVRURS5jcmVhbSwgMC45NCk7XG4gICAgdGhpcy5tdXRlQmcuZmlsbFJvdW5kZWRSZWN0KC00NiwgLTIwLCA5MiwgNDAsIDE0KTtcbiAgICB0aGlzLm11dGVCZy5saW5lU3R5bGUoMi41LCBQQUxFVFRFLmJyb3duSW5rLCAxKTtcbiAgICB0aGlzLm11dGVCZy5zdHJva2VSb3VuZGVkUmVjdCgtNDYsIC0yMCwgOTIsIDQwLCAxNCk7XG5cbiAgICAvLyBTaHVmZmxlIGJ1dHRvbiBib3R0b20tcmlnaHRcbiAgICB0aGlzLnNodWZmbGVCdG4uc2V0UG9zaXRpb24oTWF0aC5taW4odyAtIDc0LCB3ICogMC44OSksIGggLSAzOCk7XG4gICAgdGhpcy5zaHVmZmxlVGV4dC5zZXRGb250U2l6ZShjb21wYWN0ID8gMTMgOiAxNSk7XG4gICAgdGhpcy5zaHVmZmxlQmcuY2xlYXIoKTtcbiAgICB0aGlzLnNodWZmbGVCZy5maWxsU3R5bGUoMHg0ZTM2MjksIDAuMik7XG4gICAgdGhpcy5zaHVmZmxlQmcuZmlsbFJvdW5kZWRSZWN0KC02MywgLTIwLCAxMjYsIDQ2LCAxOCk7XG4gICAgdGhpcy5zaHVmZmxlQmcuZmlsbFN0eWxlKFBBTEVUVEUucGFyY2htZW50LCAwLjk2KTtcbiAgICB0aGlzLnNodWZmbGVCZy5maWxsUm91bmRlZFJlY3QoLTYzLCAtMjMsIDEyNiwgNDYsIDE4KTtcbiAgICB0aGlzLnNodWZmbGVCZy5saW5lU3R5bGUoMi41LCBQQUxFVFRFLmJyb3duSW5rLCAxKTtcbiAgICB0aGlzLnNodWZmbGVCZy5zdHJva2VSb3VuZGVkUmVjdCgtNjMsIC0yMywgMTI2LCA0NiwgMTgpO1xuXG4gICAgLy8gRGlzY2FyZCBwaWxlIGxhYmVsXG4gICAgdGhpcy5kaXNjYXJkTGFiZWwuc2V0UG9zaXRpb24oXG4gICAgICB0aGlzLmxheW91dC5jZW50ZXJYLFxuICAgICAgdGhpcy5sYXlvdXQuY2VudGVyWSArIENBUkRfVEVYX1NJWkUgKiB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHUgKiAwLjYyLFxuICAgICk7XG5cbiAgICAvLyBUb2FzdCAmIEpva2VyIGRyYW1hdGljIG92ZXJsYXlcbiAgICB0aGlzLnRvYXN0VGV4dC5zZXRQb3NpdGlvbih3IC8gMiwgaCAqIDAuNDQpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAyNCA6IDMyKTtcbiAgICB0aGlzLmpva2VyRGltT3ZlcmxheS5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIpLnNldFNpemUodyArIDIwLCBoICsgMjApO1xuICAgIHRoaXMuam9rZXJTcG90bGlnaHQuY2xlYXIoKTtcbiAgICB0aGlzLmpva2VyU3BvdGxpZ2h0LmZpbGxTdHlsZSgweGZmZWViMCwgMC4yNCk7XG4gICAgdGhpcy5qb2tlclNwb3RsaWdodC5maWxsQ2lyY2xlKHcgLyAyLCBoICogMC40OCwgTWF0aC5taW4odywgaCkgKiAwLjI2KTtcbiAgICB0aGlzLmpva2VyU3BvdGxpZ2h0LmZpbGxTdHlsZSgweGZmZjhkYywgMC4xOCk7XG4gICAgdGhpcy5qb2tlclNwb3RsaWdodC5maWxsQ2lyY2xlKHcgLyAyLCBoICogMC40OCwgTWF0aC5taW4odywgaCkgKiAwLjE3KTtcbiAgICB0aGlzLmpva2VyQmFubmVyLnNldFBvc2l0aW9uKHcgLyAyLCBoICogMC4yNikuc2V0Rm9udFNpemUoY29tcGFjdCA/IDI0IDogMzYpO1xuXG4gICAgLy8gTGF5b3V0IDQgc2VhdCBwb3J0cmFpdCBiYWRnZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3Qgc2VhdCA9IGkgYXMgU2VhdEluZGV4O1xuICAgICAgY29uc3QgY2ZnID0gdGhpcy5sYXlvdXQuc2VhdHNbc2VhdF07XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnNlYXRWaXN1YWxzW3NlYXRdO1xuICAgICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICAgIGNvbnN0IG1ldGEgPSBBTklNQUxTW3AuYW5pbWFsSWRdO1xuXG4gICAgICB2aXMuYmFkZ2VDb250YWluZXIuc2V0UG9zaXRpb24oY2ZnLmJhZGdlWCwgY2ZnLmJhZGdlWSk7XG4gICAgICBjb25zdCBwb3J0cmFpdEggPSBjZmcuYmFkZ2VIICogMC41NjtcbiAgICAgIGNvbnN0IHBTY2FsZSA9IHBvcnRyYWl0SCAvIG1ldGEub3BhcXVlSGVpZ2h0UHg7XG4gICAgICB2aXMucG9ydHJhaXQuc2V0UG9zaXRpb24oMCwgY2ZnLmJhZGdlSCAqIDAuMTQpLnNldFNjYWxlKHBTY2FsZSk7XG5cbiAgICAgIHZpcy5uYW1lVGV4dC5zZXRQb3NpdGlvbigwLCBjZmcuYmFkZ2VIICogMC4yNSkuc2V0Rm9udFNpemUoY29tcGFjdCA/IDExIDogMTMpO1xuICAgICAgdmlzLmNvdW50VGV4dC5zZXRQb3NpdGlvbigwLCBjZmcuYmFkZ2VIICogMC40MSkuc2V0Rm9udFNpemUoY29tcGFjdCA/IDExIDogMTIpO1xuICAgICAgdmlzLnN0YXR1c1RhZy5zZXRQb3NpdGlvbigwLCAtY2ZnLmJhZGdlSCAvIDIgKyAyKS5zZXRGb250U2l6ZShjb21wYWN0ID8gMTEgOiAxMyk7XG5cbiAgICAgIHRoaXMucmVkcmF3U2VhdEJhZGdlKHNlYXQpO1xuICAgIH1cblxuICAgIC8vIFJlLXBvc2l0aW9uIGRpc2NhcmQgc3ByaXRlcyBhcm91bmQgY2VudGVyXG4gICAgdGhpcy5kaXNjYXJkU3ByaXRlcy5mb3JFYWNoKChzcCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBqaXR0ZXJYID0gKChpZHggJSA1KSAtIDIpICogNDtcbiAgICAgIGNvbnN0IGppdHRlclkgPSAoKChpZHggKiAzKSAlIDUpIC0gMikgKiAzO1xuICAgICAgc3Auc2V0UG9zaXRpb24odGhpcy5sYXlvdXQuY2VudGVyWCArIGppdHRlclgsIHRoaXMubGF5b3V0LmNlbnRlclkgKyBqaXR0ZXJZKS5zZXRTY2FsZShcbiAgICAgICAgdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1LFxuICAgICAgKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3U2VhdEJhZGdlKHNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3NlYXRdO1xuICAgIGNvbnN0IHZpcyA9IHRoaXMuc2VhdFZpc3VhbHNbc2VhdF07XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICBjb25zdCBtZXRhID0gQU5JTUFMU1twLmFuaW1hbElkXTtcbiAgICBjb25zdCBpc1R1cm4gPSB0aGlzLmN1cnJlbnRUdXJuID09PSBzZWF0ICYmIHRoaXMucGhhc2UgIT09ICdnYW1lb3Zlcic7XG4gICAgY29uc3QgaXNUYXJnZXQgPSB0aGlzLnBoYXNlID09PSAnd2FpdGluZ19odW1hbl9kcmF3JyAmJiB0aGlzLmRyYXdUYXJnZXRTZWF0ID09PSBzZWF0O1xuXG4gICAgdmlzLnR1cm5HbG93LmNsZWFyKCk7XG4gICAgaWYgKGlzVHVybiB8fCBpc1RhcmdldCkge1xuICAgICAgdmlzLnR1cm5HbG93LmZpbGxTdHlsZShpc1RhcmdldCA/IFBBTEVUVEUuY29yYWwgOiBQQUxFVFRFLmhvbmV5LCAwLjM4KTtcbiAgICAgIHZpcy50dXJuR2xvdy5maWxsUm91bmRlZFJlY3QoXG4gICAgICAgIC1jZmcuYmFkZ2VXIC8gMiAtIDYsXG4gICAgICAgIC1jZmcuYmFkZ2VIIC8gMiAtIDYsXG4gICAgICAgIGNmZy5iYWRnZVcgKyAxMixcbiAgICAgICAgY2ZnLmJhZGdlSCArIDEyLFxuICAgICAgICAyMCxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdmlzLmJhZGdlQmcuY2xlYXIoKTtcbiAgICB2aXMuYmFkZ2VCZy5maWxsU3R5bGUoMHg0ZTM2MjksIDAuMTYpO1xuICAgIHZpcy5iYWRnZUJnLmZpbGxSb3VuZGVkUmVjdCgtY2ZnLmJhZGdlVyAvIDIgKyAyLCAtY2ZnLmJhZGdlSCAvIDIgKyA0LCBjZmcuYmFkZ2VXLCBjZmcuYmFkZ2VILCAxNik7XG4gICAgdmlzLmJhZGdlQmcuZmlsbFN0eWxlKHAuZmluaXNoZWRSYW5rICE9PSBudWxsID8gMHhmM2Y4ZWYgOiBQQUxFVFRFLmNyZWFtLCAwLjk1KTtcbiAgICB2aXMuYmFkZ2VCZy5maWxsUm91bmRlZFJlY3QoLWNmZy5iYWRnZVcgLyAyLCAtY2ZnLmJhZGdlSCAvIDIsIGNmZy5iYWRnZVcsIGNmZy5iYWRnZUgsIDE2KTtcbiAgICB2aXMuYmFkZ2VCZy5saW5lU3R5bGUoXG4gICAgICBpc1R1cm4gfHwgaXNUYXJnZXQgPyAzLjUgOiAyLjUsXG4gICAgICBpc1RhcmdldCA/IFBBTEVUVEUuY29yYWwgOiBpc1R1cm4gPyBtZXRhLmFjY2VudENvbG9yIDogUEFMRVRURS5icm93bkluayxcbiAgICAgIDEsXG4gICAgKTtcbiAgICB2aXMuYmFkZ2VCZy5zdHJva2VSb3VuZGVkUmVjdCgtY2ZnLmJhZGdlVyAvIDIsIC1jZmcuYmFkZ2VIIC8gMiwgY2ZnLmJhZGdlVywgY2ZnLmJhZGdlSCwgMTYpO1xuXG4gICAgdmlzLmNvdW50VGV4dC5zZXRUZXh0KHAuZmluaXNoZWRSYW5rICE9PSBudWxsID8gJ1x1MzA0Mlx1MzA0Q1x1MzA4QVx1RkYwMScgOiBgJHtwLmhhbmQubGVuZ3RofVx1MzA3RVx1MzA0NGApO1xuXG4gICAgaWYgKHAuZmluaXNoZWRSYW5rICE9PSBudWxsKSB7XG4gICAgICBjb25zdCBpc0xvc2VyID0gcC5maW5pc2hlZFJhbmsgPT09IDQ7XG4gICAgICB2aXMuc3RhdHVzVGFnXG4gICAgICAgIC5zZXRUZXh0KGlzTG9zZXIgPyAnXHUzMEQwXHUzMEQwXHUyMDI2JyA6IGAke3AuZmluaXNoZWRSYW5rfVx1NEY0RCBcdTMwNDJcdTMwNENcdTMwOEFcdUZGMDFgKVxuICAgICAgICAuc2V0U3R5bGUoe1xuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogaXNMb3NlciA/IFBBTEVUVEUubGF2ZW5kZXJIZXggOiBQQUxFVFRFLmhvbmV5SGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmlzLnN0YXR1c1RhZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNlYXRFeHByZXNzaW9uKHNlYXQ6IFNlYXRJbmRleCwgb3ZlcnJpZGU/OiBFeHByZXNzaW9uSW5kZXgpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXJzW3NlYXRdO1xuICAgIGNvbnN0IHZpcyA9IHRoaXMuc2VhdFZpc3VhbHNbc2VhdF07XG4gICAgaWYgKCFwIHx8ICF2aXMpIHJldHVybjtcblxuICAgIGxldCBleHByOiBFeHByZXNzaW9uSW5kZXggPSAwO1xuICAgIGlmIChvdmVycmlkZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBleHByID0gb3ZlcnJpZGU7XG4gICAgfSBlbHNlIGlmIChwLmZpbmlzaGVkUmFuayAhPT0gbnVsbCkge1xuICAgICAgZXhwciA9IHAuZmluaXNoZWRSYW5rID09PSA0ID8gMiA6IDM7XG4gICAgfSBlbHNlIGlmIChcbiAgICAgIHAuaGFuZC5zb21lKChjKSA9PiBjLmlzSm9rZXIpIHx8XG4gICAgICAodGhpcy5waGFzZSA9PT0gJ3dhaXRpbmdfaHVtYW5fZHJhdycgJiYgdGhpcy5kcmF3VGFyZ2V0U2VhdCA9PT0gc2VhdClcbiAgICApIHtcbiAgICAgIGV4cHIgPSAxO1xuICAgIH1cblxuICAgIHAuZXhwcmVzc2lvbiA9IGV4cHI7XG4gICAgdmlzLnBvcnRyYWl0LnNldEZyYW1lKGV4cHIpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoQWxsQmFkZ2VzKCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICB0aGlzLnJlZHJhd1NlYXRCYWRnZShpIGFzIFNlYXRJbmRleCk7XG4gICAgICB0aGlzLnVwZGF0ZVNlYXRFeHByZXNzaW9uKGkgYXMgU2VhdEluZGV4KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldEJhbm5lcih0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmJhbm5lclRleHQuc2V0VGV4dCh0ZXh0KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KHRleHQ6IHN0cmluZywgY29sb3IgPSAnI2ZmZjhlYycpOiB2b2lkIHtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy50b2FzdFRleHQpO1xuICAgIHRoaXMudG9hc3RUZXh0LnNldFRleHQodGV4dCkuc2V0Q29sb3IoY29sb3IpLnNldEFscGhhKDEpLnNldFNjYWxlKDAuNzUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnRvYXN0VGV4dCxcbiAgICAgIHNjYWxlOiAxLjA1LFxuICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHRoaXMudG9hc3RUZXh0LFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIHk6IHRoaXMubGF5b3V0LmggKiAwLjQsXG4gICAgICAgICAgZGVsYXk6IDY1MCxcbiAgICAgICAgICBkdXJhdGlvbjogMzIwLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMudG9hc3RUZXh0LnNldFkodGhpcy5sYXlvdXQuaCAqIDAuNDQpO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TcGFya2xlcyh4OiBudW1iZXIsIHk6IG51bWJlciwgY291bnQgPSAxMCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCAndWlfc3BhcmtsZScpLnNldERlcHRoKDI1MCkuc2V0U2NhbGUoMC4yNSk7XG4gICAgICBjb25zdCBhbmdsZSA9IChNYXRoLlBJICogMiAqIGkpIC8gY291bnQgKyBNYXRoLnJhbmRvbSgpICogMC40O1xuICAgICAgY29uc3QgZGlzdCA9IDM1ICsgTWF0aC5yYW5kb20oKSAqIDU1O1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc3AsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0LFxuICAgICAgICB5OiB5ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCxcbiAgICAgICAgc2NhbGU6IDAuNTUsXG4gICAgICAgIGFuZ2xlOiAxODAsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBkdXJhdGlvbjogNDYwICsgTWF0aC5yYW5kb20oKSAqIDIwMCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBzcC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0TWF0Y2hTZXF1ZW5jZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBoYXNlID0gJ2RlYWxpbmcnO1xuICAgIHRoaXMuc2V0QmFubmVyKCdcdTMwQUJcdTMwRkNcdTMwQzlcdTMwOTJcdTMwNEZcdTMwNzBcdTMwNjNcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNTkuLi4nKTtcbiAgICBnYW1lQXVkaW8ucGxheVNmeCgnc2h1ZmZsZScpO1xuXG4gICAgY29uc3QgZGVjayA9IGNyZWF0ZURlY2soKTtcbiAgICBjb25zdCBkZWFsdCA9IGRlYWxEZWNrVG9Gb3VyKGRlY2spO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICB0aGlzLnBsYXllcnNbaV0uaGFuZCA9IGRlYWx0W2ldO1xuICAgIH1cblxuICAgIHRoaXMucmVidWlsZEFsbEhhbmRTcHJpdGVzKCk7XG4gICAgdGhpcy5yZWZyZXNoQWxsQmFkZ2VzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgLy8gUGF1c2UgYnJpZWZseSBzbyBwbGF5ZXIgc2VlcyBkZWFsdCBoYW5kcywgdGhlbiBhdXRvLWRpc2NhcmQgaW5pdGlhbCBwYWlyc1xuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCg2NTAsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICB0aGlzLmRpc2NhcmRJbml0aWFsUGFpcnMoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZGlzY2FyZEluaXRpYWxQYWlycygpOiB2b2lkIHtcbiAgICB0aGlzLnBoYXNlID0gJ2luaXRpYWxfcGFpcnMnO1xuICAgIHRoaXMuc2V0QmFubmVyKCdcdTMwNTVcdTMwNDRcdTMwNTdcdTMwODdcdTMwNkVcdTMwREFcdTMwQTJcdTMwOTJcdTMwNTlcdTMwNjZcdTMwOEJcdTMwODhcdUZGMDEnKTtcblxuICAgIGxldCBpbml0aWFsUGFpcnNDb3VudCA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcnNbaV07XG4gICAgICBjb25zdCB7IHBhaXJzLCByZW1haW5pbmcgfSA9IGV4dHJhY3RQYWlycyhwLmhhbmQpO1xuICAgICAgaWYgKHBhaXJzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgaW5pdGlhbFBhaXJzQ291bnQgKz0gcGFpcnMubGVuZ3RoO1xuICAgICAgICBwLmhhbmQgPSByZW1haW5pbmc7XG4gICAgICAgIHAucGFpcnNEaXNjYXJkZWQgKz0gcGFpcnMubGVuZ3RoO1xuICAgICAgICBpZiAocC5pc0h1bWFuKSB7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSBwYWlycy5sZW5ndGggKiAxMDA7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy50b3RhbFBhaXJzRGlzY2FyZGVkICs9IHBhaXJzLmxlbmd0aDtcbiAgICAgICAgLy8gU2hvdyB0b3AgY2FyZCBvZiBlYWNoIHBhaXIgb24gdGhlIGNlbnRlciBwaWxlXG4gICAgICAgIGZvciAoY29uc3QgW2FdIG9mIHBhaXJzKSB7XG4gICAgICAgICAgdGhpcy5hZGRUb0Rpc2NhcmRQaWxlKGEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGluaXRpYWxQYWlyc0NvdW50ID4gMCkge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3BhaXInKTtcbiAgICAgIHRoaXMuc3Bhd25TcGFya2xlcyh0aGlzLmxheW91dC5jZW50ZXJYLCB0aGlzLmxheW91dC5jZW50ZXJZLCAxNCk7XG4gICAgICB0aGlzLnNob3dUb2FzdChgXHUzMERBXHUzMEEyXHUzMDkyXHUzMDU5XHUzMDY2XHUzMDVGXHUzMDg4XHVGRjAxXHVGRjA4JHtpbml0aWFsUGFpcnNDb3VudH1cdTdENDRcdUZGMDlgKTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBpZiBhbnlvbmUgZmluaXNoZWQgb24gaW5pdGlhbCBkZWFsIChyYXJlIGJ1dCBwb3NzaWJsZSEpXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIHRoaXMuY2hlY2tQbGF5ZXJGaW5pc2hlZChpIGFzIFNlYXRJbmRleCk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWJ1aWxkQWxsSGFuZFNwcml0ZXMoKTtcbiAgICB0aGlzLnJlZnJlc2hBbGxCYWRnZXMoKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG5cbiAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoOTAwLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuICAgICAgaWYgKHRoaXMuY2hlY2tHYW1lT3ZlcigpKSByZXR1cm47XG4gICAgICAvLyBTdGFydCB3aXRoIGh1bWFuIChvciBuZXh0IGFjdGl2ZSBpZiBodW1hbiBhbHJlYWR5IGZpbmlzaGVkKVxuICAgICAgdGhpcy5jdXJyZW50VHVybiA9IHRoaXMucGxheWVyc1swXS5maW5pc2hlZFJhbmsgPT09IG51bGwgPyAwIDogKGdldE5leHRBY3RpdmVTZWF0KHRoaXMucGxheWVycywgMCkgPz8gMCk7XG4gICAgICB0aGlzLmJlZ2luVHVybih0aGlzLmN1cnJlbnRUdXJuKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkVG9EaXNjYXJkUGlsZShjYXJkOiBDYXJkRGF0YSk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuZGlzY2FyZFNwcml0ZXMubGVuZ3RoO1xuICAgIGNvbnN0IGppdHRlclggPSAoKGlkeCAlIDUpIC0gMikgKiA0O1xuICAgIGNvbnN0IGppdHRlclkgPSAoKChpZHggKiAzKSAlIDUpIC0gMikgKiAzO1xuICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLmxheW91dC5jZW50ZXJYICsgaml0dGVyWCwgdGhpcy5sYXlvdXQuY2VudGVyWSArIGppdHRlclksIENBUkRfU0hFRVRfS0VZLCBjYXJkLnRleHR1cmVLZXkpXG4gICAgICAuc2V0U2NhbGUodGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1KVxuICAgICAgLnNldEFuZ2xlKFBoYXNlci5NYXRoLkJldHdlZW4oLTE2LCAxNikpXG4gICAgICAuc2V0RGVwdGgoMTAgKyBNYXRoLm1pbihpZHgsIDE0KSk7XG4gICAgdGhpcy5kaXNjYXJkU3ByaXRlcy5wdXNoKHNwKTtcbiAgICAvLyBLZWVwIGF0IG1vc3QgOCB2aXNpYmxlIHNwcml0ZXMgaW4gdGhlIHN0YWNrIHRvIGtlZXAgZHJhdyBjYWxscyBsZWFuXG4gICAgaWYgKHRoaXMuZGlzY2FyZFNwcml0ZXMubGVuZ3RoID4gOCkge1xuICAgICAgY29uc3Qgb2xkZXN0ID0gdGhpcy5kaXNjYXJkU3ByaXRlcy5zaGlmdCgpO1xuICAgICAgb2xkZXN0Py5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuZGlzY2FyZExhYmVsLnNldFRleHQoYFx1MzBEQVx1MzBBMlx1NjIxMFx1N0FDQjogJHt0aGlzLnRvdGFsUGFpcnNEaXNjYXJkZWR9XHU3RDQ0YCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZEFsbEhhbmRTcHJpdGVzKCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICB0aGlzLnJlYnVpbGRIYW5kRm9yU2VhdChpIGFzIFNlYXRJbmRleCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRDYXJkU2xvdFRyYW5zZm9ybShcbiAgICBzZWF0OiBTZWF0SW5kZXgsXG4gICAgaW5kZXg6IG51bWJlcixcbiAgICB0b3RhbDogbnVtYmVyLFxuICApOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBhbmdsZTogbnVtYmVyOyBzY2FsZTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3NlYXRdO1xuICAgIGNvbnN0IHNjYWxlID0gc2VhdCA9PT0gMCA/IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuIDogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1O1xuICAgIGNvbnN0IG1pZCA9ICh0b3RhbCAtIDEpIC8gMjtcbiAgICBjb25zdCBvZmZzZXQgPSBpbmRleCAtIG1pZDtcbiAgICBjb25zdCBpZGVhbFN0ZXAgPSBzZWF0ID09PSAwID8gNTggKiAoc2NhbGUgLyAwLjUyKSA6IDI4ICogKHNjYWxlIC8gMC4zNik7XG4gICAgY29uc3Qgc3RlcCA9IHRvdGFsID4gMSA/IE1hdGgubWluKGlkZWFsU3RlcCwgY2ZnLm1heFNwYW4gLyAodG90YWwgLSAxKSkgOiAwO1xuICAgIGNvbnN0IG5vcm0gPSBtaWQgPiAwID8gb2Zmc2V0IC8gbWlkIDogMDsgLy8gLTEgLi4gKzFcbiAgICBjb25zdCBub3JtU3EgPSBub3JtICogbm9ybTtcblxuICAgIGlmIChjZmcudmVydGljYWwpIHtcbiAgICAgIGNvbnN0IGRpciA9IHNlYXQgPT09IDEgPyAxIDogLTE7XG4gICAgICBjb25zdCBtYXhBcmNoID0gTWF0aC5taW4oMTIsIHRvdGFsICogMS41KTtcbiAgICAgIGNvbnN0IGFyY2ggPSBub3JtU3EgKiAtbWF4QXJjaCAqIGRpcjtcbiAgICAgIGNvbnN0IG1heEhhbGZBbmdsZSA9IE1hdGgubWluKDEwLCB0b3RhbCAqIDEuOCk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB4OiBjZmcuaGFuZFggKyBhcmNoLFxuICAgICAgICB5OiBjZmcuaGFuZFkgKyBvZmZzZXQgKiBzdGVwLFxuICAgICAgICBhbmdsZTogKHNlYXQgPT09IDEgPyA5MCA6IC05MCkgKyBub3JtICogbWF4SGFsZkFuZ2xlICogZGlyLFxuICAgICAgICBzY2FsZSxcbiAgICAgIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IG1heEFyY2hZID0gc2VhdCA9PT0gMCA/IE1hdGgubWluKDE2LCB0b3RhbCAqIDIuMCkgOiBNYXRoLm1pbig5LCB0b3RhbCAqIDEuNCk7XG4gICAgICBjb25zdCBhcmNoWSA9IG5vcm1TcSAqIChzZWF0ID09PSAwID8gbWF4QXJjaFkgOiAtbWF4QXJjaFkpO1xuICAgICAgY29uc3QgbWF4SGFsZkFuZ2xlID0gc2VhdCA9PT0gMCA/IE1hdGgubWluKDEyLCB0b3RhbCAqIDIuMikgOiBNYXRoLm1pbigxMCwgdG90YWwgKiAxLjgpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgeDogY2ZnLmhhbmRYICsgb2Zmc2V0ICogc3RlcCxcbiAgICAgICAgeTogY2ZnLmhhbmRZICsgYXJjaFksXG4gICAgICAgIGFuZ2xlOiBub3JtICogKHNlYXQgPT09IDAgPyBtYXhIYWxmQW5nbGUgOiAtbWF4SGFsZkFuZ2xlKSxcbiAgICAgICAgc2NhbGUsXG4gICAgICB9O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZEhhbmRGb3JTZWF0KHNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIC8vIERlc3Ryb3kgb2xkIGNhcmQgc3ByaXRlcyBmb3IgdGhpcyBzZWF0XG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLmhhbmRTcHJpdGVzW3NlYXRdKSB7XG4gICAgICBzcC5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuaGFuZFNwcml0ZXNbc2VhdF0gPSBbXTtcblxuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcnNbc2VhdF07XG4gICAgaWYgKCFwIHx8IHAuaGFuZC5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGNvbnN0IGlzRHJhd1RhcmdldCA9XG4gICAgICB0aGlzLnBoYXNlID09PSAnd2FpdGluZ19odW1hbl9kcmF3JyAmJiB0aGlzLmRyYXdUYXJnZXRTZWF0ID09PSBzZWF0O1xuXG4gICAgcC5oYW5kLmZvckVhY2goKGNhcmQsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc2xvdCA9IHRoaXMuZ2V0Q2FyZFNsb3RUcmFuc2Zvcm0oc2VhdCwgaWR4LCBwLmhhbmQubGVuZ3RoKTtcbiAgICAgIGNvbnN0IGZyYW1lTmFtZSA9IHNlYXQgPT09IDAgPyBjYXJkLnRleHR1cmVLZXkgOiBDQVJEX0ZSQU1FX0JBQ0s7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzbG90LngsIHNsb3QueSwgQ0FSRF9TSEVFVF9LRVksIGZyYW1lTmFtZSlcbiAgICAgICAgLnNldFNjYWxlKHNsb3Quc2NhbGUpXG4gICAgICAgIC5zZXRBbmdsZShzbG90LmFuZ2xlKVxuICAgICAgICAuc2V0RGVwdGgoNTAgKyBpZHgpO1xuXG4gICAgICBpZiAoaXNEcmF3VGFyZ2V0KSB7XG4gICAgICAgIC8vIE1ha2UgdGFyZ2V0IENQVSdzIGNhcmRzIGNvbWZvcnRhYmx5IGNsaWNrYWJsZS90YXBwYWJsZVxuICAgICAgICBzcC5zZXRJbnRlcmFjdGl2ZShcbiAgICAgICAgICBuZXcgUGhhc2VyLkdlb20uUmVjdGFuZ2xlKENBUkRfUkVDVC54IC0gMTAsIENBUkRfUkVDVC55IC0gNiwgQ0FSRF9SRUNULncgKyAyMCwgQ0FSRF9SRUNULmggKyAxMiksXG4gICAgICAgICAgUGhhc2VyLkdlb20uUmVjdGFuZ2xlLkNvbnRhaW5zLFxuICAgICAgICApO1xuICAgICAgICBpZiAoc3AuaW5wdXQpIHtcbiAgICAgICAgICBzcC5pbnB1dC5jdXJzb3IgPSAncG9pbnRlcic7XG4gICAgICAgIH1cblxuICAgICAgICBzcC5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnKSByZXR1cm47XG4gICAgICAgICAgdGhpcy5zZXRIb3ZlcmVkVGFyZ2V0Q2FyZChpZHgpO1xuICAgICAgICB9KTtcbiAgICAgICAgc3Aub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnKSByZXR1cm47XG4gICAgICAgICAgaWYgKHRoaXMuaG92ZXJlZENhcmRJbmRleCA9PT0gaWR4KSB7XG4gICAgICAgICAgICB0aGlzLnNldEhvdmVyZWRUYXJnZXRDYXJkKC0xKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICBzcC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnKSByZXR1cm47XG4gICAgICAgICAgdGhpcy5leGVjdXRlRHJhdygwLCBzZWF0LCBpZHgpO1xuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSBpZiAoc2VhdCA9PT0gMCkge1xuICAgICAgICAvLyBHZW50bGUgaG92ZXItcGVlayBvbiBodW1hbidzIG93biBoYW5kIHNvIGNhcmRzIGluIGEgMTMtMTQgY2FyZCBmYW4gYXJlIGVhc3kgdG8gaW5zcGVjdFxuICAgICAgICBzcC5zZXRJbnRlcmFjdGl2ZShcbiAgICAgICAgICBuZXcgUGhhc2VyLkdlb20uUmVjdGFuZ2xlKENBUkRfUkVDVC54LCBDQVJEX1JFQ1QueSwgQ0FSRF9SRUNULncsIENBUkRfUkVDVC5oKSxcbiAgICAgICAgICBQaGFzZXIuR2VvbS5SZWN0YW5nbGUuQ29udGFpbnMsXG4gICAgICAgICk7XG4gICAgICAgIHNwLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2Yoc3ApO1xuICAgICAgICAgIHNwLnNldERlcHRoKDcyKTtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogc3AsXG4gICAgICAgICAgICB5OiBzbG90LnkgLSAxOCxcbiAgICAgICAgICAgIHNjYWxlOiBzbG90LnNjYWxlICogMS4wOCxcbiAgICAgICAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICAgICAgc3Aub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHNwKTtcbiAgICAgICAgICBzcC5zZXREZXB0aCg1MCArIGlkeCk7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IHNwLFxuICAgICAgICAgICAgeTogc2xvdC55LFxuICAgICAgICAgICAgc2NhbGU6IHNsb3Quc2NhbGUsXG4gICAgICAgICAgICBkdXJhdGlvbjogOTAsXG4gICAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuaGFuZFNwcml0ZXNbc2VhdF0ucHVzaChzcCk7XG4gICAgfSk7XG5cbiAgICAvLyBJZiBrZXlib2FyZC9nYW1lcGFkIGN1cnNvciBpcyBhY3RpdmUgb24gdGFyZ2V0IGhhbmQsIGhpZ2hsaWdodCBpdFxuICAgIGlmIChpc0RyYXdUYXJnZXQgJiYgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4ID49IDAgJiYgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4IDwgcC5oYW5kLmxlbmd0aCkge1xuICAgICAgdGhpcy5hcHBseUhvdmVyVmlzdWFscyhzZWF0LCB0aGlzLmhvdmVyZWRDYXJkSW5kZXgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0SG92ZXJlZFRhcmdldENhcmQoaWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kcmF3VGFyZ2V0U2VhdCA9PT0gbnVsbCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmhvdmVyZWRDYXJkSW5kZXggIT09IGlkeCAmJiBpZHggPj0gMCkge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3RpY2snLCB7IHZvbHVtZTogMC40NSwgcmF0ZTogMS4wNSB9KTtcbiAgICB9XG4gICAgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4ID0gaWR4O1xuICAgIGlmIChpZHggPj0gMCkgdGhpcy5rYmRTZWxlY3RlZEluZGV4ID0gaWR4O1xuICAgIHRoaXMuYXBwbHlIb3ZlclZpc3VhbHModGhpcy5kcmF3VGFyZ2V0U2VhdCwgaWR4KTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlIb3ZlclZpc3VhbHMoc2VhdDogU2VhdEluZGV4LCBhY3RpdmVJZHg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNwcml0ZXMgPSB0aGlzLmhhbmRTcHJpdGVzW3NlYXRdO1xuICAgIGNvbnN0IHRvdGFsID0gc3ByaXRlcy5sZW5ndGg7XG4gICAgY29uc3QgY2ZnID0gdGhpcy5sYXlvdXQuc2VhdHNbc2VhdF07XG5cbiAgICBzcHJpdGVzLmZvckVhY2goKHNwLCBpKSA9PiB7XG4gICAgICBjb25zdCBzbG90ID0gdGhpcy5nZXRDYXJkU2xvdFRyYW5zZm9ybShzZWF0LCBpLCB0b3RhbCk7XG4gICAgICBjb25zdCBpc0hvdmVyZWQgPSBpID09PSBhY3RpdmVJZHg7XG4gICAgICBjb25zdCBwdWxsID0gaXNIb3ZlcmVkID8gMjQgOiAwO1xuICAgICAgbGV0IHR4ID0gc2xvdC54O1xuICAgICAgbGV0IHR5ID0gc2xvdC55O1xuICAgICAgaWYgKGNmZy52ZXJ0aWNhbCkge1xuICAgICAgICB0eCArPSBzZWF0ID09PSAxID8gcHVsbCA6IC1wdWxsO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdHkgKz0gc2VhdCA9PT0gMiA/IHB1bGwgOiAtcHVsbDtcbiAgICAgIH1cblxuICAgICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHNwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNwLFxuICAgICAgICB4OiB0eCxcbiAgICAgICAgeTogdHksXG4gICAgICAgIHNjYWxlOiBpc0hvdmVyZWQgPyBzbG90LnNjYWxlICogMS4xOCA6IHNsb3Quc2NhbGUsXG4gICAgICAgIGR1cmF0aW9uOiAxMTAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgICBzcC5zZXREZXB0aChpc0hvdmVyZWQgPyA3NSA6IDUwICsgaSk7XG4gICAgICBpZiAoaXNIb3ZlcmVkKSB7XG4gICAgICAgIHNwLnNldFRpbnQoMHhmZmY2ZDYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3AuY2xlYXJUaW50KCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG1vdmVLZXlib2FyZENhcmRDdXJzb3IoZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBoYXNlICE9PSAnd2FpdGluZ19odW1hbl9kcmF3JyB8fCB0aGlzLmRyYXdUYXJnZXRTZWF0ID09PSBudWxsKSByZXR1cm47XG4gICAgY29uc3QgdGFyZ2V0SGFuZCA9IHRoaXMucGxheWVyc1t0aGlzLmRyYXdUYXJnZXRTZWF0XS5oYW5kO1xuICAgIGlmICh0YXJnZXRIYW5kLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIHRoaXMua2JkU2VsZWN0ZWRJbmRleCA9XG4gICAgICAodGhpcy5rYmRTZWxlY3RlZEluZGV4ICsgZGVsdGEgKyB0YXJnZXRIYW5kLmxlbmd0aCkgJSB0YXJnZXRIYW5kLmxlbmd0aDtcbiAgICB0aGlzLnNldEhvdmVyZWRUYXJnZXRDYXJkKHRoaXMua2JkU2VsZWN0ZWRJbmRleCk7XG4gIH1cblxuICBwcml2YXRlIGNvbmZpcm1LZXlib2FyZERyYXcoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGhhc2UgIT09ICd3YWl0aW5nX2h1bWFuX2RyYXcnIHx8IHRoaXMuZHJhd1RhcmdldFNlYXQgPT09IG51bGwpIHJldHVybjtcbiAgICBjb25zdCB0YXJnZXRIYW5kID0gdGhpcy5wbGF5ZXJzW3RoaXMuZHJhd1RhcmdldFNlYXRdLmhhbmQ7XG4gICAgaWYgKHRhcmdldEhhbmQubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgY29uc3QgaWR4ID1cbiAgICAgIHRoaXMuaG92ZXJlZENhcmRJbmRleCA+PSAwICYmIHRoaXMuaG92ZXJlZENhcmRJbmRleCA8IHRhcmdldEhhbmQubGVuZ3RoXG4gICAgICAgID8gdGhpcy5ob3ZlcmVkQ2FyZEluZGV4XG4gICAgICAgIDogTWF0aC5taW4odGhpcy5rYmRTZWxlY3RlZEluZGV4LCB0YXJnZXRIYW5kLmxlbmd0aCAtIDEpO1xuICAgIHRoaXMuZXhlY3V0ZURyYXcoMCwgdGhpcy5kcmF3VGFyZ2V0U2VhdCwgaWR4KTtcbiAgfVxuXG4gIHByaXZhdGUgYmVnaW5UdXJuKHNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgaWYgKHRoaXMuY2hlY2tHYW1lT3ZlcigpKSByZXR1cm47XG5cbiAgICB0aGlzLmN1cnJlbnRUdXJuID0gc2VhdDtcbiAgICB0aGlzLnR1cm5Db3VudCsrO1xuICAgIGNvbnN0IHRhcmdldCA9IGdldE5leHRBY3RpdmVTZWF0KHRoaXMucGxheWVycywgc2VhdCk7XG4gICAgaWYgKHRhcmdldCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5jaGVja0dhbWVPdmVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuZHJhd1RhcmdldFNlYXQgPSB0YXJnZXQ7XG4gICAgdGhpcy5ob3ZlcmVkQ2FyZEluZGV4ID0gLTE7XG4gICAgdGhpcy5rYmRTZWxlY3RlZEluZGV4ID0gMDtcblxuICAgIGNvbnN0IGRyYXdlciA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICBjb25zdCB2aWN0aW0gPSB0aGlzLnBsYXllcnNbdGFyZ2V0XTtcblxuICAgIGlmIChkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgdGhpcy5waGFzZSA9ICd3YWl0aW5nX2h1bWFuX2RyYXcnO1xuICAgICAgdGhpcy5zZXRCYW5uZXIoYFx1MzA0Mlx1MzA2QVx1MzA1Rlx1MzA2RVx1NzU2QVx1RkYwMSAke3ZpY3RpbS5uYW1lfVx1MzA0Qlx1MzA4OSAxXHUzMDdFXHUzMDQ0XHUzMDQ4XHUzMDg5XHUzMDkzXHUzMDY3XHUzMDZEYCk7XG4gICAgICB0aGlzLnJlYnVpbGRIYW5kRm9yU2VhdCh0YXJnZXQpO1xuICAgICAgdGhpcy5wb3NpdGlvblRhcmdldEFycm93KHRhcmdldCk7XG4gICAgICB0aGlzLnRhcmdldEFycm93LnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGhhc2UgPSAnY3B1X3RoaW5raW5nJztcbiAgICAgIHRoaXMudGFyZ2V0QXJyb3cuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnNldEJhbm5lcihgJHtkcmF3ZXIubmFtZX1cdTMwNkVcdTc1NkFcdTIwMjZcdUZGMDgke3ZpY3RpbS5uYW1lfVx1MzA0Qlx1MzA4OVx1NUYxNVx1MzA0Rlx1MzA4OFx1RkYwOWApO1xuICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDY4MCwgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93biB8fCB0aGlzLnBoYXNlICE9PSAnY3B1X3RoaW5raW5nJykgcmV0dXJuO1xuICAgICAgICBjb25zdCBwaWNrSWR4ID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogdmljdGltLmhhbmQubGVuZ3RoKTtcbiAgICAgICAgdGhpcy5leGVjdXRlRHJhdyhzZWF0LCB0YXJnZXQsIHBpY2tJZHgpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWZyZXNoQWxsQmFkZ2VzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3NpdGlvblRhcmdldEFycm93KHRhcmdldFNlYXQ6IFNlYXRJbmRleCk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3RhcmdldFNlYXRdO1xuICAgIGNvbnN0IHRvcFNhZmVZID0gdGhpcy5sYXlvdXQuY29tcGFjdCA/IDU4IDogNzY7XG4gICAgY29uc3QgY291bnQgPSB0aGlzLnBsYXllcnNbdGFyZ2V0U2VhdF0/LmhhbmQubGVuZ3RoID8/IDE7XG4gICAgY29uc3QgaWRlYWxTdGVwID0gMjggKiAodGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1IC8gMC4zNik7XG4gICAgY29uc3QgYWN0dWFsU3BhbiA9IGNvdW50ID4gMSA/IE1hdGgubWluKGlkZWFsU3RlcCAqIChjb3VudCAtIDEpLCBjZmcubWF4U3BhbikgOiAwO1xuICAgIGNvbnN0IGhhbGZDYXJkSCA9IChDQVJEX1JFQ1QudyAqIHRoaXMubGF5b3V0LmNhcmRTY2FsZUNwdSkgKiAwLjU7XG4gICAgdGhpcy50YXJnZXRBcnJvdy5zZXRGb250U2l6ZSh0aGlzLmxheW91dC5jb21wYWN0ID8gMTIgOiAxNSk7XG4gICAgaWYgKHRhcmdldFNlYXQgPT09IDEgfHwgdGFyZ2V0U2VhdCA9PT0gMykge1xuICAgICAgY29uc3QgYXJyb3dZID0gTWF0aC5tYXgodG9wU2FmZVksIGNmZy5oYW5kWSAtIGFjdHVhbFNwYW4gKiAwLjUgLSBoYWxmQ2FyZEggLSAxNik7XG4gICAgICBjb25zdCB4TnVkZ2UgPSB0aGlzLmxheW91dC5jb21wYWN0ID8gKHRhcmdldFNlYXQgPT09IDEgPyAtMjIgOiAyMikgOiAwO1xuICAgICAgdGhpcy50YXJnZXRBcnJvdy5zZXRUZXh0KCdcdTI1QkMgXHUzMDUzXHUzMDUzXHUzMDkyXHU1RjE1XHUzMDRGXHVGRjAxJykuc2V0UG9zaXRpb24oY2ZnLmhhbmRYICsgeE51ZGdlLCBhcnJvd1kpO1xuICAgIH0gZWxzZSBpZiAodGFyZ2V0U2VhdCA9PT0gMikge1xuICAgICAgY29uc3QgYXJyb3dZID0gY2ZnLmhhbmRZICsgKENBUkRfUkVDVC5oICogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1KSAqIDAuNSArIDE4O1xuICAgICAgdGhpcy50YXJnZXRBcnJvdy5zZXRUZXh0KCdcdTI1QjIgXHUzMDUzXHUzMDUzXHUzMDkyXHU1RjE1XHUzMDRGXHVGRjAxJykuc2V0UG9zaXRpb24oY2ZnLmhhbmRYLCBhcnJvd1kpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZURyYXcoZHJhd2VyU2VhdDogU2VhdEluZGV4LCB2aWN0aW1TZWF0OiBTZWF0SW5kZXgsIGNhcmRJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICBjb25zdCBkcmF3ZXIgPSB0aGlzLnBsYXllcnNbZHJhd2VyU2VhdF07XG4gICAgY29uc3QgdmljdGltID0gdGhpcy5wbGF5ZXJzW3ZpY3RpbVNlYXRdO1xuICAgIGlmIChjYXJkSW5kZXggPCAwIHx8IGNhcmRJbmRleCA+PSB2aWN0aW0uaGFuZC5sZW5ndGgpIHJldHVybjtcblxuICAgIHRoaXMucGhhc2UgPSAnYW5pbWF0aW5nJztcbiAgICB0aGlzLmhvdmVyZWRDYXJkSW5kZXggPSAtMTtcbiAgICB0aGlzLnRhcmdldEFycm93LnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gR2V0IHN0YXJ0IHBvc2l0aW9uIGZyb20gdmljdGltJ3MgY2FyZCBzcHJpdGVcbiAgICBjb25zdCB2aWN0aW1TcHJpdGUgPSB0aGlzLmhhbmRTcHJpdGVzW3ZpY3RpbVNlYXRdW2NhcmRJbmRleF07XG4gICAgY29uc3Qgc3RhcnRYID0gdmljdGltU3ByaXRlID8gdmljdGltU3ByaXRlLnggOiB0aGlzLmxheW91dC5zZWF0c1t2aWN0aW1TZWF0XS5oYW5kWDtcbiAgICBjb25zdCBzdGFydFkgPSB2aWN0aW1TcHJpdGUgPyB2aWN0aW1TcHJpdGUueSA6IHRoaXMubGF5b3V0LnNlYXRzW3ZpY3RpbVNlYXRdLmhhbmRZO1xuICAgIGNvbnN0IHN0YXJ0U2NhbGUgPSB2aWN0aW1TcHJpdGUgPyB2aWN0aW1TcHJpdGUuc2NhbGUgOiB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHU7XG5cbiAgICAvLyBSZW1vdmUgY2FyZCBmcm9tIHZpY3RpbSdzIGhhbmRcbiAgICBjb25zdCBbZHJhd25DYXJkXSA9IHZpY3RpbS5oYW5kLnNwbGljZShjYXJkSW5kZXgsIDEpO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdkcmF3Jyk7XG5cbiAgICAvLyBSZWZyZXNoIHZpY3RpbSdzIHJlbWFpbmluZyBoYW5kIGltbWVkaWF0ZWx5XG4gICAgdGhpcy5yZWJ1aWxkSGFuZEZvclNlYXQodmljdGltU2VhdCk7XG4gICAgdGhpcy5jaGVja1BsYXllckZpbmlzaGVkKHZpY3RpbVNlYXQpO1xuICAgIHRoaXMucmVmcmVzaEFsbEJhZGdlcygpO1xuXG4gICAgLy8gQ3JlYXRlIGZseWluZyBjYXJkIHNwcml0ZVxuICAgIGNvbnN0IHNob3dGYWNlSW1tZWRpYXRlbHkgPSBkcmF3ZXIuaXNIdW1hbiB8fCBkcmF3bkNhcmQuaXNKb2tlcjtcbiAgICBjb25zdCBmbHlpbmdDYXJkID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSwgQ0FSRF9TSEVFVF9LRVksIHNob3dGYWNlSW1tZWRpYXRlbHkgPyBkcmF3bkNhcmQudGV4dHVyZUtleSA6IENBUkRfRlJBTUVfQkFDSylcbiAgICAgIC5zZXRTY2FsZShzdGFydFNjYWxlKVxuICAgICAgLnNldERlcHRoKDQxMCk7XG5cbiAgICAvLyBGbHkgdG8gY2VudGVyIHNwb3RsaWdodCBmaXJzdCBpZiBKb2tlciBvciBodW1hbiBkcmF3LCBvdGhlcndpc2UgZmx5IHRvd2FyZCBkcmF3ZXJcbiAgICBpZiAoZHJhd25DYXJkLmlzSm9rZXIpIHtcbiAgICAgIHRoaXMudHJpZ2dlckpva2VyU2VxdWVuY2UoZHJhd2VyU2VhdCwgZHJhd25DYXJkLCBmbHlpbmdDYXJkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBwYWlySWR4ID0gZmluZFBhaXJJbmRleChkcmF3ZXIuaGFuZCwgZHJhd25DYXJkKTtcbiAgICBjb25zdCBkZXN0Q2ZnID0gdGhpcy5sYXlvdXQuc2VhdHNbZHJhd2VyU2VhdF07XG5cbiAgICBpZiAocGFpcklkeCA+PSAwKSB7XG4gICAgICAvLyBQYWlyIG1hdGNoISBGbHkgZHJhd24gY2FyZCB0byBjZW50ZXIsIHNob3cgYm90aCBjYXJkcywgc3BhcmtsZSAmIGRpc2NhcmRcbiAgICAgIGNvbnN0IFttYXRjaGVkQ2FyZF0gPSBkcmF3ZXIuaGFuZC5zcGxpY2UocGFpcklkeCwgMSk7XG4gICAgICBkcmF3ZXIucGFpcnNEaXNjYXJkZWQgKz0gMTtcbiAgICAgIGlmIChkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgICB0aGlzLnNjb3JlICs9IDEwMDtcbiAgICAgIH1cbiAgICAgIHRoaXMudG90YWxQYWlyc0Rpc2NhcmRlZCArPSAxO1xuXG4gICAgICBjb25zdCBtYXRjaFN0YXJ0U3ByaXRlID0gdGhpcy5oYW5kU3ByaXRlc1tkcmF3ZXJTZWF0XVtwYWlySWR4XTtcbiAgICAgIGNvbnN0IG1TdGFydFggPSBtYXRjaFN0YXJ0U3ByaXRlID8gbWF0Y2hTdGFydFNwcml0ZS54IDogZGVzdENmZy5oYW5kWDtcbiAgICAgIGNvbnN0IG1TdGFydFkgPSBtYXRjaFN0YXJ0U3ByaXRlID8gbWF0Y2hTdGFydFNwcml0ZS55IDogZGVzdENmZy5oYW5kWTtcbiAgICAgIHRoaXMucmVidWlsZEhhbmRGb3JTZWF0KGRyYXdlclNlYXQpO1xuXG4gICAgICBjb25zdCBmbHlpbmdNYXRjaCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShtU3RhcnRYLCBtU3RhcnRZLCBDQVJEX1NIRUVUX0tFWSwgbWF0Y2hlZENhcmQudGV4dHVyZUtleSlcbiAgICAgICAgLnNldFNjYWxlKGRyYXdlci5pc0h1bWFuID8gdGhpcy5sYXlvdXQuY2FyZFNjYWxlSHVtYW4gOiB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHUpXG4gICAgICAgIC5zZXREZXB0aCgyMTApO1xuXG4gICAgICBmbHlpbmdDYXJkLnNldEZyYW1lKGRyYXduQ2FyZC50ZXh0dXJlS2V5KS5zZXREZXB0aCgyMTEpO1xuXG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBmbHlpbmdDYXJkLFxuICAgICAgICB4OiB0aGlzLmxheW91dC5jZW50ZXJYIC0gMzIsXG4gICAgICAgIHk6IHRoaXMubGF5b3V0LmNlbnRlclksXG4gICAgICAgIHNjYWxlOiB0aGlzLmxheW91dC5jYXJkU2NhbGVIdW1hbiAqIDAuOSxcbiAgICAgICAgYW5nbGU6IC04LFxuICAgICAgICBkdXJhdGlvbjogMzIwLFxuICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogZmx5aW5nTWF0Y2gsXG4gICAgICAgIHg6IHRoaXMubGF5b3V0LmNlbnRlclggKyAzMixcbiAgICAgICAgeTogdGhpcy5sYXlvdXQuY2VudGVyWSxcbiAgICAgICAgc2NhbGU6IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuICogMC45LFxuICAgICAgICBhbmdsZTogOCxcbiAgICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdwYWlyJyk7XG4gICAgICAgICAgdGhpcy5zcGF3blNwYXJrbGVzKHRoaXMubGF5b3V0LmNlbnRlclgsIHRoaXMubGF5b3V0LmNlbnRlclksIDE0KTtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdChgXHUzMERBXHUzMEEyXHU2MjEwXHU3QUNCXHVGRjAxXHVGRjA4JHtkcmF3bkNhcmQucmFua0xhYmVsfVx1MzBGQiR7ZHJhd25DYXJkLmFuaW1hbE5hbWV9XHVGRjA5YCwgJyNmZmY1YjgnKTtcblxuICAgICAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCg0MjAsICgpID0+IHtcbiAgICAgICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgICAgICBmbHlpbmdDYXJkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIGZseWluZ01hdGNoLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIHRoaXMuYWRkVG9EaXNjYXJkUGlsZShkcmF3bkNhcmQpO1xuICAgICAgICAgICAgdGhpcy5jaGVja1BsYXllckZpbmlzaGVkKGRyYXdlclNlYXQpO1xuICAgICAgICAgICAgdGhpcy5maW5pc2hUdXJuKGRyYXdlclNlYXQpO1xuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIE5vIHBhaXIgXHUyMDE0IHNsaWRlIGludG8gZHJhd2VyJ3MgaGFuZFxuICAgICAgY29uc3QgbWlkWCA9IGRyYXdlci5pc0h1bWFuID8gdGhpcy5sYXlvdXQuY2VudGVyWCA6IChzdGFydFggKyBkZXN0Q2ZnLmhhbmRYKSAvIDI7XG4gICAgICBjb25zdCBtaWRZID0gZHJhd2VyLmlzSHVtYW4gPyB0aGlzLmxheW91dC5jZW50ZXJZIDogKHN0YXJ0WSArIGRlc3RDZmcuaGFuZFkpIC8gMjtcblxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogZmx5aW5nQ2FyZCxcbiAgICAgICAgeDogbWlkWCxcbiAgICAgICAgeTogbWlkWSxcbiAgICAgICAgc2NhbGU6IGRyYXdlci5pc0h1bWFuID8gdGhpcy5sYXlvdXQuY2FyZFNjYWxlSHVtYW4gKiAxLjEgOiB0aGlzLmxheW91dC5jYXJkU2NhbGVDcHUgKiAxLjE1LFxuICAgICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IGZseWluZ0NhcmQsXG4gICAgICAgICAgICB4OiBkZXN0Q2ZnLmhhbmRYLFxuICAgICAgICAgICAgeTogZGVzdENmZy5oYW5kWSxcbiAgICAgICAgICAgIHNjYWxlOiBkcmF3ZXIuaXNIdW1hbiA/IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuIDogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1LFxuICAgICAgICAgICAgZGVsYXk6IGRyYXdlci5pc0h1bWFuID8gMjYwIDogODAsXG4gICAgICAgICAgICBkdXJhdGlvbjogMjYwLFxuICAgICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZUluT3V0JyxcbiAgICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgICAgICAgICAgZmx5aW5nQ2FyZC5kZXN0cm95KCk7XG4gICAgICAgICAgICAgIGRyYXdlci5oYW5kLnB1c2goZHJhd25DYXJkKTtcbiAgICAgICAgICAgICAgaWYgKCFkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgICAgICAgICAgIGRyYXdlci5oYW5kID0gc2h1ZmZsZUFycmF5KGRyYXdlci5oYW5kKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB0aGlzLnJlYnVpbGRIYW5kRm9yU2VhdChkcmF3ZXJTZWF0KTtcbiAgICAgICAgICAgICAgdGhpcy5maW5pc2hUdXJuKGRyYXdlclNlYXQpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckpva2VyU2VxdWVuY2UoXG4gICAgZHJhd2VyU2VhdDogU2VhdEluZGV4LFxuICAgIGpva2VyQ2FyZDogQ2FyZERhdGEsXG4gICAgZmx5aW5nQ2FyZDogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkcmF3ZXIgPSB0aGlzLnBsYXllcnNbZHJhd2VyU2VhdF07XG4gICAgY29uc3QgZGVzdENmZyA9IHRoaXMubGF5b3V0LnNlYXRzW2RyYXdlclNlYXRdO1xuXG4gICAgLy8gRHJhbWF0aWMgc2NyZWVuIGRpbW1pbmcgKyBzcG90bGlnaHQgKyBjb21pY2FsIHNob2NrIHNvdW5kIVxuICAgIGdhbWVBdWRpby5wbGF5Sm9rZXJTaG9jaygpO1xuICAgIHRoaXMudXBkYXRlU2VhdEV4cHJlc3Npb24oZHJhd2VyU2VhdCwgMik7IC8vIFNob2NrZWQgZXhwcmVzc2lvbiFcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyMjAsIDAuMDA4KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBbdGhpcy5qb2tlckRpbU92ZXJsYXksIHRoaXMuam9rZXJTcG90bGlnaHRdLFxuICAgICAgYWxwaGE6IDEsXG4gICAgICBkdXJhdGlvbjogMjAwLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLmpva2VyQmFubmVyXG4gICAgICAuc2V0VGV4dChkcmF3ZXIuaXNIdW1hbiA/ICdcdTMwNEVcdTMwODNcdTMwRkNcdUZGMDFcdTMwRDBcdTMwRDBcdTMwOTJcdTVGMTVcdTMwNDRcdTMwNjFcdTMwODNcdTMwNjNcdTMwNUZcdUZGMDFcdUZGMDEnIDogYCR7ZHJhd2VyLm5hbWV9XHUzMDRDIFx1MzBEMFx1MzBEMFx1MzA5Mlx1NUYxNVx1MzA0NFx1MzA1Rlx1RkYwMVx1RkYwMWApXG4gICAgICAuc2V0U2NhbGUoMC42KVxuICAgICAgLnNldEFscGhhKDEpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLmpva2VyQmFubmVyLFxuICAgICAgc2NhbGU6IDEuMCxcbiAgICAgIGR1cmF0aW9uOiAyMjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIC8vIEZseSBKb2tlciB0byBjZW50ZXIgc3BvdGxpZ2h0IHdpdGggY29taWNhbCB3b2JibGVcbiAgICBmbHlpbmdDYXJkLnNldEZyYW1lKENBUkRfRlJBTUVfSk9LRVIpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBmbHlpbmdDYXJkLFxuICAgICAgeDogdGhpcy5sYXlvdXQuY2VudGVyWCxcbiAgICAgIHk6IHRoaXMubGF5b3V0LmggKiAwLjUsXG4gICAgICBzY2FsZTogdGhpcy5sYXlvdXQuY2FyZFNjYWxlSHVtYW4gKiAxLjI1LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICBkdXJhdGlvbjogMjYwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogZmx5aW5nQ2FyZCxcbiAgICAgICAgICBhbmdsZTogeyBmcm9tOiAtOSwgdG86IDkgfSxcbiAgICAgICAgICBkdXJhdGlvbjogOTAsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICByZXBlYXQ6IDMsXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIC8vIEhvbGQgZHJhbWF0aWMgYmVhdCwgdGhlbiBmYWRlIHNwb3RsaWdodCAmIHNsaWRlIEpva2VyIGludG8gZHJhd2VyJ3MgaGFuZFxuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgxMTgwLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5pc1NodXR0aW5nRG93bikgcmV0dXJuO1xuXG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBbdGhpcy5qb2tlckRpbU92ZXJsYXksIHRoaXMuam9rZXJTcG90bGlnaHQsIHRoaXMuam9rZXJCYW5uZXJdLFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgZHVyYXRpb246IDI2MCxcbiAgICAgIH0pO1xuXG4gICAgICAvLyBJZiBDUFUgZHJldyBpdCwgZmxpcCBiYWNrIGZhY2UtZG93biBhcyBpdCBlbnRlcnMgdGhlaXIgaGFuZFxuICAgICAgaWYgKCFkcmF3ZXIuaXNIdW1hbikge1xuICAgICAgICBmbHlpbmdDYXJkLnNldEZyYW1lKENBUkRfRlJBTUVfQkFDSyk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGZseWluZ0NhcmQsXG4gICAgICAgIHg6IGRlc3RDZmcuaGFuZFgsXG4gICAgICAgIHk6IGRlc3RDZmcuaGFuZFksXG4gICAgICAgIHNjYWxlOiBkcmF3ZXIuaXNIdW1hbiA/IHRoaXMubGF5b3V0LmNhcmRTY2FsZUh1bWFuIDogdGhpcy5sYXlvdXQuY2FyZFNjYWxlQ3B1LFxuICAgICAgICBhbmdsZTogMCxcbiAgICAgICAgZHVyYXRpb246IDMwMCxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZUluT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLmlzU2h1dHRpbmdEb3duKSByZXR1cm47XG4gICAgICAgICAgZmx5aW5nQ2FyZC5kZXN0cm95KCk7XG4gICAgICAgICAgZHJhd2VyLmhhbmQucHVzaChqb2tlckNhcmQpO1xuICAgICAgICAgIGlmICghZHJhd2VyLmlzSHVtYW4pIHtcbiAgICAgICAgICAgIGRyYXdlci5oYW5kID0gc2h1ZmZsZUFycmF5KGRyYXdlci5oYW5kKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5yZWJ1aWxkSGFuZEZvclNlYXQoZHJhd2VyU2VhdCk7XG4gICAgICAgICAgdGhpcy5maW5pc2hUdXJuKGRyYXdlclNlYXQpO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrUGxheWVyRmluaXNoZWQoc2VhdDogU2VhdEluZGV4KTogYm9vbGVhbiB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyc1tzZWF0XTtcbiAgICBpZiAoIXAgfHwgcC5maW5pc2hlZFJhbmsgIT09IG51bGwgfHwgcC5oYW5kLmxlbmd0aCA+IDApIHJldHVybiBmYWxzZTtcblxuICAgIHAuZmluaXNoZWRSYW5rID0gdGhpcy5uZXh0RmluaXNoUmFuaztcbiAgICB0aGlzLm5leHRGaW5pc2hSYW5rKys7XG4gICAgaWYgKHAuaXNIdW1hbikge1xuICAgICAgY29uc3QgcmFua0JvbnVzID0gcC5maW5pc2hlZFJhbmsgPT09IDEgPyA1MDAgOiBwLmZpbmlzaGVkUmFuayA9PT0gMiA/IDMwMCA6IDE1MDtcbiAgICAgIHRoaXMuc2NvcmUgKz0gcmFua0JvbnVzO1xuICAgIH1cblxuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdhZ2FyaScpO1xuICAgIGNvbnN0IGNmZyA9IHRoaXMubGF5b3V0LnNlYXRzW3NlYXRdO1xuICAgIHRoaXMuc3Bhd25TcGFya2xlcyhjZmcuYmFkZ2VYLCBjZmcuYmFkZ2VZLCAxNik7XG4gICAgdGhpcy5zaG93VG9hc3QoYCR7cC5uYW1lfSBcdTMwNDJcdTMwNENcdTMwOEFcdUZGMDFcdUZGMDgke3AuZmluaXNoZWRSYW5rfVx1NEY0RFx1RkYwOWAsICcjZmZlODhhJyk7XG4gICAgdGhpcy51cGRhdGVTZWF0RXhwcmVzc2lvbihzZWF0LCAzKTtcbiAgICB0aGlzLnJlZHJhd1NlYXRCYWRnZShzZWF0KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoVHVybihwcmV2U2VhdDogU2VhdEluZGV4KTogdm9pZCB7XG4gICAgdGhpcy5yZWZyZXNoQWxsQmFkZ2VzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93R2FtZSgpO1xuXG4gICAgaWYgKHRoaXMuY2hlY2tHYW1lT3ZlcigpKSByZXR1cm47XG5cbiAgICBjb25zdCBuZXh0U2VhdCA9IGdldE5leHRBY3RpdmVTZWF0KHRoaXMucGxheWVycywgcHJldlNlYXQpO1xuICAgIGlmIChuZXh0U2VhdCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5jaGVja0dhbWVPdmVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDI2MCwgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNTaHV0dGluZ0Rvd24pIHJldHVybjtcbiAgICAgIHRoaXMuYmVnaW5UdXJuKG5leHRTZWF0KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tHYW1lT3ZlcigpOiBib29sZWFuIHtcbiAgICBjb25zdCBhY3RpdmUgPSBjb3VudEFjdGl2ZVBsYXllcnModGhpcy5wbGF5ZXJzKTtcbiAgICBpZiAoYWN0aXZlID4gMSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5waGFzZSA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy50YXJnZXRBcnJvdy5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIEFzc2lnbiA0dGggcGxhY2UgKFx1MzBEMFx1MzBEMCkgdG8gdGhlIGxhc3QgcmVtYWluaW5nIHBsYXllclxuICAgIGNvbnN0IGxvc2VyID0gdGhpcy5wbGF5ZXJzLmZpbmQoKHApID0+IHAuZmluaXNoZWRSYW5rID09PSBudWxsKTtcbiAgICBpZiAobG9zZXIpIHtcbiAgICAgIGxvc2VyLmZpbmlzaGVkUmFuayA9IDQ7XG4gICAgICB0aGlzLnVwZGF0ZVNlYXRFeHByZXNzaW9uKGxvc2VyLnNlYXQsIDIpO1xuICAgICAgdGhpcy5yZWRyYXdTZWF0QmFkZ2UobG9zZXIuc2VhdCk7XG4gICAgfVxuXG4gICAgY29uc3QgaHVtYW5SYW5rID0gdGhpcy5wbGF5ZXJzWzBdLmZpbmlzaGVkUmFuayA/PyA0O1xuICAgIGlmIChodW1hblJhbmsgPT09IDQpIHtcbiAgICAgIGdhbWVBdWRpby5wbGF5Sm9rZXJTaG9jaygpO1xuICAgIH0gZWxzZSB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnZmFuZmFyZScpO1xuICAgIH1cblxuICAgIHRoaXMuc2V0QmFubmVyKCdcdTMwQjJcdTMwRkNcdTMwRTBcdTMwNTdcdTMwODVcdTMwNDZcdTMwOEFcdTMwODdcdTMwNDZcdUZGMDEnKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG5cbiAgICB2b2lkIHJlY29yZE1hdGNoUmVzdWx0KGh1bWFuUmFuaykudGhlbigoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNTaHV0dGluZ0Rvd24gJiYgdGhpcy5waGFzZSA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgICB0aGlzLnNob3dSZXN1bHRPdmVybGF5KCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgc2h1ZmZsZUh1bWFuSGFuZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2RlYWxpbmcnIHx8IHRoaXMucGhhc2UgPT09ICdhbmltYXRpbmcnIHx8IHRoaXMucGhhc2UgPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgaHVtYW4gPSB0aGlzLnBsYXllcnNbMF07XG4gICAgaWYgKCFodW1hbiB8fCBodW1hbi5oYW5kLmxlbmd0aCA8PSAxKSByZXR1cm47XG5cbiAgICBnYW1lQXVkaW8ucGxheVNmeCgnc2h1ZmZsZScpO1xuICAgIGh1bWFuLmhhbmQgPSBzaHVmZmxlQXJyYXkoaHVtYW4uaGFuZCk7XG4gICAgdGhpcy5yZWJ1aWxkSGFuZEZvclNlYXQoMCk7XG5cbiAgICAvLyBMaXR0bGUgcG9wIGZlZWRiYWNrIG9uIGh1bWFuJ3MgY2FyZHNcbiAgICB0aGlzLmhhbmRTcHJpdGVzWzBdLmZvckVhY2goKHNwLCBpKSA9PiB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBzcCxcbiAgICAgICAgeTogc3AueSAtIDEyLFxuICAgICAgICBkdXJhdGlvbjogOTAsXG4gICAgICAgIHlveW86IHRydWUsXG4gICAgICAgIGRlbGF5OiBpICogMjUsXG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1Jlc3VsdE92ZXJsYXkoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucmVzdWx0Q29udGFpbmVyKSB7XG4gICAgICB0aGlzLnJlc3VsdENvbnRhaW5lci5kZXN0cm95KHRydWUpO1xuICAgICAgdGhpcy5yZXN1bHRDb250YWluZXIgPSBudWxsO1xuICAgIH1cblxuICAgIGNvbnN0IHsgdywgaCwgY29tcGFjdCB9ID0gdGhpcy5sYXlvdXQ7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDUwMCk7XG4gICAgdGhpcy5yZXN1bHRDb250YWluZXIgPSBjb250YWluZXI7XG5cbiAgICBjb25zdCBiYWNrZHJvcCA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKHcgLyAyLCBoIC8gMiwgdyArIDIwLCBoICsgMjAsIDB4MmIxZDE1LCAwLjU4KVxuICAgICAgLnNldEludGVyYWN0aXZlKCk7XG4gICAgY29udGFpbmVyLmFkZChiYWNrZHJvcCk7XG5cbiAgICBjb25zdCBwYW5lbFcgPSBNYXRoLm1pbih3IC0gMzIsIGNvbXBhY3QgPyA1MjAgOiA2MDApO1xuICAgIGNvbnN0IHBhbmVsSCA9IE1hdGgubWluKGggLSAyNCwgY29tcGFjdCA/IDM1MCA6IDQ4MCk7XG4gICAgY29uc3QgcGFuZWwgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHBhbmVsLmZpbGxTdHlsZSgweDRlMzYyOSwgMC4yOCk7XG4gICAgcGFuZWwuZmlsbFJvdW5kZWRSZWN0KHcgLyAyIC0gcGFuZWxXIC8gMiArIDUsIGggLyAyIC0gcGFuZWxIIC8gMiArIDcsIHBhbmVsVywgcGFuZWxILCAyNik7XG4gICAgcGFuZWwuZmlsbFN0eWxlKFBBTEVUVEUuY3JlYW0sIDAuOTgpO1xuICAgIHBhbmVsLmZpbGxSb3VuZGVkUmVjdCh3IC8gMiAtIHBhbmVsVyAvIDIsIGggLyAyIC0gcGFuZWxIIC8gMiwgcGFuZWxXLCBwYW5lbEgsIDI2KTtcbiAgICBwYW5lbC5saW5lU3R5bGUoNCwgUEFMRVRURS5icm93bkluaywgMSk7XG4gICAgcGFuZWwuc3Ryb2tlUm91bmRlZFJlY3QodyAvIDIgLSBwYW5lbFcgLyAyLCBoIC8gMiAtIHBhbmVsSCAvIDIsIHBhbmVsVywgcGFuZWxILCAyNik7XG4gICAgY29udGFpbmVyLmFkZChwYW5lbCk7XG5cbiAgICBjb25zdCB0b3BZID0gaCAvIDIgLSBwYW5lbEggLyAyO1xuICAgIGNvbnN0IGh1bWFuUmFuayA9IHRoaXMucGxheWVyc1swXS5maW5pc2hlZFJhbmsgPz8gNDtcbiAgICBjb25zdCBoZWFkbGluZSA9XG4gICAgICBodW1hblJhbmsgPT09IDFcbiAgICAgICAgPyAnXHVEODNDXHVERjg5IFx1MzA0QVx1MzA4MVx1MzA2N1x1MzA2OFx1MzA0Nlx1RkYwMSAxXHU0RjREXHUzMDQyXHUzMDRDXHUzMDhBXHVGRjAxJ1xuICAgICAgICA6IGh1bWFuUmFuayA9PT0gNFxuICAgICAgICAgID8gJ1x1RDgzRFx1REUzMSBcdTMwRDBcdTMwRDBcdTMwNENcdTZCOEJcdTMwNjNcdTMwNjFcdTMwODNcdTMwNjNcdTMwNUZcdTIwMjZcdUZGMDEnXG4gICAgICAgICAgOiBgXHUyNzI4ICR7aHVtYW5SYW5rfVx1NEY0RFx1MzA2N1x1MzA0Mlx1MzA0Q1x1MzA4QVx1RkYwMWA7XG5cbiAgICBjb25zdCB0aXRsZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC8gMiwgdG9wWSArIChjb21wYWN0ID8gMjggOiAzOCksICdcdTdENTBcdTY3OUNcdTc2N0FcdTg4NjhcdUZGMDEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcyMnB4JyA6ICczMHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBzdWIgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodyAvIDIsIHRvcFkgKyAoY29tcGFjdCA/IDU2IDogNzQpLCBoZWFkbGluZSwge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTZweCcgOiAnMjFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogaHVtYW5SYW5rID09PSA0ID8gUEFMRVRURS5sYXZlbmRlckhleCA6IFBBTEVUVEUuY29yYWxIZXgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoW3RpdGxlLCBzdWJdKTtcblxuICAgIC8vIFNvcnRlZCByYW5raW5ncyAxLi40XG4gICAgY29uc3Qgc29ydGVkID0gWy4uLnRoaXMucGxheWVyc10uc29ydCgoYSwgYikgPT4gKGEuZmluaXNoZWRSYW5rID8/IDQpIC0gKGIuZmluaXNoZWRSYW5rID8/IDQpKTtcbiAgICBjb25zdCByb3dTdGFydFkgPSB0b3BZICsgKGNvbXBhY3QgPyA5NCA6IDEyNik7XG4gICAgY29uc3Qgcm93U3RlcCA9IGNvbXBhY3QgPyA0MiA6IDU4O1xuXG4gICAgc29ydGVkLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgcnkgPSByb3dTdGFydFkgKyBpZHggKiByb3dTdGVwO1xuICAgICAgY29uc3QgbWV0YSA9IEFOSU1BTFNbcC5hbmltYWxJZF07XG4gICAgICBjb25zdCByYW5rID0gcC5maW5pc2hlZFJhbmsgPz8gNDtcbiAgICAgIGNvbnN0IGlzTG9zZXIgPSByYW5rID09PSA0O1xuXG4gICAgICBjb25zdCByb3dCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICByb3dCZy5maWxsU3R5bGUocC5pc0h1bWFuID8gMHhmZmYxZDYgOiBQQUxFVFRFLnBhcmNobWVudCwgMSk7XG4gICAgICByb3dCZy5maWxsUm91bmRlZFJlY3QodyAvIDIgLSBwYW5lbFcgKiAwLjQ0LCByeSAtIHJvd1N0ZXAgKiAwLjQsIHBhbmVsVyAqIDAuODgsIHJvd1N0ZXAgKiAwLjgyLCAxNCk7XG4gICAgICByb3dCZy5saW5lU3R5bGUocC5pc0h1bWFuID8gMi41IDogMS41LCBwLmlzSHVtYW4gPyBQQUxFVFRFLmNvcmFsIDogUEFMRVRURS5zb2Z0QnJvd24sIDAuNyk7XG4gICAgICByb3dCZy5zdHJva2VSb3VuZGVkUmVjdCh3IC8gMiAtIHBhbmVsVyAqIDAuNDQsIHJ5IC0gcm93U3RlcCAqIDAuNCwgcGFuZWxXICogMC44OCwgcm93U3RlcCAqIDAuODIsIDE0KTtcbiAgICAgIGNvbnRhaW5lci5hZGQocm93QmcpO1xuXG4gICAgICBjb25zdCByYW5rTGFiZWwgPSBpc0xvc2VyID8gJ1x1MzBEMFx1MzBEMCcgOiBgJHtyYW5rfVx1NEY0RGA7XG4gICAgICBjb25zdCByYW5rVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHcgLyAyIC0gcGFuZWxXICogMC4zNiwgcnksIHJhbmtMYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzE2cHgnIDogJzIwcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBpc0xvc2VyID8gUEFMRVRURS5sYXZlbmRlckhleCA6IHJhbmsgPT09IDEgPyAnI2Q0OGIxYycgOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IHBvcnRyYWl0SCA9IGNvbXBhY3QgPyAzMiA6IDQ0O1xuICAgICAgY29uc3QgcG9ydHJhaXQgPSB0aGlzLmFkZFxuICAgICAgICAuc3ByaXRlKHcgLyAyIC0gcGFuZWxXICogMC4yMiwgcnkgKyBwb3J0cmFpdEggKiAwLjQ1LCBtZXRhLnNwcml0ZUtleSwgaXNMb3NlciA/IDIgOiAzKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgICAgLnNldFNjYWxlKHBvcnRyYWl0SCAvIG1ldGEub3BhcXVlSGVpZ2h0UHgpO1xuXG4gICAgICBjb25zdCBuYW1lVHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQodyAvIDIgLSBwYW5lbFcgKiAwLjEyLCByeSwgcC5pc0h1bWFuID8gYCR7cC5uYW1lfVx1RkYwOFx1MzA0Mlx1MzA2QVx1MzA1Rlx1RkYwOWAgOiBwLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxNXB4JyA6ICcxOHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgICBjb25zdCBub3RlVHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQodyAvIDIgKyBwYW5lbFcgKiAwLjM4LCByeSwgaXNMb3NlciA/ICdcdTMwQjhcdTMwRTdcdTMwRkNcdTMwQUJcdTMwRkNcdTYyNDBcdTYzMDEnIDogYFx1MzBEQVx1MzBBMiAke3AucGFpcnNEaXNjYXJkZWR9XHU3RDQ0YCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzEycHgnIDogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBQQUxFVFRFLnNvZnRCcm93bkhleCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigxLCAwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyYW5rVGV4dCwgcG9ydHJhaXQsIG5hbWVUeHQsIG5vdGVUeHRdKTtcbiAgICB9KTtcblxuICAgIC8vIExpZmV0aW1lIHN0YXRzIHN1bW1hcnlcbiAgICBjb25zdCBzdGF0cyA9IGdldENhY2hlZFN0YXRzKCk7XG4gICAgY29uc3Qgc3RhdHNMaW5lID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KFxuICAgICAgICB3IC8gMixcbiAgICAgICAgdG9wWSArIHBhbmVsSCAtIChjb21wYWN0ID8gNjggOiA5NiksXG4gICAgICAgIGBcdTkwMUFcdTdCOTdcdUZGMUEke3N0YXRzLmdhbWVzUGxheWVkfVx1NjIyNiAke3N0YXRzLndpbnN9XHU1MkREIFx1MzBGQiBcdTMwRDBcdTMwRDAgJHtzdGF0cy5qb2tlckxvc3Nlc31cdTU2REVgLFxuICAgICAgICB7XG4gICAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTJweCcgOiAnMTRweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IFBBTEVUVEUuc29mdEJyb3duSGV4LFxuICAgICAgICB9LFxuICAgICAgKVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoc3RhdHNMaW5lKTtcblxuICAgIC8vIEFjdGlvbiBidXR0b25zOiBcdTMwMENcdTMwODJcdTMwNDZcdTMwNDRcdTMwNjFcdTMwNjlcdTkwNEFcdTMwNzZcdTMwMEQgJiBcdTMwMENcdTMwQURcdTMwRTNcdTMwRTlcdTMwOTJcdTMwNEJcdTMwNDhcdTMwOEJcdTMwMERcbiAgICBjb25zdCBidG5ZID0gdG9wWSArIHBhbmVsSCAtIChjb21wYWN0ID8gMzIgOiA0NCk7XG4gICAgY29uc3QgYnRuVyA9IGNvbXBhY3QgPyAxODAgOiAyMTA7XG4gICAgY29uc3QgYnRuSCA9IGNvbXBhY3QgPyA0MiA6IDQ4O1xuXG4gICAgY29uc3QgcmVwbGF5QnRuID0gdGhpcy5tYWtlTW9kYWxCdXR0b24oXG4gICAgICB3IC8gMiAtIGJ0blcgKiAwLjU2LFxuICAgICAgYnRuWSxcbiAgICAgIGJ0blcsXG4gICAgICBidG5ILFxuICAgICAgJ1x1MzA4Mlx1MzA0Nlx1MzA0NFx1MzA2MVx1MzA2OVx1OTA0QVx1MzA3NicsXG4gICAgICBQQUxFVFRFLmNvcmFsLFxuICAgICAgJyNmZmZmZmYnLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5zY2VuZS5yZXN0YXJ0KHsgc2VsZWN0ZWRBbmltYWw6IHRoaXMuc2VsZWN0ZWRBbmltYWwgfSk7XG4gICAgICB9LFxuICAgICk7XG4gICAgY29uc3QgdGl0bGVCdG4gPSB0aGlzLm1ha2VNb2RhbEJ1dHRvbihcbiAgICAgIHcgLyAyICsgYnRuVyAqIDAuNTYsXG4gICAgICBidG5ZLFxuICAgICAgYnRuVyxcbiAgICAgIGJ0bkgsXG4gICAgICAnXHUzMEFEXHUzMEUzXHUzMEU5XHUzMDkyXHUzMDRCXHUzMDQ4XHUzMDhCJyxcbiAgICAgIFBBTEVUVEUucGFyY2htZW50LFxuICAgICAgUEFMRVRURS5icm93bklua0hleCxcbiAgICAgICgpID0+IHtcbiAgICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnLCB7IHNlbGVjdGVkQW5pbWFsOiB0aGlzLnNlbGVjdGVkQW5pbWFsIH0pO1xuICAgICAgfSxcbiAgICApO1xuXG4gICAgY29udGFpbmVyLmFkZChbcmVwbGF5QnRuLCB0aXRsZUJ0bl0pO1xuICB9XG5cbiAgcHJpdmF0ZSBtYWtlTW9kYWxCdXR0b24oXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICB3OiBudW1iZXIsXG4gICAgaDogbnVtYmVyLFxuICAgIGxhYmVsOiBzdHJpbmcsXG4gICAgZmlsbENvbG9yOiBudW1iZXIsXG4gICAgdGV4dENvbG9yOiBzdHJpbmcsXG4gICAgb25DbGljazogKCkgPT4gdm9pZCxcbiAgKTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB7XG4gICAgY29uc3QgYyA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KTtcbiAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBnLmZpbGxTdHlsZSgweDRlMzYyOSwgMC4yMik7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoLXcgLyAyLCAtaCAvIDIgKyA0LCB3LCBoLCAyMCk7XG4gICAgZy5maWxsU3R5bGUoZmlsbENvbG9yLCAxKTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCgtdyAvIDIsIC1oIC8gMiwgdywgaCwgMjApO1xuICAgIGcubGluZVN0eWxlKDMsIFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoLXcgLyAyLCAtaCAvIDIsIHcsIGgsIDIwKTtcblxuICAgIGNvbnN0IHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgbGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiB0aGlzLmxheW91dC5jb21wYWN0ID8gJzE1cHgnIDogJzE4cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IHRleHRDb2xvcixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCB6ID0gdGhpcy5hZGQuem9uZSgwLCAwLCB3LCBoKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgei5vbigncG9pbnRlcmRvd24nLCBvbkNsaWNrKTtcbiAgICB6Lm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGMsIHNjYWxlOiAxLjA0LCBkdXJhdGlvbjogODAgfSkpO1xuICAgIHoub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBjLCBzY2FsZTogMS4wLCBkdXJhdGlvbjogODAgfSkpO1xuXG4gICAgYy5hZGQoW2csIHQsIHpdKTtcbiAgICByZXR1cm4gYztcbiAgfVxuXG4gIHByaXZhdGUgc3luY1dpbmRvd0dhbWUoKTogdm9pZCB7XG4gICAgaWYgKCF3aW5kb3cuZ2FtZSkgcmV0dXJuO1xuICAgIGNvbnN0IGh1bWFuID0gdGhpcy5wbGF5ZXJzWzBdO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlID0ge1xuICAgICAgc2NyZWVuOiB0aGlzLnBoYXNlID09PSAnZ2FtZW92ZXInID8gJ2dhbWVvdmVyJyA6ICdwbGF5aW5nJyxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgbGl2ZXM6IGh1bWFuPy5maW5pc2hlZFJhbmsgPT09IDQgPyAwIDogMSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBhbmltYWxJZDogdGhpcy5zZWxlY3RlZEFuaW1hbCxcbiAgICAgICAgbmFtZTogaHVtYW4/Lm5hbWUgPz8gQU5JTUFMU1t0aGlzLnNlbGVjdGVkQW5pbWFsXS5uYW1lLFxuICAgICAgICBoYW5kQ291bnQ6IGh1bWFuPy5oYW5kLmxlbmd0aCA/PyAwLFxuICAgICAgICBoYXNKb2tlcjogQm9vbGVhbihodW1hbj8uaGFuZC5zb21lKChjKSA9PiBjLmlzSm9rZXIpKSxcbiAgICAgICAgZmluaXNoZWRSYW5rOiBodW1hbj8uZmluaXNoZWRSYW5rID8/IG51bGwsXG4gICAgICB9LFxuICAgICAgY3VycmVudFR1cm46IHRoaXMuY3VycmVudFR1cm4sXG4gICAgICB0dXJuQ291bnQ6IHRoaXMudHVybkNvdW50LFxuICAgICAgYWN0aXZlUGxheWVyczogY291bnRBY3RpdmVQbGF5ZXJzKHRoaXMucGxheWVycyksXG4gICAgICBwaGFzZTogdGhpcy5waGFzZSxcbiAgICAgIG11dGVkOiBnYW1lQXVkaW8uaXNNdXRlZCgpLFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDQVJEX1NQRUNJRVMsIENBUkRfU1VJVFMgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgeyBDQVJEX0ZSQU1FX0pPS0VSLCBjYXJkRmFjZUZyYW1lIH0gZnJvbSAnLi9jYXJkVGV4dHVyZXMnO1xuaW1wb3J0IHR5cGUgeyBDYXJkRGF0YSwgUGxheWVyU3RhdGUsIFNlYXRJbmRleCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgZnVuY3Rpb24gc2h1ZmZsZUFycmF5PFQ+KGFycjogVFtdKTogVFtdIHtcbiAgY29uc3Qgb3V0ID0gWy4uLmFycl07XG4gIGZvciAobGV0IGkgPSBvdXQubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBjb25zdCB0bXAgPSBvdXRbaV07XG4gICAgb3V0W2ldID0gb3V0W2pdO1xuICAgIG91dFtqXSA9IHRtcDtcbiAgfVxuICByZXR1cm4gb3V0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRGVjaygpOiBDYXJkRGF0YVtdIHtcbiAgY29uc3QgY2FyZHM6IENhcmREYXRhW10gPSBbXTtcbiAgZm9yIChjb25zdCBzdWl0IG9mIENBUkRfU1VJVFMpIHtcbiAgICBmb3IgKGNvbnN0IHNwZWNpZXMgb2YgQ0FSRF9TUEVDSUVTKSB7XG4gICAgICBjYXJkcy5wdXNoKHtcbiAgICAgICAgaWQ6IGBjXyR7c3VpdC5pZH1fJHtzcGVjaWVzLnJhbmt9YCxcbiAgICAgICAgc3VpdDogc3VpdC5pZCxcbiAgICAgICAgc3VpdFN5bWJvbDogc3VpdC5zeW1ib2wsXG4gICAgICAgIHJhbms6IHNwZWNpZXMucmFuayxcbiAgICAgICAgcmFua0xhYmVsOiBzcGVjaWVzLnJhbmtMYWJlbCxcbiAgICAgICAgaXNKb2tlcjogZmFsc2UsXG4gICAgICAgIGFuaW1hbE5hbWU6IHNwZWNpZXMubmFtZSxcbiAgICAgICAgdGV4dHVyZUtleTogY2FyZEZhY2VGcmFtZShzdWl0LmlkLCBzcGVjaWVzLnJhbmspLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG4gIGNhcmRzLnB1c2goe1xuICAgIGlkOiAnY19qb2tlcicsXG4gICAgc3VpdDogbnVsbCxcbiAgICBzdWl0U3ltYm9sOiAnJyxcbiAgICByYW5rOiAwLFxuICAgIHJhbmtMYWJlbDogJ0pPS0VSJyxcbiAgICBpc0pva2VyOiB0cnVlLFxuICAgIGFuaW1hbE5hbWU6ICdcdTMwRDBcdTMwRDAnLFxuICAgIHRleHR1cmVLZXk6IENBUkRfRlJBTUVfSk9LRVIsXG4gIH0pO1xuICByZXR1cm4gc2h1ZmZsZUFycmF5KGNhcmRzKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlYWxEZWNrVG9Gb3VyKGRlY2s6IENhcmREYXRhW10pOiBbQ2FyZERhdGFbXSwgQ2FyZERhdGFbXSwgQ2FyZERhdGFbXSwgQ2FyZERhdGFbXV0ge1xuICBjb25zdCBoYW5kczogW0NhcmREYXRhW10sIENhcmREYXRhW10sIENhcmREYXRhW10sIENhcmREYXRhW11dID0gW1tdLCBbXSwgW10sIFtdXTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBkZWNrLmxlbmd0aDsgaSsrKSB7XG4gICAgaGFuZHNbaSAlIDRdLnB1c2goZGVja1tpXSk7XG4gIH1cbiAgcmV0dXJuIGhhbmRzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZXh0cmFjdFBhaXJzKGhhbmQ6IENhcmREYXRhW10pOiB7XG4gIHBhaXJzOiBbQ2FyZERhdGEsIENhcmREYXRhXVtdO1xuICByZW1haW5pbmc6IENhcmREYXRhW107XG59IHtcbiAgY29uc3QgYnlSYW5rID0gbmV3IE1hcDxudW1iZXIsIENhcmREYXRhW10+KCk7XG4gIGNvbnN0IHJlbWFpbmluZzogQ2FyZERhdGFbXSA9IFtdO1xuICBjb25zdCBwYWlyczogW0NhcmREYXRhLCBDYXJkRGF0YV1bXSA9IFtdO1xuXG4gIGZvciAoY29uc3QgY2FyZCBvZiBoYW5kKSB7XG4gICAgaWYgKGNhcmQuaXNKb2tlcikge1xuICAgICAgcmVtYWluaW5nLnB1c2goY2FyZCk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgY29uc3QgbGlzdCA9IGJ5UmFuay5nZXQoY2FyZC5yYW5rKSA/PyBbXTtcbiAgICBsaXN0LnB1c2goY2FyZCk7XG4gICAgYnlSYW5rLnNldChjYXJkLnJhbmssIGxpc3QpO1xuICB9XG5cbiAgZm9yIChjb25zdCBbLCBsaXN0XSBvZiBieVJhbmspIHtcbiAgICB3aGlsZSAobGlzdC5sZW5ndGggPj0gMikge1xuICAgICAgY29uc3QgYSA9IGxpc3Quc2hpZnQoKSE7XG4gICAgICBjb25zdCBiID0gbGlzdC5zaGlmdCgpITtcbiAgICAgIHBhaXJzLnB1c2goW2EsIGJdKTtcbiAgICB9XG4gICAgaWYgKGxpc3QubGVuZ3RoID09PSAxKSB7XG4gICAgICByZW1haW5pbmcucHVzaChsaXN0WzBdKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4geyBwYWlycywgcmVtYWluaW5nOiBzaHVmZmxlQXJyYXkocmVtYWluaW5nKSB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmluZFBhaXJJbmRleChoYW5kOiBDYXJkRGF0YVtdLCBkcmF3bkNhcmQ6IENhcmREYXRhKTogbnVtYmVyIHtcbiAgaWYgKGRyYXduQ2FyZC5pc0pva2VyKSByZXR1cm4gLTE7XG4gIHJldHVybiBoYW5kLmZpbmRJbmRleCgoYykgPT4gIWMuaXNKb2tlciAmJiBjLnJhbmsgPT09IGRyYXduQ2FyZC5yYW5rKTtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHRoZSBuZXh0IGFjdGl2ZSBzZWF0IGNsb2Nrd2lzZSBmcm9tIGBmcm9tU2VhdGAgKGV4Y2x1ZGluZyBgZnJvbVNlYXRgKSxcbiAqIG9yIG51bGwgaWYgbm8gb3RoZXIgYWN0aXZlIHNlYXQgZXhpc3RzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0TmV4dEFjdGl2ZVNlYXQocGxheWVyczogUGxheWVyU3RhdGVbXSwgZnJvbVNlYXQ6IFNlYXRJbmRleCk6IFNlYXRJbmRleCB8IG51bGwge1xuICBmb3IgKGxldCBvZmZzZXQgPSAxOyBvZmZzZXQgPD0gMzsgb2Zmc2V0KyspIHtcbiAgICBjb25zdCBjYW5kaWRhdGUgPSAoKGZyb21TZWF0ICsgb2Zmc2V0KSAlIDQpIGFzIFNlYXRJbmRleDtcbiAgICBjb25zdCBwID0gcGxheWVyc1tjYW5kaWRhdGVdO1xuICAgIGlmIChwICYmIHAuZmluaXNoZWRSYW5rID09PSBudWxsICYmIHAuaGFuZC5sZW5ndGggPiAwKSB7XG4gICAgICByZXR1cm4gY2FuZGlkYXRlO1xuICAgIH1cbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvdW50QWN0aXZlUGxheWVycyhwbGF5ZXJzOiBQbGF5ZXJTdGF0ZVtdKTogbnVtYmVyIHtcbiAgcmV0dXJuIHBsYXllcnMuZmlsdGVyKChwKSA9PiBwLmZpbmlzaGVkUmFuayA9PT0gbnVsbCAmJiBwLmhhbmQubGVuZ3RoID4gMCkubGVuZ3RoO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGdhbWVBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IEFOSU1BTF9MSVNULCBBTklNQUxTLCBGT05UX0ZBTUlMWSwgUEFMRVRURSB9IGZyb20gJy4uL2NvbmZpZyc7XG5pbXBvcnQgeyBnZXRDYWNoZWRTdGF0cyB9IGZyb20gJy4uL3N0b3JhZ2UnO1xuaW1wb3J0IHR5cGUgeyBBbmltYWxJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIENoYXJDYXJkVUkge1xuICBpZDogQW5pbWFsSWQ7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcG9ydHJhaXQ6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3BlY2llc1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBjaGVja0JhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgY2FyZFc6IG51bWJlcjtcbiAgY2FyZEg6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFRpdGxlU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNlbGVjdGVkQW5pbWFsOiBBbmltYWxJZCA9ICdyYWJiaXQnO1xuICBwcml2YXRlIHN0YXJ0aW5nID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGRlY29yQ2FyZHM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgdGl0bGVDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHRpdGxlUmliYm9uITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHRpdGxlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN1YnRpdGxlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHByb21wdFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzdGF0c1RleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIGNoYXJDYXJkczogQ2hhckNhcmRVSVtdID0gW107XG4gIHByaXZhdGUgc3RhcnRCdG5Db250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHN0YXJ0QnRuQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3RhcnRCdG5UZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc3RhcnRCdG5IaXQhOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcblxuICBwcml2YXRlIG11dGVDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIG11dGVCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtdXRlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgbGFzdEdhbWVwYWREaXIgPSAwO1xuICBwcml2YXRlIGxhc3RHYW1lcGFkQ29uZmlybSA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdUaXRsZVNjZW5lJyk7XG4gIH1cblxuICBpbml0KGRhdGE/OiB7IHNlbGVjdGVkQW5pbWFsPzogQW5pbWFsSWQgfSk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRpbmcgPSBmYWxzZTtcbiAgICBpZiAoZGF0YT8uc2VsZWN0ZWRBbmltYWwpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRBbmltYWwgPSBkYXRhLnNlbGVjdGVkQW5pbWFsO1xuICAgIH1cbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoUEFMRVRURS53b29kQmcpO1xuICAgIHRoaXMuY2hhckNhcmRzID0gW107XG4gICAgdGhpcy5kZWNvckNhcmRzID0gW107XG5cbiAgICAvLyAxLiBMaXZlIGNvenkgZm9yZXN0IHRhYmxlIGJhY2tncm91bmRcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmdfZm9yZXN0X3RhYmxlJykuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyAyLiBHZW50bHkgZmxvYXRpbmcgZGVjb3JhdGl2ZSBjYXJkcyBhcm91bmQgb3V0ZXIgY29ybmVyc1xuICAgIGNvbnN0IGRlY29yRnJhbWVzID0gWydmYWNlX2hlYXJ0XzEnLCAnZmFjZV9zcGFkZV8xMycsICdmYWNlX2RpYW1vbmRfNycsICdqb2tlciddO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZGVjb3JGcmFtZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGNhcmQgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY2FyZHNfc2hlZXQnLCBkZWNvckZyYW1lc1tpXSkuc2V0QWxwaGEoMC44OCk7XG4gICAgICB0aGlzLmRlY29yQ2FyZHMucHVzaChjYXJkKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGNhcmQsXG4gICAgICAgIHk6ICcrPTgnLFxuICAgICAgICBhbmdsZTogaSAlIDIgPT09IDAgPyAnKz00JyA6ICctPTQnLFxuICAgICAgICBkdXJhdGlvbjogMjQwMCArIGkgKiAzNTAsXG4gICAgICAgIHlveW86IHRydWUsXG4gICAgICAgIHJlcGVhdDogLTEsXG4gICAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyAzLiBUaXRsZSByaWJib24gJiBoZWFkZXJcbiAgICB0aGlzLnRpdGxlQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIHRoaXMudGl0bGVSaWJib24gPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMudGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xMCwgJ1x1MzA4Mlx1MzA4QVx1MzBEMVx1MzBDMVx1MzBEMFx1MzBEMFx1NjI5Q1x1MzA0RCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnNDJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgICAgc3Ryb2tlOiAnI2ZmZjhlYycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5zdWJ0aXRsZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMjYsICdcdTY4RUVcdTMwNkVcdTMwNkFcdTMwNEJcdTMwN0VcdTMwNjggNFx1NEVCQVx1NUJGRVx1NjIyNlx1MzBBQlx1MzBGQ1x1MzBDOVx1MzBCMlx1MzBGQ1x1MzBFMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5zb2Z0QnJvd25IZXgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMudGl0bGVDb250YWluZXIuYWRkKFt0aGlzLnRpdGxlUmliYm9uLCB0aGlzLnRpdGxlVGV4dCwgdGhpcy5zdWJ0aXRsZVRleHRdKTtcblxuICAgIC8vIDQuIENoYXJhY3RlciBzZWxlY3Rpb24gcHJvbXB0XG4gICAgdGhpcy5wcm9tcHRUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTMwQURcdTMwRTNcdTMwRTlcdTMwQUZcdTMwQkZcdTMwRkNcdTMwOTJcdTMwNDhcdTMwODlcdTMwOTNcdTMwNjdcdTMwNkQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IFBBTEVUVEUuYnJvd25JbmtIZXgsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjU1LCAyNDgsIDIzNiwgMC44OCknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDE2LCB5OiA2IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgLy8gNS4gRm91ciBjaGFyYWN0ZXIgc2VsZWN0aW9uIGNhcmRzXG4gICAgZm9yIChjb25zdCBpZCBvZiBBTklNQUxfTElTVCkge1xuICAgICAgY29uc3QgbWV0YSA9IEFOSU1BTFNbaWRdO1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgcG9ydHJhaXQgPSB0aGlzLmFkZC5zcHJpdGUoMCwgMCwgbWV0YS5zcHJpdGVLZXksIDApLnNldE9yaWdpbigwLjUsIDEpO1xuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBtZXRhLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBjb25zdCBzcGVjaWVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIG1ldGEuc3BlY2llcywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRkFNSUxZLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IFBBTEVUVEUuc29mdEJyb3duSGV4LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBjb25zdCBjaGVja0JhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJ1x1MzA0OFx1MzA4OVx1MzA5M1x1MzA2MFx1RkYwMScsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBtZXRhLmFjY2VudEhleCxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDMgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtiZywgcG9ydHJhaXQsIG5hbWVUZXh0LCBzcGVjaWVzVGV4dCwgY2hlY2tCYWRnZV0pO1xuXG4gICAgICBjb25zdCBjYXJkVUk6IENoYXJDYXJkVUkgPSB7XG4gICAgICAgIGlkLFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIGJnLFxuICAgICAgICBwb3J0cmFpdCxcbiAgICAgICAgbmFtZVRleHQsXG4gICAgICAgIHNwZWNpZXNUZXh0LFxuICAgICAgICBjaGVja0JhZGdlLFxuICAgICAgICBjYXJkVzogMTUwLFxuICAgICAgICBjYXJkSDogMTg1LFxuICAgICAgfTtcbiAgICAgIHRoaXMuY2hhckNhcmRzLnB1c2goY2FyZFVJKTtcbiAgICB9XG5cbiAgICAvLyA2LiBTdGFydCBidXR0b25cbiAgICB0aGlzLnN0YXJ0QnRuQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIHRoaXMuc3RhcnRCdG5CZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5zdGFydEJ0blRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1MzBCMlx1MzBGQ1x1MzBFMFx1MzBCOVx1MzBCRlx1MzBGQ1x1MzBDOFx1RkYwMScsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMjRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBzdHJva2U6ICcjN2EzYjJlJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLnN0YXJ0QnRuSGl0ID0gdGhpcy5hZGQuem9uZSgwLCAwLCAyNjAsIDU4KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5zdGFydEJ0bkNvbnRhaW5lci5hZGQoW3RoaXMuc3RhcnRCdG5CZywgdGhpcy5zdGFydEJ0blRleHQsIHRoaXMuc3RhcnRCdG5IaXRdKTtcblxuICAgIHRoaXMuc3RhcnRCdG5IaXQub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogdGhpcy5zdGFydEJ0bkNvbnRhaW5lciwgc2NhbGU6IDEuMDUsIGR1cmF0aW9uOiAxMDAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5zdGFydEJ0bkhpdC5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IHRoaXMuc3RhcnRCdG5Db250YWluZXIsIHNjYWxlOiAxLjAsIGR1cmF0aW9uOiAxMDAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5zdGFydEJ0bkhpdC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnRyaWdnZXJTdGFydCgpO1xuICAgIH0pO1xuXG4gICAgLy8gNy4gTGlmZXRpbWUgc3RhdHMgbGluZSAoc2hvd24gaWYgcGxheWVkIGF0IGxlYXN0IG9uY2UpXG4gICAgY29uc3Qgc3RhdHMgPSBnZXRDYWNoZWRTdGF0cygpO1xuICAgIGNvbnN0IHN0YXRzTGFiZWwgPVxuICAgICAgc3RhdHMuZ2FtZXNQbGF5ZWQgPiAwXG4gICAgICAgID8gYFx1MzA1M1x1MzA4Q1x1MzA3RVx1MzA2N1x1MzA2RVx1MzA0RFx1MzA4RFx1MzA0Rlx1RkYxQSR7c3RhdHMuZ2FtZXNQbGF5ZWR9XHU2MjI2ICR7c3RhdHMud2luc31cdTUyRERcdUZGMDhcdTY3MDBcdTlBRDggJHtzdGF0cy5iZXN0UmFuayA/PyAnLSd9XHU0RjREXHVGRjA5YFxuICAgICAgICA6ICc0XHU0RUJBXHU1QkZFXHU2MjI2IFx1MzBGQiBcdTgxRUFcdTUyMDZcdTRFRTVcdTU5MTZcdTMwNkZDUFVcdUZGMDEnO1xuICAgIHRoaXMuc3RhdHNUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIHN0YXRzTGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9GQU1JTFksXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogUEFMRVRURS5icm93bklua0hleCxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNTUsIDI0OCwgMjM2LCAwLjgyKScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTIsIHk6IDQgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyA4LiBUb3AtcmlnaHQgYXVkaW8gbXV0ZSBidXR0b25cbiAgICB0aGlzLm11dGVDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCk7XG4gICAgdGhpcy5tdXRlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMubXV0ZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgZ2FtZUF1ZGlvLmlzTXV0ZWQoKSA/ICdcdUQ4M0RcdUREMDcgXHUzMEFBXHUzMEQ1JyA6ICdcdUQ4M0RcdUREMEEgXHUzMDRBXHUzMDY4Jywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0ZBTUlMWSxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBQQUxFVFRFLmJyb3duSW5rSGV4LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBtdXRlWm9uZSA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgOTYsIDQ0KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5tdXRlQ29udGFpbmVyLmFkZChbdGhpcy5tdXRlQmcsIHRoaXMubXV0ZVRleHQsIG11dGVab25lXSk7XG4gICAgbXV0ZVpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IGdhbWVBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLm11dGVUZXh0LnNldFRleHQobXV0ZWQgPyAnXHVEODNEXHVERDA3IFx1MzBBQVx1MzBENScgOiAnXHVEODNEXHVERDBBIFx1MzA0QVx1MzA2OCcpO1xuICAgICAgaWYgKCFtdXRlZCkgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBjb250cm9sc1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUxFRlQnLCAoKSA9PiB0aGlzLmN5Y2xlU2VsZWN0aW9uKC0xKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tQScsICgpID0+IHRoaXMuY3ljbGVTZWxlY3Rpb24oLTEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1SSUdIVCcsICgpID0+IHRoaXMuY3ljbGVTZWxlY3Rpb24oMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUQnLCAoKSA9PiB0aGlzLmN5Y2xlU2VsZWN0aW9uKDEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1FTlRFUicsICgpID0+IHRoaXMudHJpZ2dlclN0YXJ0KCkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLVNQQUNFJywgKCkgPT4gdGhpcy50cmlnZ2VyU3RhcnQoKSk7XG5cbiAgICAvLyBGaXJzdCBwb2ludGVyIHVubG9jayBmb3IgQkdNXG4gICAgdGhpcy5pbnB1dC5vbmNlKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIH0pO1xuXG4gICAgLy8gTGF5b3V0ICYgcmVzaXplIGhhbmRsaW5nXG4gICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgY29uc3Qgb25SZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0U2NlbmUoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZWZyZXNoU2VsZWN0aW9uVmlzdWFscygpO1xuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgfVxuXG4gIHVwZGF0ZSgpOiB2b2lkIHtcbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHN1cHBvcnQgb24gdGl0bGUgc2NyZWVuXG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgY29uc3QgcGFkID0gcGFkc1swXTtcbiAgICBpZiAocGFkKSB7XG4gICAgICBjb25zdCBheGlzWCA9IHBhZC5heGVzWzBdID8/IDA7XG4gICAgICBjb25zdCBkcGFkTGVmdCA9IHBhZC5idXR0b25zWzE0XT8ucHJlc3NlZDtcbiAgICAgIGNvbnN0IGRwYWRSaWdodCA9IHBhZC5idXR0b25zWzE1XT8ucHJlc3NlZDtcbiAgICAgIGNvbnN0IGRpciA9IGF4aXNYIDwgLTAuNSB8fCBkcGFkTGVmdCA/IC0xIDogYXhpc1ggPiAwLjUgfHwgZHBhZFJpZ2h0ID8gMSA6IDA7XG4gICAgICBpZiAoZGlyICE9PSAwICYmIGRpciAhPT0gdGhpcy5sYXN0R2FtZXBhZERpcikge1xuICAgICAgICB0aGlzLmN5Y2xlU2VsZWN0aW9uKGRpcik7XG4gICAgICB9XG4gICAgICB0aGlzLmxhc3RHYW1lcGFkRGlyID0gZGlyO1xuXG4gICAgICBjb25zdCBjb25maXJtID0gQm9vbGVhbihwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCB8fCBwYWQuYnV0dG9uc1s5XT8ucHJlc3NlZCk7XG4gICAgICBpZiAoY29uZmlybSAmJiAhdGhpcy5sYXN0R2FtZXBhZENvbmZpcm0pIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyU3RhcnQoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGFzdEdhbWVwYWRDb25maXJtID0gY29uZmlybTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGN5Y2xlU2VsZWN0aW9uKGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBjb25zdCBpZHggPSBBTklNQUxfTElTVC5pbmRleE9mKHRoaXMuc2VsZWN0ZWRBbmltYWwpO1xuICAgIGNvbnN0IG5leHRJZHggPSAoaWR4ICsgZGVsdGEgKyBBTklNQUxfTElTVC5sZW5ndGgpICUgQU5JTUFMX0xJU1QubGVuZ3RoO1xuICAgIHRoaXMuc2VsZWN0Q2hhcmFjdGVyKEFOSU1BTF9MSVNUW25leHRJZHhdKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RDaGFyYWN0ZXIoaWQ6IEFuaW1hbElkKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZEFuaW1hbCA9IGlkO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCd0aWNrJyk7XG4gICAgdGhpcy5yZWZyZXNoU2VsZWN0aW9uVmlzdWFscygpO1xuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyU3RhcnQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhcnRpbmcpIHJldHVybjtcbiAgICB0aGlzLnN0YXJ0aW5nID0gdHJ1ZTtcbiAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnN0YXJ0QnRuQ29udGFpbmVyLFxuICAgICAgc2NhbGU6IDAuOTQsXG4gICAgICBkdXJhdGlvbjogODAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnNjZW5lLnN0YXJ0KCdHYW1lU2NlbmUnLCB7IHNlbGVjdGVkQW5pbWFsOiB0aGlzLnNlbGVjdGVkQW5pbWFsIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0U2NlbmUodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjb21wYWN0ID0gaCA8IDQ2MCB8fCB3IDwgNjQwO1xuXG4gICAgLy8gQ292ZXItZml0IGJhY2tncm91bmRcbiAgICBjb25zdCBiZ1NjYWxlID0gTWF0aC5tYXgodyAvIDIwNDgsIGggLyAxMDI0KTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24odyAvIDIsIGggLyAyKS5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIC8vIERlY29yYXRpdmUgY29ybmVyIGNhcmRzXG4gICAgY29uc3QgZGVjb3JTY2FsZSA9IGNvbXBhY3QgPyAwLjI4IDogMC40MjtcbiAgICBjb25zdCBkZWNvckNvb3JkcyA9IFtcbiAgICAgIHsgeDogdyAqIDAuMDgsIHk6IGggKiAwLjIyLCBhOiAtMTQgfSxcbiAgICAgIHsgeDogdyAqIDAuOTIsIHk6IGggKiAwLjI0LCBhOiAxNSB9LFxuICAgICAgeyB4OiB3ICogMC4wOSwgeTogaCAqIDAuODAsIGE6IDEyIH0sXG4gICAgICB7IHg6IHcgKiAwLjkxLCB5OiBoICogMC43OCwgYTogLTEyIH0sXG4gICAgXTtcbiAgICB0aGlzLmRlY29yQ2FyZHMuZm9yRWFjaCgoYywgaSkgPT4ge1xuICAgICAgYy5zZXRQb3NpdGlvbihkZWNvckNvb3Jkc1tpXS54LCBkZWNvckNvb3Jkc1tpXS55KVxuICAgICAgICAuc2V0U2NhbGUoZGVjb3JTY2FsZSlcbiAgICAgICAgLnNldEFuZ2xlKGRlY29yQ29vcmRzW2ldLmEpXG4gICAgICAgIC5zZXRWaXNpYmxlKHcgPj0gNjIwKTtcbiAgICB9KTtcblxuICAgIC8vIFRpdGxlIHJpYmJvblxuICAgIGNvbnN0IHRpdGxlWSA9IGNvbXBhY3QgPyBoICogMC4xNCA6IGggKiAwLjE1O1xuICAgIHRoaXMudGl0bGVDb250YWluZXIuc2V0UG9zaXRpb24odyAvIDIsIHRpdGxlWSk7XG4gICAgY29uc3QgdGl0bGVGb250U2l6ZSA9IGNvbXBhY3QgPyAyOCA6IE1hdGgubWluKDQ0LCBNYXRoLmZsb29yKHcgKiAwLjA0MikpO1xuICAgIGNvbnN0IHN1YkZvbnRTaXplID0gY29tcGFjdCA/IDEzIDogMTY7XG4gICAgdGhpcy50aXRsZVRleHQuc2V0Rm9udFNpemUodGl0bGVGb250U2l6ZSkuc2V0WShjb21wYWN0ID8gLTggOiAtMTIpO1xuICAgIHRoaXMuc3VidGl0bGVUZXh0LnNldEZvbnRTaXplKHN1YkZvbnRTaXplKS5zZXRZKGNvbXBhY3QgPyAxOCA6IDI2KTtcblxuICAgIGNvbnN0IHJpYmJvblcgPSBNYXRoLm1pbih3IC0gMzYsIGNvbXBhY3QgPyAzNzAgOiA1MjApO1xuICAgIGNvbnN0IHJpYmJvbkggPSBjb21wYWN0ID8gNjggOiA5NjtcbiAgICB0aGlzLnRpdGxlUmliYm9uLmNsZWFyKCk7XG4gICAgdGhpcy50aXRsZVJpYmJvbi5maWxsU3R5bGUoMHg0ZTM2MjksIDAuMTYpO1xuICAgIHRoaXMudGl0bGVSaWJib24uZmlsbFJvdW5kZWRSZWN0KC1yaWJib25XIC8gMiArIDQsIC1yaWJib25IIC8gMiArIDUsIHJpYmJvblcsIHJpYmJvbkgsIDI0KTtcbiAgICB0aGlzLnRpdGxlUmliYm9uLmZpbGxTdHlsZShQQUxFVFRFLmNyZWFtLCAwLjk2KTtcbiAgICB0aGlzLnRpdGxlUmliYm9uLmZpbGxSb3VuZGVkUmVjdCgtcmliYm9uVyAvIDIsIC1yaWJib25IIC8gMiwgcmliYm9uVywgcmliYm9uSCwgMjQpO1xuICAgIHRoaXMudGl0bGVSaWJib24ubGluZVN0eWxlKDMuNSwgUEFMRVRURS5icm93bkluaywgMSk7XG4gICAgdGhpcy50aXRsZVJpYmJvbi5zdHJva2VSb3VuZGVkUmVjdCgtcmliYm9uVyAvIDIsIC1yaWJib25IIC8gMiwgcmliYm9uVywgcmliYm9uSCwgMjQpO1xuXG4gICAgLy8gUHJvbXB0IGxhYmVsXG4gICAgY29uc3QgcHJvbXB0WSA9IGNvbXBhY3QgPyBoICogMC4zMCA6IGggKiAwLjMwO1xuICAgIHRoaXMucHJvbXB0VGV4dC5zZXRQb3NpdGlvbih3IC8gMiwgcHJvbXB0WSkuc2V0Rm9udFNpemUoY29tcGFjdCA/IDE0IDogMTgpO1xuXG4gICAgLy8gNCBDaGFyYWN0ZXIgY2FyZHNcbiAgICBjb25zdCBnYXAgPSBjb21wYWN0ID8gMTAgOiAxODtcbiAgICBjb25zdCBtYXhUb3RhbFcgPSBNYXRoLm1pbih3IC0gMjgsIGNvbXBhY3QgPyA2ODAgOiA3NjApO1xuICAgIGNvbnN0IGNhcmRXID0gTWF0aC5taW4oY29tcGFjdCA/IDEzMCA6IDE2NCwgKG1heFRvdGFsVyAtIGdhcCAqIDMpIC8gNCk7XG4gICAgY29uc3QgY2FyZEggPSBjb21wYWN0ID8gTWF0aC5taW4oMTQ4LCBoICogMC4zNykgOiBNYXRoLm1pbigyMDUsIGggKiAwLjMyKTtcbiAgICBjb25zdCBjYXJkc1kgPSBjb21wYWN0ID8gaCAqIDAuNTQgOiBoICogMC41MztcbiAgICBjb25zdCBzdGFydFggPSB3IC8gMiAtICgoY2FyZFcgKiA0ICsgZ2FwICogMykgLyAyKSArIGNhcmRXIC8gMjtcblxuICAgIHRoaXMuY2hhckNhcmRzLmZvckVhY2goKGNhcmQsIGkpID0+IHtcbiAgICAgIGNhcmQuY2FyZFcgPSBjYXJkVztcbiAgICAgIGNhcmQuY2FyZEggPSBjYXJkSDtcbiAgICAgIGNhcmQuY29udGFpbmVyLnNldFBvc2l0aW9uKHN0YXJ0WCArIGkgKiAoY2FyZFcgKyBnYXApLCBjYXJkc1kpO1xuXG4gICAgICBjb25zdCBtZXRhID0gQU5JTUFMU1tjYXJkLmlkXTtcbiAgICAgIGNvbnN0IHRhcmdldFBvcnRyYWl0SCA9IGNhcmRIICogMC41NjtcbiAgICAgIGNvbnN0IHBTY2FsZSA9IHRhcmdldFBvcnRyYWl0SCAvIG1ldGEub3BhcXVlSGVpZ2h0UHg7XG4gICAgICBjYXJkLnBvcnRyYWl0LnNldFBvc2l0aW9uKDAsIGNhcmRIICogMC4xNCkuc2V0U2NhbGUocFNjYWxlKTtcblxuICAgICAgY2FyZC5uYW1lVGV4dFxuICAgICAgICAuc2V0UG9zaXRpb24oMCwgY2FyZEggKiAwLjI3KVxuICAgICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/IDE1IDogMjApO1xuICAgICAgY2FyZC5zcGVjaWVzVGV4dFxuICAgICAgICAuc2V0UG9zaXRpb24oMCwgY2FyZEggKiAwLjQwKVxuICAgICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/IDExIDogMTMpO1xuICAgICAgY2FyZC5jaGVja0JhZGdlXG4gICAgICAgIC5zZXRQb3NpdGlvbigwLCAtY2FyZEggLyAyICsgMilcbiAgICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAxMSA6IDEyKTtcblxuICAgICAgLy8gSW50ZXJhY3RpdmUgaGl0IGFyZWEgb24gY29udGFpbmVyXG4gICAgICBjYXJkLmNvbnRhaW5lci5yZW1vdmVJbnRlcmFjdGl2ZSgpO1xuICAgICAgY2FyZC5jb250YWluZXIuc2V0SW50ZXJhY3RpdmUoXG4gICAgICAgIG5ldyBQaGFzZXIuR2VvbS5SZWN0YW5nbGUoLWNhcmRXIC8gMiwgLWNhcmRIIC8gMiwgY2FyZFcsIGNhcmRIKSxcbiAgICAgICAgUGhhc2VyLkdlb20uUmVjdGFuZ2xlLkNvbnRhaW5zLFxuICAgICAgKTtcbiAgICAgIGNhcmQuY29udGFpbmVyLnJlbW92ZUFsbExpc3RlbmVycygncG9pbnRlcmRvd24nKTtcbiAgICAgIGNhcmQuY29udGFpbmVyLnJlbW92ZUFsbExpc3RlbmVycygncG9pbnRlcm92ZXInKTtcbiAgICAgIGNhcmQuY29udGFpbmVyLnJlbW92ZUFsbExpc3RlbmVycygncG9pbnRlcm91dCcpO1xuICAgICAgY2FyZC5jb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zZWxlY3RDaGFyYWN0ZXIoY2FyZC5pZCk7XG4gICAgICB9KTtcbiAgICAgIGNhcmQuY29udGFpbmVyLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRBbmltYWwgIT09IGNhcmQuaWQpIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBjYXJkLmNvbnRhaW5lciwgc2NhbGU6IDEuMDMsIGR1cmF0aW9uOiA5MCB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBjYXJkLmNvbnRhaW5lci5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRBbmltYWwgIT09IGNhcmQuaWQpIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBjYXJkLmNvbnRhaW5lciwgc2NhbGU6IDEuMCwgZHVyYXRpb246IDkwIH0pO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIFN0YXJ0IGJ1dHRvblxuICAgIGNvbnN0IGJ0blcgPSBjb21wYWN0ID8gMjIwIDogMjcwO1xuICAgIGNvbnN0IGJ0bkggPSBjb21wYWN0ID8gNDggOiA2MDtcbiAgICBjb25zdCBidG5ZID0gY29tcGFjdCA/IGggKiAwLjgyIDogaCAqIDAuNzk7XG4gICAgdGhpcy5zdGFydEJ0bkNvbnRhaW5lci5zZXRQb3NpdGlvbih3IC8gMiwgYnRuWSk7XG4gICAgdGhpcy5zdGFydEJ0blRleHQuc2V0Rm9udFNpemUoY29tcGFjdCA/IDIwIDogMjQpO1xuICAgIHRoaXMuc3RhcnRCdG5IaXQuc2V0U2l6ZShidG5XLCBidG5IKTtcblxuICAgIHRoaXMuc3RhcnRCdG5CZy5jbGVhcigpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5maWxsU3R5bGUoMHg3YTNiMmUsIDAuMzUpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5maWxsUm91bmRlZFJlY3QoLWJ0blcgLyAyLCAtYnRuSCAvIDIgKyA1LCBidG5XLCBidG5ILCAyOCk7XG4gICAgdGhpcy5zdGFydEJ0bkJnLmZpbGxTdHlsZShQQUxFVFRFLmNvcmFsLCAxKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcuZmlsbFJvdW5kZWRSZWN0KC1idG5XIC8gMiwgLWJ0bkggLyAyLCBidG5XLCBidG5ILCAyOCk7XG4gICAgdGhpcy5zdGFydEJ0bkJnLmxpbmVTdHlsZSgzLjUsIFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5zdHJva2VSb3VuZGVkUmVjdCgtYnRuVyAvIDIsIC1idG5IIC8gMiwgYnRuVywgYnRuSCwgMjgpO1xuXG4gICAgLy8gU3RhdHMgY2FwdGlvblxuICAgIHRoaXMuc3RhdHNUZXh0LnNldFBvc2l0aW9uKHcgLyAyLCBjb21wYWN0ID8gaCAqIDAuOTQgOiBoICogMC45MSkuc2V0Rm9udFNpemUoY29tcGFjdCA/IDEyIDogMTQpO1xuXG4gICAgLy8gTXV0ZSBidXR0b24gKHRvcC1yaWdodCwgc2FmZSBtYXJnaW4pXG4gICAgdGhpcy5tdXRlQ29udGFpbmVyLnNldFBvc2l0aW9uKHcgLSA2NCwgMzQpO1xuICAgIHRoaXMubXV0ZUJnLmNsZWFyKCk7XG4gICAgdGhpcy5tdXRlQmcuZmlsbFN0eWxlKFBBTEVUVEUuY3JlYW0sIDAuOTQpO1xuICAgIHRoaXMubXV0ZUJnLmZpbGxSb3VuZGVkUmVjdCgtNDgsIC0yMiwgOTYsIDQ0LCAxNik7XG4gICAgdGhpcy5tdXRlQmcubGluZVN0eWxlKDIuNSwgUEFMRVRURS5icm93bkluaywgMSk7XG4gICAgdGhpcy5tdXRlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTQ4LCAtMjIsIDk2LCA0NCwgMTYpO1xuXG4gICAgdGhpcy5yZWZyZXNoU2VsZWN0aW9uVmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoU2VsZWN0aW9uVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGNhcmQgb2YgdGhpcy5jaGFyQ2FyZHMpIHtcbiAgICAgIGNvbnN0IG1ldGEgPSBBTklNQUxTW2NhcmQuaWRdO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGNhcmQuaWQgPT09IHRoaXMuc2VsZWN0ZWRBbmltYWw7XG4gICAgICBjb25zdCB7IGNhcmRXLCBjYXJkSCB9ID0gY2FyZDtcblxuICAgICAgY2FyZC5iZy5jbGVhcigpO1xuICAgICAgLy8gRHJvcCBzaGFkb3dcbiAgICAgIGNhcmQuYmcuZmlsbFN0eWxlKDB4NGUzNjI5LCBpc1NlbGVjdGVkID8gMC4yNCA6IDAuMTQpO1xuICAgICAgY2FyZC5iZy5maWxsUm91bmRlZFJlY3QoLWNhcmRXIC8gMiArIDMsIC1jYXJkSCAvIDIgKyA1LCBjYXJkVywgY2FyZEgsIDE4KTtcblxuICAgICAgLy8gQ2FyZCBib2R5XG4gICAgICBjYXJkLmJnLmZpbGxTdHlsZShpc1NlbGVjdGVkID8gMHhmZmZkZjcgOiBQQUxFVFRFLnBhcmNobWVudCwgMC45Nik7XG4gICAgICBjYXJkLmJnLmZpbGxSb3VuZGVkUmVjdCgtY2FyZFcgLyAyLCAtY2FyZEggLyAyLCBjYXJkVywgY2FyZEgsIDE4KTtcblxuICAgICAgLy8gQm9yZGVyXG4gICAgICBjYXJkLmJnLmxpbmVTdHlsZShpc1NlbGVjdGVkID8gNC41IDogMi41LCBpc1NlbGVjdGVkID8gbWV0YS5hY2NlbnRDb2xvciA6IFBBTEVUVEUuYnJvd25JbmssIDEpO1xuICAgICAgY2FyZC5iZy5zdHJva2VSb3VuZGVkUmVjdCgtY2FyZFcgLyAyLCAtY2FyZEggLyAyLCBjYXJkVywgY2FyZEgsIDE4KTtcblxuICAgICAgY2FyZC5wb3J0cmFpdC5zZXRGcmFtZShpc1NlbGVjdGVkID8gMyA6IDApO1xuICAgICAgY2FyZC5jaGVja0JhZGdlLnNldFZpc2libGUoaXNTZWxlY3RlZCk7XG4gICAgICBjYXJkLmNvbnRhaW5lci5zZXRTY2FsZShpc1NlbGVjdGVkID8gMS4wNSA6IDEuMCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2luZG93R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgY29uc3QgbWV0YSA9IEFOSU1BTFNbdGhpcy5zZWxlY3RlZEFuaW1hbF07XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAxLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIGFuaW1hbElkOiB0aGlzLnNlbGVjdGVkQW5pbWFsLFxuICAgICAgICBuYW1lOiBtZXRhLm5hbWUsXG4gICAgICAgIGhhbmRDb3VudDogMCxcbiAgICAgICAgaGFzSm9rZXI6IGZhbHNlLFxuICAgICAgICBmaW5pc2hlZFJhbms6IG51bGwsXG4gICAgICB9LFxuICAgICAgY3VycmVudFR1cm46IDAsXG4gICAgICB0dXJuQ291bnQ6IDAsXG4gICAgICBhY3RpdmVQbGF5ZXJzOiA0LFxuICAgICAgcGhhc2U6ICd0aXRsZScsXG4gICAgICBtdXRlZDogZ2FtZUF1ZGlvLmlzTXV0ZWQoKSxcbiAgICB9O1xuICAgIHdpbmRvdy5nYW1lLnNlbGVjdENoYXJhY3RlciA9IChpZDogQW5pbWFsSWQpID0+IHRoaXMuc2VsZWN0Q2hhcmFjdGVyKGlkKTtcbiAgICB3aW5kb3cuZ2FtZS5zdGFydEdhbWUgPSAoKSA9PiB0aGlzLnRyaWdnZXJTdGFydCgpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQ0VaLE1BQU0sY0FDWDtBQUVLLE1BQU0sVUFBVTtBQUFBLElBQ3JCLFFBQVE7QUFBQSxJQUNSLE9BQU87QUFBQSxJQUNQLFVBQVU7QUFBQSxJQUNWLFdBQVc7QUFBQSxJQUNYLGNBQWM7QUFBQSxJQUNkLFVBQVU7QUFBQSxJQUNWLGFBQWE7QUFBQSxJQUNiLFdBQVc7QUFBQSxJQUNYLGNBQWM7QUFBQSxJQUNkLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLE9BQU87QUFBQSxJQUNQLFVBQVU7QUFBQSxJQUNWLFlBQVk7QUFBQSxJQUNaLE9BQU87QUFBQSxJQUNQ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UixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsUUFDTixVQUFVO0FBQUEsUUFDVixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxVQUFVO0FBQUEsUUFDVixjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxJQUNUO0FBQUEsSUFDQSxJQUFJLFNBQWlCO0FBQ25CLFlBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsWUFBTSxLQUFLLE1BQU87QUFDbEIsVUFBSSxNQUFNLFlBQVksSUFBSTtBQUMxQixlQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixlQUFPO0FBQ1AsYUFBSyxLQUFLLEtBQUssRUFBRTtBQUFBLE1BQ25CO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUNOLFdBQUssS0FBSyxNQUFNO0FBQUEsSUFDbEI7QUFBQSxJQUNBLFNBQVM7QUFDUCxXQUFLLEtBQUssS0FBSztBQUFBLElBQ2pCO0FBQUEsRUFDRjsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
