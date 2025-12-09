import { fetchSettings } from '../../lib/localStorageState';
import { createNewGame, defaultSettings } from '../../state';
import type { GameState } from '../../types';

export function newGameHandler(): GameState {
  const settings = fetchSettings() || defaultSettings;

  return createNewGame(settings);
}
