import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';
import { describe, expect, it, vi } from 'vitest';

describe('Input', () => {
  it('renders with a label', () => {
    render(
      <Input
        label="Search players"
        name="search"
      />
    );

    expect(screen.getByLabelText('Search players')).toBeInTheDocument();
  });

  it('calls onChange when typed into', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Input
        label="Search"
        name="search"
        onChange={handleChange}
      />
    );

    await user.type(screen.getByLabelText('Search'), 'Saka');

    expect(handleChange).toHaveBeenCalled();
  });

  it('displays helper text', () => {
    render(
      <Input
        label="Search"
        name="search"
        helperText="Search by player or club."
      />
    );

    expect(screen.getByText('Search by player or club.')).toBeInTheDocument();
  });

  it('displays error text', () => {
    render(
      <Input
        label="Search"
        name="search"
        error="Search is required."
      />
    );

    expect(screen.getByText('Search is required.')).toBeInTheDocument();
    expect(screen.getByLabelText('Search')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });

  it('applies numeric defaults when numeric is true', () => {
    render(
      <Input
        label="Age"
        name="age"
        numeric
      />
    );

    const input = screen.getByLabelText('Age');

    expect(input).toHaveAttribute('inputmode', 'numeric');
    expect(input).toHaveAttribute('pattern', '[0-9]*');
  });

  it('allows overriding numeric defaults', () => {
    render(
      <Input
        label="Transfer fee"
        name="transferFee"
        numeric
        inputMode="decimal"
        pattern="[0-9.]*"
      />
    );

    const input = screen.getByLabelText('Transfer fee');

    expect(input).toHaveAttribute('inputmode', 'decimal');
    expect(input).toHaveAttribute('pattern', '[0-9.]*');
  });

  it('only keeps digits when type is number', async () => {
    const user = userEvent.setup();

    render(
      <Input
        label="Shirt Number"
        name="shirtNumber"
        type="number"
      />
    );

    const input = screen.getByLabelText('Shirt Number');
    await user.type(input, '10abc7');

    expect(input).toHaveValue(107);
  });

  it('supports aria-label when no visible label is provided', () => {
    render(
      <Input
        name="search"
        aria-label="Player search"
      />
    );

    expect(screen.getByRole('textbox', { name: 'Player search' })).toBeInTheDocument();
  });
});