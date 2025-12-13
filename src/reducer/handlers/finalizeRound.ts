import { awardAchievements } from '../../lib/awardAchievements';
import { calculateGameStats } from '../../lib/map';
import { Tiles, type GameState } from '../../types';

export function finalizeRoundHandler(state: GameState): GameState {
  const [currentX, currentY] = state.currentPosition;
  const tile = state.map[currentY][currentX];

  if (tile === Tiles.EXIT) {
    const newGameStats = calculateGameStats(state.gameStats, state.floorStats);
    const newAchievements = awardAchievements({
      ...state,
      gameStats: newGameStats,
    });

    return {
      ...state,
      mode: 'floorComplete',
      moveTo: undefined,
      messages: [
        'You found the exit; descending to the next floor.',
        ...state.messages,
      ],
      achievementsEarned: [...state.achievementsEarned, ...newAchievements],
      recentAchievements: newAchievements,
      gameStats: newGameStats,
    };
  }

  if (tile === Tiles.MONSTER) {
    return {
      ...state,
      mode: 'battle',
      messages: [
        'You encountered a monster! Prepare for battle.',
        ...state.messages,
      ],
    };
  }

  if (tile === Tiles.TREASURE) {
    return {
      ...state,
      mode: 'treasure',
      messages: [
        "You found a treasure chest! Open it to see what's inside.",
        ...state.messages,
      ],
    };
  }

  if (tile === Tiles.WEB) {
    return {
      ...state,
      mode: 'roll',
      coins: Math.max(0, state.coins - 1),
      messages: [
        "You got caught in a web! You're stuck here for a turn, and you dropped a coin.",
        ...state.messages,
      ],
    };
  }

  return {
    ...state,
    mode: 'roll',
  };
}
