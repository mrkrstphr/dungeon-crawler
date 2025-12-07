import type { Meta, StoryObj } from '@storybook/react-vite';
import { Die } from './Die';

const meta = {
  component: Die,
} satisfies Meta<typeof Die>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 3,
  },
};
