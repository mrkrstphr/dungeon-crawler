import { Tiles, type Map, type TileType } from '../types';
import { findCell, isWall } from './map';

// Determine where the player is allowed to move on the map based on their roll score
export function computeAllowedMoves(map: Map, roll: number): Set<string> {
  const allowed = new Set<string>();

  const playerPos = findCell(map, 'P');
  if (!playerPos) return allowed;

  const isEven = roll % 2 === 0;
  const directions: Array<[number, number]> = isEven
    ? [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]
    : [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ];

  // For each direction, walk straight up to roll steps.
  for (const [dx, dy] of directions) {
    let cx = playerPos[0];
    let cy = playerPos[1];

    for (let step = 1; step <= roll; step++) {
      const nx = cx + dx;
      const ny = cy + dy;

      const cell: TileType = map[ny][nx];

      // Out of bounds stops before moving further (invalid destination)
      if (ny < 0 || ny >= map.length || nx < 0 || nx >= map[0].length) {
        // If first step is OOB, no destination in this direction
        break;
      }

      // const cell: TileType = map[ny][nx];

      if (isWall(cell)) {
        // Stop right BEFORE the wall
        if (step > 1) {
          allowed.add(`${cx},${cy}`);
        }
        break;
      }

      if (
        // omg
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore - TS thinks cell is string, but we know it's TileType
        [Tiles.MONSTER, Tiles.TREASURE, Tiles.WEB, Tiles.EXIT].includes(cell)
      ) {
        // Stop ON the stoppable entity
        allowed.add(`${nx},${ny}`);
        break;
      }

      // Traversable cell: advance
      cx = nx;
      cy = ny;

      // If we reached full roll without hitting a stop, destination is final cell
      if (step === roll) {
        allowed.add(`${cx},${cy}`);
      }
    }
  }

  // Ensure we don't include current position
  allowed.delete(`${playerPos[0]},${playerPos[1]}`);
  return allowed;
}
