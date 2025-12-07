import type { Meta, StoryObj } from '@storybook/react-vite';
import { WallBlock } from './WallBlock';

const meta = {
  component: WallBlock,
} satisfies Meta<typeof WallBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: '1',
  },
};
