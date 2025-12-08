import type { GameAction, GameState } from '../../types';

type UpdateSettingsAction = Extract<GameAction, { type: 'UPDATE_SETTINGS' }>;

export function updateSettingsHandler(
  state: GameState,
  { settings }: UpdateSettingsAction,
): GameState {
  return {
    ...state,
    settings,
  };
}
