import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DungeonProvider } from '../DungeonProvider';
import { Menu } from './Menu';

const meta = {
  component: Menu,
  render: (args) => (
    <DungeonProvider>
      <Menu {...args} />
    </DungeonProvider>
  ),
  args: { onClose: fn() },
} satisfies Meta<typeof Menu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
