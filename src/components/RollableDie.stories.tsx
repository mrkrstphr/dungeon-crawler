import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { RollableDie } from './RollableDie';

const meta = {
  component: RollableDie,
  args: {
    onValueChange: fn(),
  },
} satisfies Meta<typeof RollableDie>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    enabled: true,
    value: 3,
  },
};
