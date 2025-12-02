import { useEffect, useReducer } from 'react';
import { GRID_HEIGHT, GRID_WIDTH } from '../constants';
import { findCell, generateMap } from '../lib/generateMap';
import type { GameState } from '../types';

const createNewGame = (): GameState => {
  const map = generateMap(GRID_WIDTH, GRID_HEIGHT);

  return {
    level: 1,
    mode: 'roll',
    map,
    health: 20,
    coins: 0,
    positions: [findCell(map, 'P')!],
  };
};

type GameAction =
  | { type: 'ROLL_DIE'; value: number }
  | { type: 'NEW_GAME'; state: GameState };

function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ROLL_DIE':
      return { ...state, mode: 'move', roll: action.value };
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

  return { gameState: state, newGame, rollDie };
}
