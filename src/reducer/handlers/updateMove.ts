import { GRID_HEIGHT, GRID_WIDTH } from '../../constants';
import { generateMap } from '../../lib/generateMap';
import {
  calculateFloorStats,
  calculateGameStats,
  findPlayer,
} from '../../lib/map';
import { Tiles, type GameState, type TileType } from '../../types';

function getNewMessagesForTurn(
  tile: TileType,
  isMovementComplete: boolean,
): string[] {
  const messages: string[] = [];

  switch (tile) {
    case Tiles.COIN:
      messages.push('You found 3 coins!');
      break;
    case Tiles.HEALTH:
      messages.push('You found a health potion! +5 Health.');
      break;
    case Tiles.MONSTER:
      messages.push('You encountered a monster! Prepare for battle.');
      return messages;
    case Tiles.TREASURE:
      messages.push(
        "You found a treasure chest! Open it to see what's inside.",
      );
      return messages;
    case Tiles.WEB:
      messages.push(
        "You got caught in a web! You're stuck here for a turn, and you dropped a coin.",
      );
      break;
  }

  if (isMovementComplete) {
    messages.push('Move complete. Click the die to roll.');
  }

  return messages;
}

// Calculate the next, incremental move towards the target position
function calculateNextMove(state: GameState): Partial<GameState> {
  if (!state.moveTo) {
    return { mode: 'roll' };
  }

  const [currentX, currentY] = state.currentPosition;
  const [targetX, targetY] = state.moveTo;

  const deltaX = targetX - currentX;
  const deltaY = targetY - currentY;

  const nextX = currentX + Math.sign(deltaX);
  const nextY = currentY + Math.sign(deltaY);

  const tile = state.map[nextY][nextX];

  // update the map to put the player at the new position
  // replace old player position with empty space
  const newMap = state.map.map((row, y) =>
    row.map((cell, x) =>
      x === currentX && y === currentY
        ? Tiles.EMPTY
        : x === nextX && y === nextY
        ? Tiles.PLAYER
        : cell,
    ),
  );

  // TODO: store this elsewhere so we can apply potions + leveling up
  const maxHealth = 20;

  if (tile === Tiles.EXIT) {
    // TODO: extract this to its own action/handler fired by Floor Complete screen
    const nextMap = generateMap(GRID_WIDTH, GRID_HEIGHT);
    const playerPos = findPlayer(nextMap);

    return {
      mode: 'floorComplete',
      moveTo: undefined,
      floorMoves: 0,
      map: nextMap,
      floor: state.floor + 1,
      currentPosition: playerPos,
      positions: [playerPos],
      messages: [
        'You found the exit; descending to the next floor. Click the die to roll.',
        ...state.messages,
      ],
      floorStats: calculateFloorStats(nextMap),
      gameStats: calculateGameStats(state.gameStats, state.floorStats),
    };
  }

  const isMovementComplete = nextX === targetX && nextY === targetY;

  // FIXME: this is gross
  const nextMode =
    tile === Tiles.MONSTER
      ? 'battle'
      : tile === Tiles.TREASURE
      ? 'treasure'
      : isMovementComplete
      ? 'roll'
      : tile === Tiles.WEB
      ? 'roll'
      : 'moving';

  return {
    mode: nextMode,
    positions: [...state.positions, [nextX, nextY]],
    currentPosition: [nextX, nextY],
    // TODO: should coins be constant or random? map assigned?
    coins:
      tile === Tiles.COIN
        ? state.coins + 3
        : tile === Tiles.WEB
        ? Math.max(0, state.coins - 1)
        : state.coins,
    // TODO: should health pickups be constant or random? map assigned?
    health:
      tile === Tiles.HEALTH
        ? Math.min(state.health + 5, maxHealth)
        : state.health,
    map: newMap,
    floorMoves: state.floorMoves + 1,
    totalMoves: state.totalMoves + 1,
    messages: [
      ...getNewMessagesForTurn(tile, isMovementComplete),
      ...state.messages,
    ].filter(Boolean) as string[],
    moveTo: isMovementComplete ? undefined : state.moveTo,
    floorStats: {
      ...state.floorStats,
      coinsCollected:
        tile === Tiles.COIN
          ? state.floorStats.coinsCollected + 1
          : state.floorStats.coinsCollected,
    },
  };
}

export function updateMoveHandler(state: GameState): GameState {
  return {
    ...state,
    ...calculateNextMove(state),
  };
}
