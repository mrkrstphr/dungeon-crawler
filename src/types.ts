import type { IconProps } from './components/Icon';

export const Tiles = {
  EMPTY: '0',
  WALL_1: '1',
  WALL_2: '2',
  PLAYER: 'P',
  MONSTER: 'M',
  HEALTH: 'H',
  COIN: 'C',
  TREASURE: 'T',
  EXIT: 'X',
  WEB: 'W',
} as const;

export type TileType = (typeof Tiles)[keyof typeof Tiles];

export type Map = TileType[][];

export type GameAction =
  | { type: 'BATTLE_RESULT'; roll: number }
  | { type: 'CLEAR_ACHIEVEMENTS' }
  | { type: 'COLLECT_TREASURE' }
  | { type: 'DESCEND' }
  | { type: 'FINALIZE_ROUND' }
  | { type: 'END_BATTLE' }
  | { type: 'ROLL_DIE'; value: number }
  | { type: 'START_MOVE'; x: number; y: number }
  | { type: 'UPDATE_MOVE' }
  | { type: 'TREASURE_RESULT'; roll: number }
  | { type: 'NEW_GAME' }
  | { type: 'UPDATE_SETTINGS'; settings: Settings };

export type FloorStats = {
  monsters: number;
  monstersDefeated: number;
  coins: number;
  coinsCollected: number;
  treasures: number;
  treasuresOpened: number;
  hitsTaken: number;
  numberOfRolls: number;
  numberOfMoves: number;
};

export type GameStats = {
  lifetimeCoins: number;
  lifetimeMonstersDefeated: number;
  lifetimeHitsTaken: number;
  floors100percent: number;
  floorsNoDamage: number;
  numberOfRolls: number;
  numberOfMoves: number;
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  conditions: {
    floor?: number;
    lifetimeMonstersDefeated?: number;
    lifetimeCoins?: number;
    floorsNoDamage?: number;
    floors100percent?: number;
  };
};

export type InventoryItemTypes = 'heart';

export type InventoryItem = {
  id: InventoryItemTypes;
  name: string;
  description: string;
  icon: IconProps['type'];
  // TODO: usage information
};

export type Inventory = InventoryItem['id'][];

export type Settings = {
  instantRoll: boolean;
  moveAnyDirection: boolean;
  movementSpeed: 1 | 2 | 3;
};

export type GameMode =
  | 'battle'
  | 'battleResult'
  | 'claimTreasure'
  | 'floorComplete'
  | 'gameOver'
  | 'moving'
  | 'movementComplete'
  | 'roll'
  | 'selectMove'
  | 'shop'
  | 'treasure'
  | 'treasureResult';

export type GameState = {
  floor: number;
  mode: GameMode;
  map: Map;
  health: number;
  coins: number;
  currentPosition: [number, number];
  moveTo?: [number, number];
  roll?: number;
  messages: string[];
  version: string;
  floorStats: FloorStats;
  gameStats: GameStats;
  inventory: Inventory;
  inventorySize: number;
  achievementsEarned: Achievement['id'][];
  recentAchievements?: Achievement['id'][];
  settings: Settings;
};
