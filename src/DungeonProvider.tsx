import { useEffect, useReducer, type ReactNode } from 'react';
import { DungeonContext } from './DungeonContext';
import { reducer } from './reducer';
import { createNewGame, defaultSettings } from './state';
import type { GameState } from './types';

interface DungeonProviderProps {
  children: ReactNode;
}

const upgradeState = (state: GameState): GameState => {
  // TODO: in the future, when we made breaking changes to the state, we can upgrade it here.
  // if (state.version !== package.version) run it through some mutators to update it
  return state;
};

export const DungeonProvider: React.FC<DungeonProviderProps> = ({
  children,
}) => {
  const storedState = localStorage.getItem('currentGame');
  const storedSettings = localStorage.getItem('gameSettings');
  const settings = storedSettings
    ? JSON.parse(storedSettings)
    : defaultSettings;
  const initialState: GameState = storedState
    ? upgradeState(JSON.parse(storedState))
    : createNewGame(settings);
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('currentGame', JSON.stringify(state));
    localStorage.setItem('gameSettings', JSON.stringify(state.settings));
  }, [state]);

  return (
    <DungeonContext.Provider value={{ state, dispatch }}>
      {children}
    </DungeonContext.Provider>
  );
};
