import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';

describe('Card', () => {
  it('renders children', () => {
    render(
      <Card>
        <h2>Scout Report</h2>
      </Card>
    );

    expect(
      screen.getByText('Scout Report')
    ).toBeInTheDocument();
  });
});