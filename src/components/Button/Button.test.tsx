import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';
import { describe, expect, it, vi } from 'vitest';

describe('Button', () => {
  it('renders button text', () => {
    render(<Button>Scout Player</Button>);

    expect(
      screen.getByRole('button', { name: /scout player/i })
    ).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button onClick={onClick}>
        Click Me
      </Button>
    );

    await user.click(
      screen.getByRole('button')
    );

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is passed', () => {
    render(
      <Button disabled>
        Disabled
      </Button>
    );

    expect(
      screen.getByRole('button')
    ).toBeDisabled();
  });
});