import type { AnimalCharacterMeta, AnimalId, CardSpeciesMeta, CardSuitMeta, SaveStats } from './types';

export const FONT_FAMILY =
  '"Hiragino Maru Gothic ProN", "Yu Gothic", "Meiryo", "Rounded Mplus 1c", sans-serif';

export const PALETTE = {
  woodBg: 0xd8b68c,
  cream: 0xfff8ec,
  creamHex: '#fff8ec',
  parchment: 0xf7ebd5,
  parchmentHex: '#f7ebd5',
  brownInk: 0x4e3629,
  brownInkHex: '#4e3629',
  softBrown: 0x7c5a44,
  softBrownHex: '#7c5a44',
  sage: 0x89aa84,
  sageHex: '#89aa84',
  sageDark: 0x5c7d58,
  coral: 0xe6846e,
  coralHex: '#e6846e',
  coralHover: 0xf09681,
  honey: 0xe8b55d,
  honeyHex: '#e8b55d',
  lavender: 0x8e6fb8,
  lavenderHex: '#8e6fb8',
  sweatBlue: 0x7cc6f5,
};

export const ANIMALS: Record<AnimalId, AnimalCharacterMeta> = {
  rabbit: {
    id: 'rabbit',
    name: 'うさみ',
    species: 'ウサギ',
    spriteKey: 'char_rabbit',
    spritePath: 'assets/sprites/char_rabbit_4x1.png',
    frameWidth: 256,
    frameHeight: 256,
    opaqueHeightPx: 247,
    accentColor: 0xe88b84,
    accentHex: '#e88b84',
    bgTintHex: '#fff0ed',
    tagline: 'やさしい森のうさぎ',
  },
  bear: {
    id: 'bear',
    name: 'くま吉',
    species: 'クマ',
    spriteKey: 'char_bear',
    spritePath: 'assets/sprites/char_bear_4x1.png',
    frameWidth: 256,
    frameHeight: 256,
    opaqueHeightPx: 244,
    accentColor: 0x7ca678,
    accentHex: '#7ca678',
    bgTintHex: '#eef6eb',
    tagline: 'のんびり力もち',
  },
  fox: {
    id: 'fox',
    name: 'こんた',
    species: 'キツネ',
    spriteKey: 'char_fox',
    spritePath: 'assets/sprites/char_fox_4x1.png',
    frameWidth: 512,
    frameHeight: 512,
    opaqueHeightPx: 252,
    accentColor: 0xe5975a,
    accentHex: '#e5975a',
    bgTintHex: '#fff4e6',
    tagline: 'ちょっぴり策士',
  },
  squirrel: {
    id: 'squirrel',
    name: 'りすけ',
    species: 'リス',
    spriteKey: 'char_squirrel',
    spritePath: 'assets/sprites/char_squirrel_4x1.png',
    frameWidth: 256,
    frameHeight: 256,
    opaqueHeightPx: 246,
    accentColor: 0xc28a59,
    accentHex: '#c28a59',
    bgTintHex: '#faf0e4',
    tagline: '元気いっぱいの木登り',
  },
};

export const ANIMAL_LIST: AnimalId[] = ['rabbit', 'bear', 'fox', 'squirrel'];

export const CARD_SUITS: CardSuitMeta[] = [
  { id: 'spade', symbol: '♠', colorHex: '#2f2928', isRed: false, labelJa: 'スペード' },
  { id: 'heart', symbol: '♥', colorHex: '#d43f48', isRed: true, labelJa: 'ハート' },
  { id: 'diamond', symbol: '♦', colorHex: '#d43f48', isRed: true, labelJa: 'ダイヤ' },
  { id: 'club', symbol: '♣', colorHex: '#2f2928', isRed: false, labelJa: 'クラブ' },
];

export const CARD_SPECIES: CardSpeciesMeta[] = [
  { rank: 1, rankLabel: 'A', frameIndex: 0, name: 'ハリネズミ', borderColor: '#c9936b', pastelBg: '#fdf4eb' },
  { rank: 2, rankLabel: '2', frameIndex: 1, name: 'フクロウ', borderColor: '#a68265', pastelBg: '#f9f2ea' },
  { rank: 3, rankLabel: '3', frameIndex: 2, name: 'バンビ', borderColor: '#d99a6c', pastelBg: '#fef5ec' },
  { rank: 4, rankLabel: '4', frameIndex: 3, name: 'タヌキ', borderColor: '#9c7d63', pastelBg: '#f6f0e8' },
  { rank: 5, rankLabel: '5', frameIndex: 4, name: 'カエル', borderColor: '#7eb376', pastelBg: '#eff8ed' },
  { rank: 6, rankLabel: '6', frameIndex: 5, name: 'ヒヨコ', borderColor: '#e0b853', pastelBg: '#fefae8' },
  { rank: 7, rankLabel: '7', frameIndex: 6, name: 'ミケネコ', borderColor: '#d98f73', pastelBg: '#fdf2ed' },
  { rank: 8, rankLabel: '8', frameIndex: 7, name: 'シバイヌ', borderColor: '#d9a162', pastelBg: '#fef6ea' },
  { rank: 9, rankLabel: '9', frameIndex: 8, name: 'アヒル', borderColor: '#e0b04e', pastelBg: '#fef8e6' },
  { rank: 10, rankLabel: '10', frameIndex: 9, name: 'コアラ', borderColor: '#8e9ea8', pastelBg: '#f1f5f7' },
  { rank: 11, rankLabel: 'J', frameIndex: 10, name: 'カワウソ', borderColor: '#b58d72', pastelBg: '#f9f2ec' },
  { rank: 12, rankLabel: 'Q', frameIndex: 11, name: 'ネズミ', borderColor: '#b89684', pastelBg: '#faf3ef' },
  { rank: 13, rankLabel: 'K', frameIndex: -1, name: 'ライオン', borderColor: '#d99a45', pastelBg: '#fef6e4' },
];

export const DEFAULT_STATS: SaveStats = {
  gamesPlayed: 0,
  wins: 0,
  jokerLosses: 0,
  bestRank: null,
};

export const STORAGE_KEY_STATS = 'moripachi_stats_v1';
