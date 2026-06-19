import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal } from './Modal';
import { Button } from '../Button';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>
          Open modal
        </Button>

        <Modal
          isOpen={isOpen}
          title="Player report"
          onClose={() => setIsOpen(false)}
        >
          <p>
            This modal could be used to show a detailed scouting summary,
            player notes, or confirmation actions.
          </p>
        </Modal>
      </>
    );
  },
};