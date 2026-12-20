export type AnimalId = 'rabbit' | 'bear' | 'fox' | 'squirrel';

/** 0 = neutral, 1 = nervous/sweating, 2 = shocked, 3 = joyful/agari */
export type ExpressionIndex = 0 | 1 | 2 | 3;

export type SeatIndex = 0 | 1 | 2 | 3;

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface AnimalCharacterMeta {
  id: AnimalId;
  name: string;
  species: string;
  spriteKey: string;
  spritePath: string;
  frameWidth: number;
  frameHeight: number;
  /** Opaque content pixel height inside the frame, used to normalize display scale 1:1 across all 4 sheets */
  opaqueHeightPx: number;
  accentColor: number;
  accentHex: string;
  bgTintHex: string;
  tagline: string;
}

export type CardSuit = 'spade' | 'heart' | 'diamond' | 'club';

export interface CardSuitMeta {
  id: CardSuit;
  symbol: string;
  colorHex: string;
  isRed: boolean;
  labelJa: string;
}

export interface CardSpeciesMeta {
  rank: number; // 1..13 (A..K)
  rankLabel: string; // 'A', '2'..'10', 'J', 'Q', 'K'
  frameIndex: number; // 0..11 in card_animals_4x4, -1 for standalone card_lion
  name: string;
  borderColor: string;
  pastelBg: string;
}

export interface CardData {
  id: string;
  suit: CardSuit | null; // null for Joker
  suitSymbol: string; // '♠' | '♥' | '♦' | '♣' | ''
  rank: number; // 1..13 for standard cards, 0 for Joker
  rankLabel: string; // 'A'..'K' or 'JOKER'
  isJoker: boolean;
  animalName: string;
  textureKey: string;
}

export interface PlayerState {
  seat: SeatIndex;
  animalId: AnimalId;
  name: string;
  isHuman: boolean;
  hand: CardData[];
  finishedRank: number | null; // 1, 2, 3, or 4 (loser with Joker)
  expression: ExpressionIndex;
  pairsDiscarded: number;
}

export interface SaveStats {
  gamesPlayed: number;
  wins: number;
  jokerLosses: number;
  bestRank: number | null;
}

export interface GameHandleState {
  screen: GameScreen;
  score: number;
  lives: number;
  player: {
    animalId: AnimalId;
    name: string;
    handCount: number;
    hasJoker: boolean;
    finishedRank: number | null;
  };
  currentTurn: SeatIndex;
  turnCount: number;
  activePlayers: number;
  phase: string;
  muted: boolean;
}

export interface GameHandle {
  state: GameHandleState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  selectCharacter?(id: AnimalId): void;
  startGame?(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
