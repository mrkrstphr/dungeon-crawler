import { useEffect } from 'react';
import { useFinalizeRound } from './useFinalizeRoundAction';
import { useMode } from './useMode';
import { useSettings } from './useSettings';
import { useUpdateMoveAction } from './useUpdateMoveAction';

export function useMoveAdvancer() {
  const mode = useMode();
  const { movementSpeed } = useSettings();
  const updateMove = useUpdateMoveAction();
  const finalizeRound = useFinalizeRound();

  useEffect(() => {
    let movementInterval: NodeJS.Timeout | null = null;

    if (mode === 'moving') {
      movementInterval = setInterval(() => {
        updateMove();
      }, 600 / movementSpeed);
    }

    if (mode === 'movementComplete') {
      finalizeRound();
    }

    return () => {
      if (movementInterval) clearTimeout(movementInterval);
    };
  }, [finalizeRound, mode, movementSpeed, updateMove]);
}
