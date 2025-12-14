import { Tiles, type GameState, type TileType } from '../../types';

type EndOfRoadTile =
  | typeof Tiles.MONSTER
  | typeof Tiles.TREASURE
  | typeof Tiles.WEB;

const END_OF_ROAD_TILES = [
  Tiles.MONSTER,
  Tiles.TREASURE,
  Tiles.WEB,
] as const satisfies readonly EndOfRoadTile[];

function isEndOfRoadTile(tile: TileType): tile is EndOfRoadTile {
  return END_OF_ROAD_TILES.includes(tile as EndOfRoadTile);
}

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
  }

  if (isMovementComplete) {
    messages.push('Move complete. Click the die to roll.');
  }

  return messages;
}

export function updateMoveHandler(state: GameState): GameState {
  if (!state.moveTo) {
    return { ...state, mode: 'movementComplete' };
  }

  const [currentX, currentY] = state.currentPosition;
  const [targetX, targetY] = state.moveTo;

  const deltaX = targetX - currentX;
  const deltaY = targetY - currentY;

  const nextX = currentX + Math.sign(deltaX);
  const nextY = currentY + Math.sign(deltaY);

  const tile = state.map[nextY][nextX];

  // update the map to replace old player position with empty space
  // whatever was there before is gone now
  const newMap = state.map.map((row, y) =>
    row.map((cell, x) =>
      x === currentX && y === currentY ? Tiles.EMPTY : cell,
    ),
  );

  // TODO: store this elsewhere so we can apply potions + leveling up
  const maxHealth = 20;

  const isMovementComplete = nextX === targetX && nextY === targetY;
  const endOfRoad = isEndOfRoadTile(tile);

  const nextMode =
    isMovementComplete || endOfRoad ? 'movementComplete' : 'moving';

  // TODO: handle this better...
  const nextInventory =
    state.inventory.length === state.inventorySize
      ? state.inventory
      : tile === Tiles.HEALTH && state.health >= maxHealth
      ? [...state.inventory, 'heart' as const]
      : state.inventory;

  return {
    ...state,
    mode: nextMode,
    currentPosition: [nextX, nextY],
    // TODO: should coins be constant or random? map assigned?
    coins: tile === Tiles.COIN ? state.coins + 3 : state.coins,
    // TODO: should health pickups be constant or random? map assigned?
    health:
      tile === Tiles.HEALTH
        ? Math.min(state.health + 5, maxHealth)
        : state.health,
    inventory: nextInventory,
    map: newMap,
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
      numberOfMoves: state.floorStats.numberOfMoves + 1,
    },
  };
}
