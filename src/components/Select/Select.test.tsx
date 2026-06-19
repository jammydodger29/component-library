import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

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
];

describe('Select', () => {
  it('renders options', () => {
    render(
      <Select
        label="League"
        options={options}
      />
    );

    expect(
      screen.getByText('Premier League')
    ).toBeInTheDocument();

    expect(
      screen.getByText('La Liga')
    ).toBeInTheDocument();
  });

  it('calls onChange', async () => {
    const user = userEvent.setup();

    const onChange = vi.fn();

    render(
      <Select
        label="League"
        options={options}
        onChange={onChange}
      />
    );

    await user.selectOptions(
      screen.getByLabelText('League'),
      'laliga'
    );

    expect(onChange).toHaveBeenCalled();
  });

  it('shows error state', () => {
    render(
      <Select
        label="League"
        options={options}
        error="Required"
      />
    );

    expect(
      screen.getByText('Required')
    ).toBeInTheDocument();
  });

  it('supports aria-label when no visible label is provided', () => {
    render(
      <Select
        aria-label="League selector"
        options={options}
      />
    );

    expect(
      screen.getByRole('combobox', { name: 'League selector' })
    ).toBeInTheDocument();
  });
});