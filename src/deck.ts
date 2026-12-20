import { CARD_SPECIES, CARD_SUITS } from './config';
import { CARD_FRAME_JOKER, cardFaceFrame } from './cardTextures';
import type { CardData, PlayerState, SeatIndex } from './types';

export function shuffleArray<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

export function createDeck(): CardData[] {
  const cards: CardData[] = [];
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
        textureKey: cardFaceFrame(suit.id, species.rank),
      });
    }
  }
  cards.push({
    id: 'c_joker',
    suit: null,
    suitSymbol: '',
    rank: 0,
    rankLabel: 'JOKER',
    isJoker: true,
    animalName: 'ババ',
    textureKey: CARD_FRAME_JOKER,
  });
  return shuffleArray(cards);
}

export function dealDeckToFour(deck: CardData[]): [CardData[], CardData[], CardData[], CardData[]] {
  const hands: [CardData[], CardData[], CardData[], CardData[]] = [[], [], [], []];
  for (let i = 0; i < deck.length; i++) {
    hands[i % 4].push(deck[i]);
  }
  return hands;
}

export function extractPairs(hand: CardData[]): {
  pairs: [CardData, CardData][];
  remaining: CardData[];
} {
  const byRank = new Map<number, CardData[]>();
  const remaining: CardData[] = [];
  const pairs: [CardData, CardData][] = [];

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
      const a = list.shift()!;
      const b = list.shift()!;
      pairs.push([a, b]);
    }
    if (list.length === 1) {
      remaining.push(list[0]);
    }
  }

  return { pairs, remaining: shuffleArray(remaining) };
}

export function findPairIndex(hand: CardData[], drawnCard: CardData): number {
  if (drawnCard.isJoker) return -1;
  return hand.findIndex((c) => !c.isJoker && c.rank === drawnCard.rank);
}

/**
 * Returns the next active seat clockwise from `fromSeat` (excluding `fromSeat`),
 * or null if no other active seat exists.
 */
export function getNextActiveSeat(players: PlayerState[], fromSeat: SeatIndex): SeatIndex | null {
  for (let offset = 1; offset <= 3; offset++) {
    const candidate = ((fromSeat + offset) % 4) as SeatIndex;
    const p = players[candidate];
    if (p && p.finishedRank === null && p.hand.length > 0) {
      return candidate;
    }
  }
  return null;
}

export function countActivePlayers(players: PlayerState[]): number {
  return players.filter((p) => p.finishedRank === null && p.hand.length > 0).length;
}
