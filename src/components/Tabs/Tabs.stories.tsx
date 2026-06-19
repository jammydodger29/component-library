import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  args: {
    ariaLabel: 'Player profile sections',
    tabs: [
      {
        id: 'overview',
        label: 'Overview',
        content: (
          <p>
            View a summary of the player&apos;s role, recent form,
            and scouting notes.
          </p>
        ),
      },
      {
        id: 'stats',
        label: 'Stats',
        content: (
          <p>
            Compare goals, assists, minutes played, and other key
            performance indicators.
          </p>
        ),
      },
      {
        id: 'reports',
        label: 'Reports',
        content: (
          <p>
            Read detailed scouting reports and analyst observations.
          </p>
        ),
      },
    ],
  },
};

export const WithDefaultTab: Story = {
  args: {
    ariaLabel: 'Team sections',
    defaultTabId: 'fixtures',
    tabs: [
      {
        id: 'squad',
        label: 'Squad',
        content: <p>View the current squad list.</p>,
      },
      {
        id: 'fixtures',
        label: 'Fixtures',
        content: <p>View upcoming fixtures.</p>,
      },
      {
        id: 'standings',
        label: 'Standings',
        content: <p>View league standings.</p>,
      },
    ],
  },
};