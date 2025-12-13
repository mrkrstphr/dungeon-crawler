import type { Meta, StoryObj } from '@storybook/react-vite';
import { MockedProvider } from '../test/MockedProvider';
import { Achievements } from './Achievements';

const meta = {
  component: Achievements,
  render: () => (
    <MockedProvider>
      <Achievements />
    </MockedProvider>
  ),
} satisfies Meta<typeof Achievements>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
