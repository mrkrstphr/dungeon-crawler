import { useReducer, type ReactNode } from 'react';
import { DungeonContext } from '../DungeonContext';
import { reducer } from '../reducer';
import { createNewGame } from '../state';
import type { GameState } from '../types';

export function MockedProvider({
  children,
  customState = {},
}: {
  children: ReactNode;
  customState?: Partial<GameState>;
}) {
  const [state, dispatch] = useReducer(reducer, {
    ...createNewGame(),
    ...customState,
  });
  return (
    <DungeonContext.Provider value={{ state, dispatch }}>
      {children}
    </DungeonContext.Provider>
  );
}
