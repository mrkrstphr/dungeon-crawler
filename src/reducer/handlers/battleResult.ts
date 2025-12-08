import type { GameAction, GameState } from '../../types';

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
    floorStats: {
      ...state.floorStats,
      monstersDefeated: state.floorStats.monstersDefeated + 1,
      hitsTaken:
        roll % 2 === 0
          ? state.floorStats.hitsTaken
          : state.floorStats.hitsTaken + roll,
    },
  };
}
