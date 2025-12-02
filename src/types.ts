export type Map = string[][];

export type GameState = {
  level: number;
  mode: 'roll' | 'move' | 'shop';
  map: Map;
  health: number;
  coins: number;
  positions: [number, number][];
  roll?: number;
};
