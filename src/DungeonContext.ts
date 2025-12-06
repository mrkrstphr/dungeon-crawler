import { createContext, useContext } from 'react';
import type { GameAction, GameState } from './types';

export type DungeonContextType = {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export const DungeonContext = createContext<DungeonContextType | undefined>(
  undefined,
);

export const useDungeonContext = () => {
  const context = useContext(DungeonContext);
  if (!context) {
    throw new Error(
      'useDungeonContext must be used within a DungeonContext.Provider',
    );
  }
  return context;
};
