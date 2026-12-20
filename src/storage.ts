import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { DEFAULT_STATS, STORAGE_KEY_STATS } from './config';
import type { SaveStats } from './types';

let cachedStats: SaveStats = { ...DEFAULT_STATS };

export function getCachedStats(): SaveStats {
  return cachedStats;
}

export async function hydrateStats(): Promise<SaveStats> {
  try {
    const raw = await loadState<Partial<SaveStats>>(STORAGE_KEY_STATS, DEFAULT_STATS);
    cachedStats = {
      gamesPlayed: Number.isFinite(raw?.gamesPlayed) ? Number(raw.gamesPlayed) : 0,
      wins: Number.isFinite(raw?.wins) ? Number(raw.wins) : 0,
      jokerLosses: Number.isFinite(raw?.jokerLosses) ? Number(raw.jokerLosses) : 0,
      bestRank:
        raw?.bestRank !== null && raw?.bestRank !== undefined && Number.isFinite(raw.bestRank)
          ? Number(raw.bestRank)
          : null,
    };
  } catch {
    cachedStats = { ...DEFAULT_STATS };
  }
  return cachedStats;
}

export async function recordMatchResult(playerRank: number): Promise<SaveStats> {
  const next: SaveStats = {
    gamesPlayed: cachedStats.gamesPlayed + 1,
    wins: cachedStats.wins + (playerRank === 1 ? 1 : 0),
    jokerLosses: cachedStats.jokerLosses + (playerRank === 4 ? 1 : 0),
    bestRank:
      cachedStats.bestRank === null ? playerRank : Math.min(cachedStats.bestRank, playerRank),
  };
  cachedStats = next;
  try {
    await saveState(STORAGE_KEY_STATS, next);
  } catch {
    // Ignore storage quota or iframe errors gracefully
  }
  return next;
}
