import { useEffect } from 'react';
import { useMode } from './useMode';
import { useSettings } from './useSettings';
import { useUpdateMoveAction } from './useUpdateMoveAction';

export function useMoveAdvancer() {
  const mode = useMode();
  const { movementSpeed } = useSettings();
  const updateMove = useUpdateMoveAction();

  useEffect(() => {
    let movementInterval: NodeJS.Timeout | null = null;

    if (mode === 'moving') {
      movementInterval = setInterval(() => {
        updateMove();
      }, 600 / movementSpeed);
    }

    return () => {
      if (movementInterval) clearTimeout(movementInterval);
    };
  }, [mode, updateMove]);
}
