import { useEffect } from 'react';
import { useMode } from './useMode';
import { useUpdateMoveAction } from './useUpdateMoveAction';

export function useMoveAdvancer() {
  const mode = useMode();
  const updateMove = useUpdateMoveAction();

  useEffect(() => {
    let movementInterval: number | null = null;

    if (mode === 'moving') {
      movementInterval = setInterval(() => {
        updateMove();
      }, 600);
    }

    return () => {
      if (movementInterval) clearTimeout(movementInterval);
    };
  }, [mode, updateMove]);
}
