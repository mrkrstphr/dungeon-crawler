import { version } from '../package.json';
import { GRID_HEIGHT, GRID_WIDTH } from './constants';
import { generateMap } from './lib/generateMap';
import { calculateFloorStats, findPlayer } from './lib/map';
import type { Achievement, GameState, Settings } from './types';

export const defaultSettings: Settings = {
  instantRoll: false,
  moveAnyDirection: false,
  movementSpeed: 1,
};

export const availableAchievements = [
  {
    id: 'FS',
    name: 'First Steps',
    description: 'Complete Floor 1',
    conditions: { floor: 1 },
  },
  {
    id: 'MS1',
    name: 'Monster Slayer',
    description: 'Defeat 10 monsters',
    conditions: { lifetimeMonstersDefeated: 10 },
  },
  {
    id: 'TH1',
    name: 'Treasure Hunter',
    description: 'Collect 100 coins',
    conditions: { lifetimeCoins: 100 },
  },
  {
    id: 'INV1',
    name: 'Untouchable',
    description: 'Complete a floor without taking damage',
    conditions: { levelsNoDamage: 1 },
  },
  {
    id: 'PERF1',
    name: 'Perfectionist',
    description: 'Defeat all monsters, collect all coins and treasures',
    conditions: { levels100percent: 1 },
  },
];

export const createNewGame = (
  achievementsEarned: Achievement['id'][] = [],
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
    achievementsEarned,
    recentAchievements: [],
  };
};
