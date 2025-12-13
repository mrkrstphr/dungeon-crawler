import type { Meta, StoryObj } from '@storybook/react-vite';
import { MockedProvider } from '../test/MockedProvider';
import { TreasureMode } from './TreasureMode';

const meta = {
  component: TreasureMode,
  render: () => (
    <MockedProvider customState={{ mode: 'treasure', coins: 100 }}>
      <TreasureMode />
    </MockedProvider>
  ),
} satisfies Meta<typeof TreasureMode>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
