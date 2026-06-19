import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);

    return (
      <Switch
        id="notifications"
        label="Enable notifications"
        description="Receive updates when new scouting reports are available."
        checked={checked}
        onChange={setChecked}
      />
    );
  },
};

export const Checked: Story = {
  render: () => {
    const [checked, setChecked] = useState(true);

    return (
      <Switch
        id="advanced-stats"
        label="Advanced stats"
        description="Show xG, xA, progressive carries, and pressure data."
        checked={checked}
        onChange={setChecked}
      />
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <Switch
      id="disabled-switch"
      label="Sync unavailable"
      description="This setting cannot be changed right now."
      checked={false}
      onChange={() => {}}
      disabled
    />
  ),
};