import type { Meta, StoryObj } from '@storybook/react-vite';
import { useReducer } from 'react';
import { DungeonContext } from '../DungeonContext';
import { reducer } from '../reducer';
import { createNewGame } from '../state';
import { TreasureMode } from './TreasureMode';

const Renderer = () => {
  const [state, dispatch] = useReducer(reducer, {
    ...createNewGame(),
    mode: 'treasure',
    coins: 100,
  });
  return (
    <DungeonContext.Provider value={{ state, dispatch }}>
      <TreasureMode />
    </DungeonContext.Provider>
  );
};

const meta = {
  component: TreasureMode,
  render: () => <Renderer />,
} satisfies Meta<typeof TreasureMode>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
