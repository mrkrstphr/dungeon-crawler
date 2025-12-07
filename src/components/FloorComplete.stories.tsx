import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DungeonProvider } from '../DungeonProvider';
import { ConfirmNewGame } from './ConfirmNewGame';
import { FloorComplete } from './FloorComplete';

const meta = {
  component: FloorComplete,
  render: () => (
    <DungeonProvider>
      <div className="flex justify-center">
        <FloorComplete />
      </div>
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
