import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { RollableDie, type RollableDieProps } from './RollableDie';

function Renderer({ args }: { args: RollableDieProps }) {
  const [value, setValue] = useState(args.value ?? 3);

  return (
    <RollableDie
      {...args}
      value={value}
      onValueChange={(newValue) => {
        setValue(newValue);
        args.onValueChange?.(newValue);
      }}
    />
  );
}

const meta = {
  component: RollableDie,
  render: (args) => <Renderer args={args} />,
  args: {
    onValueChange: fn(),
  },
} satisfies Meta<typeof RollableDie>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    enabled: true,
    instantRoll: false,
    value: 3,
  },
};
