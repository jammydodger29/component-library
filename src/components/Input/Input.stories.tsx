import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'Search',
    placeholder: 'Search by player...',
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: {
    label: 'Player search',
    placeholder: 'Search by player name...',
    helperText: 'Try searching for surname, club, or position.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Player search',
    placeholder: 'Search by player name...',
    error: 'Please enter at least 2 characters.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search unavailable',
    disabled: true,
  },
};

export const WithValue: Story = {
  args: {
    label: 'Search',
    value: 'Saka',
    readOnly: true,
  },
};

export const Numeric: Story = {
  args: {
    label: 'Shirt Number',
    placeholder: 'e.g. 7',
    numeric: true,
  },
};