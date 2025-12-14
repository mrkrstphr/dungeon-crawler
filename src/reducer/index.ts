import type { GameAction, GameState } from '../types';
import { battleResultHandler } from './handlers/battleResult';
import { clearAchievementsHandler } from './handlers/clearAchievements';
import { collectTreasureHandler } from './handlers/collectTreasure';
import { descendHandler } from './handlers/descend';
import { endBattleHandler } from './handlers/endBattle';
import { finalizeRoundHandler } from './handlers/finalizeRound';
import { newGameHandler } from './handlers/newGame';
import { rollDieHandler } from './handlers/rollDie';
import { startMoveHandler } from './handlers/startMove';
import { treasureResultHandler } from './handlers/treasureResult';
import { updateMoveHandler } from './handlers/updateMove';
import { updateSettingsHandler } from './handlers/updateSettings';

type GenericHandler = (state: GameState, action: GameAction) => GameState;

const actionTypeHandlerMap: Partial<
  Record<GameAction['type'], GenericHandler>
> = {
  BATTLE_RESULT: battleResultHandler as GenericHandler,
  CLEAR_ACHIEVEMENTS: clearAchievementsHandler as GenericHandler,
  COLLECT_TREASURE: collectTreasureHandler as GenericHandler,
  DESCEND: descendHandler as GenericHandler,
  END_BATTLE: endBattleHandler as GenericHandler,
  FINALIZE_ROUND: finalizeRoundHandler as GenericHandler,
  NEW_GAME: newGameHandler as GenericHandler,
  ROLL_DIE: rollDieHandler as GenericHandler,
  START_MOVE: startMoveHandler as GenericHandler,
  TREASURE_RESULT: treasureResultHandler as GenericHandler,
  UPDATE_MOVE: updateMoveHandler as GenericHandler,
  UPDATE_SETTINGS: updateSettingsHandler as GenericHandler,
};

export function reducer(state: GameState, action: GameAction): GameState {
  const handler = actionTypeHandlerMap[action.type];
  if (handler) {
    return handler(state, action);
  }

  console.warn('Unhandled action in dungeon reducer:', action);

  return state;
}
