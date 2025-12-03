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

export type GameState = {
  level: number;
  mode: 'roll' | 'selectMove' | 'moving' | 'shop';
  map: Map;
  health: number;
  coins: number;
  currentPosition: [number, number];
  moveTo?: [number, number];
  positions: [number, number][];
  roll?: number;
  levelMoves: number;
  totalMoves: number;
  messages: string[];
};
