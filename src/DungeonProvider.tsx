import { useEffect, useReducer, type ReactNode } from 'react';
import { DungeonContext } from './DungeonContext';
import { reducer } from './reducer';
import { createNewGame } from './state';
import type { GameState } from './types';

interface DungeonProviderProps {
  children: ReactNode;
}

export const DungeonProvider: React.FC<DungeonProviderProps> = ({
  children,
}) => {
  const storedState = localStorage.getItem('currentGame');
  const initialState: GameState = storedState
    ? JSON.parse(storedState)
    : createNewGame();
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('currentGame', JSON.stringify(state));
  }, [state]);

  return (
    <DungeonContext.Provider value={{ state, dispatch }}>
      {children}
    </DungeonContext.Provider>
  );
};
