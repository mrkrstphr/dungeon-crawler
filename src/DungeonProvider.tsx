import { useEffect, useReducer, type ReactNode } from 'react';
import { DungeonContext } from './DungeonContext';
import { fetchAchievements, fetchSettings } from './lib/localStorageState';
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
  const achievementsEarned = fetchAchievements() || [];
  const settings = fetchSettings() || defaultSettings;
  const initialState: GameState = storedState
    ? upgradeState(JSON.parse(storedState))
    : createNewGame(achievementsEarned, settings);
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('currentGame', JSON.stringify(state));
    // We save settings and achievements separately so they can persist beyond individual games
    localStorage.setItem('gameSettings', JSON.stringify(state.settings));
    localStorage.setItem(
      'earnedAchievements',
      JSON.stringify(state.achievementsEarned),
    );
  }, [state]);

  return (
    <DungeonContext.Provider value={{ state, dispatch }}>
      {children}
    </DungeonContext.Provider>
  );
};
