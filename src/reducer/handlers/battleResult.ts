import type { GameAction } from '../../DungeonContext';
import type { GameState } from '../../types';

type BattleResultAction = Extract<GameAction, { type: 'BATTLE_RESULT' }>;

export function battleResultHandler(
  state: GameState,
  { roll }: BattleResultAction,
): GameState {
  return {
    ...state,
    mode: 'battleResult',
    roll: roll,
    messages: [
      `Battle resolved with a roll of ${roll}. ${
        roll % 2 === 0
          ? 'You won without taking damage!'
          : `You took ${roll} damage.`
      }`,
      ...state.messages,
    ],
  };
}
