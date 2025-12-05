import { GRID_HEIGHT, GRID_WIDTH } from './constants';
import type { GameAction } from './DungeonContext';
import { computeAllowedMoves } from './lib/computeAllowedMoves';
import { generateMap } from './lib/generateMap';
import { findPlayer } from './lib/map';
import { treasureRollPrize } from './lib/treasureRollPrize';
import { Tiles, type GameState, type Map, type TileType } from './types';

function canMakeMoves(map: Map, moves: number) {
  return computeAllowedMoves(map, moves).size > 0;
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
    case Tiles.MONSTER:
      messages.push('You encountered a monster! Prepare for battle.');
      return messages;
    case Tiles.TREASURE:
      messages.push(
        "You found a treasure chest! Open it to see what's inside.",
      );
      return messages;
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
    const nextMap = generateMap(GRID_WIDTH, GRID_HEIGHT);
    const playerPos = findPlayer(nextMap);

    return {
      mode: 'roll',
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
    };
  }

  const isMovementComplete = nextX === targetX && nextY === targetY;

  const nextMode =
    tile === Tiles.MONSTER
      ? 'battle'
      : tile === Tiles.TREASURE
      ? 'treasure'
      : isMovementComplete
      ? 'roll'
      : 'moving';

  return {
    mode: nextMode,
    positions: [...state.positions, [nextX, nextY]],
    currentPosition: [nextX, nextY],
    // TODO: should coins be constant or random? map assigned?
    coins: tile === Tiles.COIN ? state.coins + 3 : state.coins,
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
  };
}

function collectTreasure(state: GameState): GameState {
  return {
    ...state,
    mode: 'roll',
    coins: state.coins + (state.roll ? treasureRollPrize(state.roll) : 0),
    messages: ['Click the die to roll.', ...state.messages],
    roll: undefined,
  };
}

function treasureResult(state: GameState, roll: number): GameState {
  return {
    ...state,
    mode: 'treasureResult',
    roll,
    messages: [
      `You opened the treasure chest and rolled a ${roll}, gaining ${treasureRollPrize(
        roll,
      )} coins!`,
      ...state.messages,
    ],
  };
}

export function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'BATTLE_RESULT':
      return {
        ...state,
        mode: 'battleResult',
        roll: action.roll,
        messages: [
          `Battle resolved with a roll of ${action.roll}. ${
            action.roll % 2 === 0
              ? 'You won without taking damage!'
              : `You took ${action.roll} damage.`
          }`,
          ...state.messages,
        ],
      };
    case 'COLLECT_TREASURE':
      return collectTreasure(state);
    case 'END_BATTLE':
      return {
        ...state,
        mode: 'roll',
        messages: ['Click the die to roll.', ...state.messages],
        health:
          state.roll && state.roll % 2 !== 0
            ? state.health - state.roll
            : state.health,
        roll: undefined,
      };
    case 'ROLL_DIE':
      if (!canMakeMoves(state.map, action.value)) {
        return {
          ...state,
          mode: 'roll',
          messages: [
            `Oops! You rolled a ${action.value}, but there are no valid moves. Roll again.`,
            ...state.messages,
          ],
        };
      }

      return {
        ...state,
        mode: 'selectMove',
        roll: action.value,
        messages: [
          `You rolled a ${action.value}. Select your move.`,
          ...state.messages,
        ],
      };
    case 'START_MOVE':
      return { ...state, mode: 'moving', moveTo: [action.x, action.y] };
    case 'TREASURE_RESULT':
      return treasureResult(state, action.roll);
    case 'UPDATE_MOVE':
      return { ...state, ...calculateNextMove(state) };
    case 'NEW_GAME':
      return action.state;
  }

  console.warn('Unhandled action in dungeon reducer:', action);

  return state;
}
