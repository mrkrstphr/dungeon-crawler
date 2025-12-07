import type { Meta, StoryObj } from '@storybook/react-vite';
import { Block } from './Block';

const meta = {
  component: Block,
} satisfies Meta<typeof Block>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
