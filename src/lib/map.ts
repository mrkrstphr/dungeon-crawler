import { Tiles, type Map } from '../types';

export const mapWidth = (map: Map) => map[0].length;
export const mapHeight = (map: Map) => map.length;

export const randomWallType = () =>
  Math.random() < 0.5 ? Tiles.WALL_1 : Tiles.WALL_2;

export const isWall = (cell: string) =>
  cell === Tiles.WALL_1 || cell === Tiles.WALL_2;

export const findCell = (map: Map, target: string): [number, number] | null => {
  for (let y = 0; y < mapHeight(map); y++) {
    for (let x = 0; x < mapWidth(map); x++) {
      if (map[y][x] === target) return [x, y];
    }
  }
  return null;
};

export const findPlayer = (map: Map): [number, number] => {
  const position = findCell(map, Tiles.PLAYER);
  if (!position) throw new Error('Player not found on the map');
  return position;
};
