import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs } from './Tabs';
import { describe, expect, it } from 'vitest';

const tabs = [
  {
    id: 'overview',
    label: 'Overview',
    content: 'Overview content',
  },
  {
    id: 'stats',
    label: 'Stats',
    content: 'Stats content',
  },
];

describe('Tabs', () => {
  it('renders the first tab by default', () => {
    render(<Tabs tabs={tabs} />);

    expect(screen.getByText('Overview content')).toBeInTheDocument();
    expect(screen.queryByText('Stats content')).not.toBeInTheDocument();
  });

  it('changes panel content when a tab is clicked', async () => {
    const user = userEvent.setup();

    render(<Tabs tabs={tabs} />);

    await user.click(
      screen.getByRole('tab', {
        name: 'Stats',
      })
    );

    expect(screen.getByText('Stats content')).toBeInTheDocument();
    expect(screen.queryByText('Overview content')).not.toBeInTheDocument();
  });

  it('uses defaultTabId when provided', () => {
    render(
      <Tabs
        tabs={tabs}
        defaultTabId="stats"
      />
    );

    expect(screen.getByText('Stats content')).toBeInTheDocument();
  });

  it('supports arrow key navigation between tabs', async () => {
    const user = userEvent.setup();

    render(<Tabs tabs={tabs} />);

    const overviewTab = screen.getByRole('tab', { name: 'Overview' });
    const statsTab = screen.getByRole('tab', { name: 'Stats' });

    overviewTab.focus();
    await user.keyboard('{ArrowRight}');

    expect(statsTab).toHaveFocus();
    expect(statsTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Stats content')).toBeInTheDocument();
  });

  it('uses roving tabindex so only active tab is tabbable', () => {
    render(<Tabs tabs={tabs} />);

    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Stats' })).toHaveAttribute('tabindex', '-1');
  });
});