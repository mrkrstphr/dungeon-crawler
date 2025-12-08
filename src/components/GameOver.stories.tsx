import type { Meta, StoryObj } from '@storybook/react-vite';
import { MockedProvider } from '../test/mockedProvider';
import { GameOver } from './GameOver';

const meta = {
  component: GameOver,
  render: () => (
    <MockedProvider customState={{ mode: 'gameOver' }}>
      <GameOver />
    </MockedProvider>
  ),
} satisfies Meta<typeof GameOver>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
