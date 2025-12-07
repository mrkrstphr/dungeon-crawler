import { createNewGame } from '../../state';
import type { GameState } from '../../types';

export function newGameHandler(): GameState {
  return createNewGame();
}
