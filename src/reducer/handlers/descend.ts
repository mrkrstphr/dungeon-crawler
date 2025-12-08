import { GRID_HEIGHT, GRID_WIDTH } from '../../constants';
import { generateMap } from '../../lib/generateMap';
import {
  calculateFloorStats,
  calculateGameStats,
  findPlayer,
} from '../../lib/map';
import type { GameState } from '../../types';

export function descendHandler(state: GameState): GameState {
  const nextMap = generateMap(GRID_WIDTH, GRID_HEIGHT);
  const playerPos = findPlayer(nextMap);

  return {
    ...state,
    mode: 'roll',
    map: nextMap,
    floor: state.floor + 1,
    currentPosition: playerPos,
    positions: [playerPos],
    messages: [
      `Welcome to floor ${state.floor + 1}. Click the die to roll.`,
      ...state.messages,
    ],
    floorStats: calculateFloorStats(nextMap),
    gameStats: calculateGameStats(state.gameStats, state.floorStats),
  };
}
