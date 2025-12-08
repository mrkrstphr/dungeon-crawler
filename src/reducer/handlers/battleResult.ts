import type { GameAction, GameState } from '../../types';

type BattleResultAction = Extract<GameAction, { type: 'BATTLE_RESULT' }>;

export function battleResultHandler(
  state: GameState,
  { roll }: BattleResultAction,
): GameState {
  const hitsTaken = roll % 2 !== 0 ? roll : 0;
  const newHealth = Math.max(0, state.health - hitsTaken);

  const gameOver = newHealth === 0;

  return {
    ...state,
    mode: gameOver ? 'gameOver' : 'battleResult',
    roll: roll,
    health: newHealth,
    messages: [
      gameOver
        ? 'Your life force has been distinguished. Game over.'
        : `Battle resolved with a roll of ${roll}. ${
            hitsTaken
              ? `You took ${roll} damage.`
              : 'You won without taking damage!'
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
