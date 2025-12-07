import type { Meta, StoryObj } from '@storybook/react-vite';
import { Hud } from './Hud';

const meta = {
  component: Hud,
} satisfies Meta<typeof Hud>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    coins: 24,
    health: 20,
    moves: 109,
  },
};
