import type {
  Meta,
  StoryObj,
} from '@storybook/react-vite';

import { Select } from './Select';

const options = [
  {
    value: 'pl',
    label: 'Premier League',
  },
  {
    value: 'laliga',
    label: 'La Liga',
  },
  {
    value: 'seriea',
    label: 'Serie A',
  },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    label: 'League',
    options,
  },
};

export const WithPlaceholder: Story = {
  args: {
    label: 'League',
    placeholder: 'Select a league',
    options,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'League',
    helperText:
      'Choose a competition to view standings.',
    options,
  },
};

export const WithError: Story = {
  args: {
    label: 'League',
    error: 'League is required.',
    options,
  },
};