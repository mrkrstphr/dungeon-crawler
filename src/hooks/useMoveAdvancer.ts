import { useEffect } from 'react';
import { useFinalizeRound } from './actions/useFinalizeRoundAction';
import { useUpdateMoveAction } from './actions/useUpdateMoveAction';
import { useMode } from './useMode';
import { useSettings } from './useSettings';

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
