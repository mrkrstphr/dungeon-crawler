import { version } from '../package.json';
import { GRID_HEIGHT, GRID_WIDTH } from './constants';
import { generateMap } from './lib/generateMap';
import { calculateFloorStats, findPlayer } from './lib/map';
import type { GameState, Settings } from './types';

export const defaultSettings: Settings = {
  instantRoll: false,
  moveAnyDirection: false,
  movementSpeed: 1,
};

export const createNewGame = (
  settings: Settings = defaultSettings,
): GameState => {
  const map = generateMap(GRID_WIDTH, GRID_HEIGHT);
  const playerPosition = findPlayer(map);

  return {
    version,
    floor: 1,
    mode: 'roll',
    map,
    health: 20,
    coins: 0,
    currentPosition: playerPosition,
    positions: [playerPosition],
    messages: ['Welcome to the Dungeon! Click the die to roll.'],
    floorStats: calculateFloorStats(map),
    badgesEarned: [],
    gameStats: {
      lifetimeCoins: 0,
      lifetimeMonstersDefeated: 0,
      lifetimeHitsTaken: 0,
      levels100percent: 0,
      levelsNoDamage: 0,
      numberOfRolls: 0,
      numberOfMoves: 0,
    },
    settings,
  };
};
