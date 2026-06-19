import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio',
  component: Radio,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Radio>;

const options = [
  {
    value: 'players',
    label: 'Players',
    description: 'Search and compare individual players.',
  },
  {
    value: 'clubs',
    label: 'Clubs',
    description: 'Explore clubs, squads, and league performance.',
  },
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('players');

    return (
      <Radio
        name="search-mode"
        legend="Search mode"
        value={value}
        onChange={setValue}
        options={options}
      />
    );
  },
};

export const WithHelperText: Story = {
  render: () => {
    const [value, setValue] = useState('players');

    return (
      <Radio
        name="search-mode-helper"
        legend="Search mode"
        helperText="Choose whether to search for players or clubs."
        value={value}
        onChange={setValue}
        options={options}
      />
    );
  },
};

export const WithError: Story = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <Radio
        name="search-mode-error"
        legend="Search mode"
        error="Please select a search mode."
        value={value}
        onChange={setValue}
        options={options}
      />
    );
  },
};