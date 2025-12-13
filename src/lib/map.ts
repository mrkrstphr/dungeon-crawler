import { Tiles, type FloorStats, type GameStats, type Map } from '../types';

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

export const countCells = (map: Map, target: string): number => {
  return map.reduce(
    (count, row) => count + row.filter((cell) => cell === target).length,
    0,
  );
};

export const findPlayer = (map: Map): [number, number] => {
  const position = findCell(map, Tiles.PLAYER);
  if (!position) throw new Error('Player not found on the map');
  return position;
};

/**
 * Processes a map object and uses it to set up floor stat totals.
 * Should be called at the beginning of each floor.
 */
export const calculateFloorStats = (map: Map): FloorStats => ({
  monsters: countCells(map, 'M'),
  monstersDefeated: 0,
  coins: countCells(map, 'C'),
  coinsCollected: 0,
  treasures: countCells(map, 'T'),
  treasuresOpened: 0,
  hitsTaken: 0,
  numberOfRolls: 0,
  numberOfMoves: 0,
});

/**
 * Take our floorStats and use the information to update game stats.
 * This should be called upon floor completion.
 */
export const calculateGameStats = (
  gameStats: GameStats,
  floorStats: FloorStats,
): GameStats => ({
  lifetimeCoins: gameStats.lifetimeCoins + floorStats.coinsCollected,
  lifetimeMonstersDefeated:
    gameStats.lifetimeMonstersDefeated + floorStats.monstersDefeated,
  lifetimeHitsTaken: gameStats.lifetimeHitsTaken + floorStats.hitsTaken,
  floors100percent:
    floorStats.coinsCollected === floorStats.coins &&
    floorStats.monstersDefeated === floorStats.monsters &&
    floorStats.treasuresOpened === floorStats.treasures
      ? gameStats.floors100percent + 1
      : gameStats.floors100percent,
  floorsNoDamage:
    floorStats.hitsTaken === 0 &&
    floorStats.monstersDefeated === floorStats.monsters
      ? gameStats.floorsNoDamage + 1
      : gameStats.floorsNoDamage,
  numberOfRolls: gameStats.numberOfRolls + floorStats.numberOfRolls,
  numberOfMoves: gameStats.numberOfMoves + floorStats.numberOfMoves,
});
