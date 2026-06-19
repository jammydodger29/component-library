import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Toast } from './Toast';

describe('Toast', () => {
  it('renders title and message', () => {
    render(
      <Toast title="Report saved">
        Your scouting notes have been saved.
      </Toast>
    );

    expect(screen.getByText('Report saved')).toBeInTheDocument();
    expect(
      screen.getByText('Your scouting notes have been saved.')
    ).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Toast
        title="Report saved"
        onClose={onClose}
      >
        Your scouting notes have been saved.
      </Toast>
    );

    await user.click(
      screen.getByRole('button', {
        name: /close notification/i,
      })
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not render a close button when onClose is not provided', () => {
    render(
      <Toast title="Report saved">
        Your scouting notes have been saved.
      </Toast>
    );

    expect(
      screen.queryByRole('button', {
        name: /close notification/i,
      })
    ).not.toBeInTheDocument();
  });
});