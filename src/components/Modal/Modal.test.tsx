import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { Modal } from './Modal';

describe('Modal', () => {
  it('does not render when closed', () => {
    render(
      <Modal
        isOpen={false}
        title="Player report"
        onClose={vi.fn()}
      >
        Modal content
      </Modal>
    );

    expect(
      screen.queryByRole('dialog')
    ).not.toBeInTheDocument();
  });

  it('renders when open', () => {
    render(
      <Modal
        isOpen
        title="Player report"
        onClose={vi.fn()}
      >
        Modal content
      </Modal>
    );

    expect(
      screen.getByRole('dialog', {
        name: 'Player report',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText('Modal content')
    ).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal
        isOpen
        title="Player report"
        onClose={onClose}
      >
        Modal content
      </Modal>
    );

    await user.click(
      screen.getByRole('button', {
        name: /close modal/i,
      })
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when escape is pressed', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal
        isOpen
        title="Player report"
        onClose={onClose}
      >
        Modal content
      </Modal>
    );

    await user.keyboard('{Escape}');

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('moves focus into the modal when opened', () => {
    render(
      <Modal
        isOpen
        title="Player report"
        onClose={vi.fn()}
      >
        Modal content
      </Modal>
    );

    expect(screen.getByRole('button', { name: /close modal/i })).toHaveFocus();
  });

  it('restores focus to the trigger when closed', async () => {
    const user = userEvent.setup();

    function TestHarness() {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <button type="button" onClick={() => setIsOpen(true)}>
            Open modal
          </button>

          <Modal
            isOpen={isOpen}
            title="Player report"
            onClose={() => setIsOpen(false)}
          >
            Modal content
          </Modal>
        </>
      );
    }

    render(<TestHarness />);

    const trigger = screen.getByRole('button', { name: /open modal/i });

    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: /close modal/i }));

    expect(trigger).toHaveFocus();
  });
});