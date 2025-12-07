import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DungeonProvider } from '../DungeonProvider';
import { ConfirmNewGame } from './ConfirmNewGame';

const meta = {
  component: ConfirmNewGame,
  render: (args) => (
    <DungeonProvider>
      <ConfirmNewGame {...args} />
    </DungeonProvider>
  ),
  args: {
    onCancel: fn(),
    onConfirm: fn(),
  },
} satisfies Meta<typeof ConfirmNewGame>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
