import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: (
      <>
        <h3>Player Profile</h3>
        <p>
          View performance metrics and scouting insights.
        </p>
      </>
    ),
  },
};

export const MatchCard: Story = {
  args: {
    children: (
      <>
        <h3>Manchester United vs Arsenal</h3>
        <p>Premier League</p>
        <strong>2 - 1</strong>
      </>
    ),
  },
};