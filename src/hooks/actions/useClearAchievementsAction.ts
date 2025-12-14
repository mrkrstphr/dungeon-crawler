import { useDungeonContext } from '../../DungeonContext';

export function useClearAchievementsAction() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'CLEAR_ACHIEVEMENTS' });
}
