import type { Meta, StoryObj } from '@storybook/react-vite';
import { WalledFrame } from './WalledFrame';

const meta = {
  component: WalledFrame,
} satisfies Meta<typeof WalledFrame>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <div className="p-4">Content goes here</div>,
  },
};
