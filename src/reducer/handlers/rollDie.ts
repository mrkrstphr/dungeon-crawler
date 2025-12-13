import { computeAllowedMoves } from '../../lib/computeAllowedMoves';
import type { GameAction, GameState } from '../../types';

type RollDieAction = Extract<GameAction, { type: 'ROLL_DIE' }>;

export function rollDieHandler(
  state: GameState,
  { value }: RollDieAction,
): GameState {
  const availableMoves = computeAllowedMoves(
    state.map,
    state.currentPosition,
    value,
    state.settings.moveAnyDirection,
  );

  const floorStats = {
    ...state.floorStats,
    numberOfRolls: state.floorStats.numberOfRolls + 1,
  };

  if (availableMoves.size === 0) {
    return {
      ...state,
      mode: 'roll',
      messages: [
        `Oops! You rolled a ${value}, but there are no valid moves. Roll again.`,
        ...state.messages,
      ],
      floorStats,
    };
  }

  return {
    ...state,
    mode: 'selectMove',
    roll: value,
    messages: [`You rolled a ${value}. Select your move.`, ...state.messages],
    floorStats,
  };
}
