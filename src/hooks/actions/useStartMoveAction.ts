import { useDungeonContext } from '../../DungeonContext';

export function useStartMoveAction() {
  const { dispatch } = useDungeonContext();

  return (x: number, y: number) => dispatch({ type: 'START_MOVE', x, y });
}
