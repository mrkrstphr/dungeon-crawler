import type { GameAction } from '../DungeonContext';
import { type GameState } from '../types';
import { battleResultHandler } from './handlers/battleResult';
import { collectTreasureHandler } from './handlers/collectTreasure';
import { endBattleHandler } from './handlers/endBattle';
import { newGameHandler } from './handlers/newGame';
import { rollDieHandler } from './handlers/rollDie';
import { startMoveHandler } from './handlers/startMove';
import { treasureResultHandler } from './handlers/treasureResult';
import { updateMoveHandler } from './handlers/updateMove';

type GenericHandler = (state: GameState, action: GameAction) => GameState;

const actionTypeHandlerMap: Partial<
  Record<GameAction['type'], GenericHandler>
> = {
  BATTLE_RESULT: battleResultHandler as GenericHandler,
  COLLECT_TREASURE: collectTreasureHandler as GenericHandler,
  END_BATTLE: endBattleHandler as GenericHandler,
  NEW_GAME: newGameHandler as GenericHandler,
  ROLL_DIE: rollDieHandler as GenericHandler,
  START_MOVE: startMoveHandler as GenericHandler,
  TREASURE_RESULT: treasureResultHandler as GenericHandler,
  UPDATE_MOVE: updateMoveHandler as GenericHandler,
};

export function reducer(state: GameState, action: GameAction): GameState {
  const handler = actionTypeHandlerMap[action.type];
  if (handler) {
    return handler(state, action);
  }

  console.warn('Unhandled action in dungeon reducer:', action);

  return state;
}
