import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Radio } from './Radio';

const options = [
  {
    value: 'players',
    label: 'Players',
  },
  {
    value: 'clubs',
    label: 'Clubs',
  },
];

describe('RadioGroup', () => {
  it('renders radio options', () => {
    render(
      <Radio
        name="search-mode"
        legend="Search mode"
        value="players"
        onChange={vi.fn()}
        options={options}
      />
    );

    expect(screen.getByLabelText('Players')).toBeInTheDocument();
    expect(screen.getByLabelText('Clubs')).toBeInTheDocument();
  });

  it('marks the selected option as checked', () => {
    render(
      <Radio
        name="search-mode"
        legend="Search mode"
        value="players"
        onChange={vi.fn()}
        options={options}
      />
    );

    expect(screen.getByLabelText('Players')).toBeChecked();
  });

  it('calls onChange when another option is selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Radio
        name="search-mode"
        legend="Search mode"
        value="players"
        onChange={onChange}
        options={options}
      />
    );

    await user.click(screen.getByLabelText('Clubs'));

    expect(onChange).toHaveBeenCalledWith(
      'clubs',
      expect.any(Object)
    );
  });

  it('renders helper text', () => {
    render(
      <Radio
        name="search-mode"
        legend="Search mode"
        value="players"
        onChange={vi.fn()}
        options={options}
        helperText="Choose a search mode."
      />
    );

    expect(
      screen.getByText('Choose a search mode.')
    ).toBeInTheDocument();
  });

  it('renders error text', () => {
    render(
      <Radio
        name="search-mode"
        legend="Search mode"
        value=""
        onChange={vi.fn()}
        options={options}
        error="Please select an option."
      />
    );

    expect(
      screen.getByText('Please select an option.')
    ).toBeInTheDocument();
  });
});