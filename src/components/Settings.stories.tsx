import type { Meta, StoryObj } from '@storybook/react-vite';
import { MockedProvider } from '../test/mockedProvider';
import { Settings } from './Settings';

const meta = {
  component: Settings,
  render: () => (
    <MockedProvider>
      <Settings />
    </MockedProvider>
  ),
} satisfies Meta<typeof Settings>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
