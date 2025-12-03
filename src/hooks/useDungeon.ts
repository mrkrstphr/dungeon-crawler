import { useEffect, useReducer } from 'react';
import { GRID_HEIGHT, GRID_WIDTH } from '../constants';
import { generateMap } from '../lib/generateMap';
import { findCell } from '../lib/map';
import type { GameState } from '../types';

const createNewGame = (): GameState => {
  const map = generateMap(GRID_WIDTH, GRID_HEIGHT);
  const playerPosition = findCell(map, 'P')!;

  return {
    level: 1,
    mode: 'roll',
    map,
    health: 20,
    coins: 0,
    currentPosition: playerPosition,
    positions: [playerPosition],
    levelMoves: 0,
    totalMoves: 0,
    messages: ['Welcome to the Dungeon! Click the die to roll.'],
  };
};

type GameAction =
  | { type: 'ROLL_DIE'; value: number }
  | { type: 'START_MOVE'; x: number; y: number }
  | { type: 'UPDATE_MOVE' }
  | { type: 'NEW_GAME'; state: GameState };

// Calculate the next, incremental move towards the target position
function calculateNextMove(state: GameState): Partial<GameState> {
  if (!state.moveTo) {
    return { mode: 'roll' };
  }

  const [currentX, currentY] = state.currentPosition;
  const [targetX, targetY] = state.moveTo;

  if (currentX === targetX && currentY === targetY) {
    return {
      mode: 'roll',
      moveTo: undefined,
      messages: ['Move complete. Click the die to roll.', ...state.messages],
    };
  }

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
        ? '0'
        : x === nextX && y === nextY
        ? 'P'
        : cell,
    ),
  );

  // TODO: store this elsewhere so we can apply potions + leveling up
  const maxHealth = 20;

  // TODO: how do we handle battles/monsters?

  // TODO: how do we handle treasures?

  // TODO: how do we handle exit?

  return {
    positions: [...state.positions, [nextX, nextY]],
    currentPosition: [nextX, nextY],
    // TODO: should coins be constant or random? map assigned?
    coins: tile === 'C' ? state.coins + 3 : state.coins,
    // TODO: should health pickups be constant or random? map assigned?
    health: tile === 'H' ? Math.min(state.health + 5, maxHealth) : state.health,
    map: newMap,
    levelMoves: state.levelMoves + 1,
    totalMoves: state.totalMoves + 1,
    messages: [
      tile === 'C'
        ? 'You found 3 coins!'
        : tile === 'H'
        ? 'You found a health potion! +5 Health.'
        : undefined,
      ...state.messages,
    ].filter(Boolean) as string[],
  };
}

function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ROLL_DIE':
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
    case 'UPDATE_MOVE':
      return { ...state, ...calculateNextMove(state) };
    case 'NEW_GAME':
      return action.state;
  }

  console.warn('Unhandled action in dungeon reducer:', action);

  return state;
}

export function useDungeon() {
  const storedState = localStorage.getItem('currentGame');
  const initialState: GameState = storedState
    ? JSON.parse(storedState)
    : createNewGame();
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('currentGame', JSON.stringify(state));
  }, [state]);

  const rollDie = (value: number) => dispatch({ type: 'ROLL_DIE', value });
  const newGame = () => dispatch({ type: 'NEW_GAME', state: createNewGame() });
  const startMove = (x: number, y: number) =>
    dispatch({ type: 'START_MOVE', x, y });
  const updateMove = () => dispatch({ type: 'UPDATE_MOVE' });

  return { gameState: state, newGame, rollDie, startMove, updateMove };
}
