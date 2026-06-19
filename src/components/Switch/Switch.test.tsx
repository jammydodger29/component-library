import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  it('renders with a label', () => {
    render(
      <Switch
        id="notifications"
        label="Enable notifications"
        checked={false}
        onChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole('switch', {
        name: /enable notifications/i,
      })
    ).toBeInTheDocument();
  });

  it('renders description text', () => {
    render(
      <Switch
        id="notifications"
        label="Enable notifications"
        description="Receive scouting updates."
        checked={false}
        onChange={vi.fn()}
      />
    );

    expect(
      screen.getByText('Receive scouting updates.')
    ).toBeInTheDocument();
  });

  it('reflects checked state', () => {
    render(
      <Switch
        id="advanced-stats"
        label="Advanced stats"
        checked
        onChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole('switch', {
        name: /advanced stats/i,
      })
    ).toBeChecked();
  });

  it('calls onChange with checked value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Switch
        id="notifications"
        label="Enable notifications"
        checked={false}
        onChange={onChange}
      />
    );

    await user.click(
      screen.getByRole('switch', {
        name: /enable notifications/i,
      })
    );

    expect(onChange).toHaveBeenCalledWith(
      true,
      expect.any(Object)
    );
  });

  it('can be disabled', () => {
    render(
      <Switch
        id="sync"
        label="Sync data"
        checked={false}
        onChange={vi.fn()}
        disabled
      />
    );

    expect(
      screen.getByRole('switch', {
        name: /sync data/i,
      })
    ).toBeDisabled();
  });
});