import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DungeonProvider } from '../DungeonProvider';
import { Debug } from './Debug';

const meta = {
  component: Debug,
  render: (args) => (
    <DungeonProvider>
      <Debug {...args} />
    </DungeonProvider>
  ),
  args: { onClose: fn() },
} satisfies Meta<typeof Debug>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
