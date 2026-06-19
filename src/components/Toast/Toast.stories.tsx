import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';
import { Button } from '../Button';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  args: {
    title: 'Report saved',
    children: 'Your scouting notes have been saved successfully.',
    variant: 'success',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Success: Story = {};

export const Error: Story = {
  args: {
    title: 'Failed to save',
    children: 'Something went wrong while saving your report.',
    variant: 'error',
  },
};

export const Warning: Story = {
  args: {
    title: 'Unsaved changes',
    children: 'You have changes that have not been saved.',
    variant: 'warning',
  },
};

export const Info: Story = {
  args: {
    title: 'New data available',
    children: 'Refresh the page to load the latest stats.',
    variant: 'info',
  },
};

export const Dismissible: Story = {
  render: () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) {
      return (
        <Button onClick={() => setIsVisible(true)}>
          Show toast
        </Button>
      );
    }

    return (
      <Toast
        title="Report saved"
        variant="success"
        onClose={() => setIsVisible(false)}
      >
        Your scouting notes have been saved successfully.
      </Toast>
    );
  },
};