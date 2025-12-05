import { createContext, useContext } from 'react';
import type { GameState } from './types';

export type GameAction =
  | { type: 'BATTLE_RESULT'; roll: number }
  | { type: 'COLLECT_TREASURE' }
  | { type: 'END_BATTLE' }
  | { type: 'ROLL_DIE'; value: number }
  | { type: 'START_MOVE'; x: number; y: number }
  | { type: 'UPDATE_MOVE' }
  | { type: 'TREASURE_RESULT'; roll: number }
  | { type: 'NEW_GAME'; state: GameState };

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
