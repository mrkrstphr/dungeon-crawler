import { fetchAchievements, fetchSettings } from '../../lib/localStorageState';
import { createNewGame, defaultSettings } from '../../state';
import type { GameState } from '../../types';

export function newGameHandler(): GameState {
  const achievementsEarned = fetchAchievements() || [];
  const settings = fetchSettings() || defaultSettings;

  return createNewGame(achievementsEarned, settings);
}
