import { useDungeonContext } from '../../DungeonContext';
import type { Settings } from '../../types';

export function useUpdateSettingsAction() {
  const { dispatch } = useDungeonContext();

  return (settings: Settings) =>
    dispatch({ type: 'UPDATE_SETTINGS', settings });
}
