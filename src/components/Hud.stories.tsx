import type { Meta, StoryObj } from '@storybook/react-vite';
import { MockedProvider } from '../test/MockedProvider';
import type { GameState } from '../types';
import { Hud } from './Hud';

const meta = {
  component: Hud,
  render: () => (
    <MockedProvider
      customState={
        {
          mode: 'roll',
          coins: 10,
          health: 20,
          floorStats: { numberOfMoves: 15 },
        } as GameState
      }
    >
      <Hud />
    </MockedProvider>
  ),
} satisfies Meta<typeof Hud>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
