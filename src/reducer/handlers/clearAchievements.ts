import type { GameState } from '../../types';

export function clearAchievementsHandler(state: GameState): GameState {
  return {
    ...state,
    achievementsEarned: [],
    recentAchievements: [],
  };
}
