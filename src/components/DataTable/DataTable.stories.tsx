import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable, type DataTableColumn } from './DataTable';

type TeamStanding = {
  id: number;
  rank: number;
  name: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
};

const standings: TeamStanding[] = [
  {
    id: 1,
    rank: 1,
    name: 'Arsenal',
    played: 20,
    wins: 14,
    draws: 4,
    losses: 2,
    goalsFor: 43,
    goalsAgainst: 18,
    goalDifference: 25,
    points: 46,
  },
  {
    id: 2,
    rank: 2,
    name: 'Manchester City',
    played: 20,
    wins: 13,
    draws: 5,
    losses: 2,
    goalsFor: 48,
    goalsAgainst: 22,
    goalDifference: 26,
    points: 44,
  },
];

const columns: DataTableColumn<TeamStanding>[] = [
  {
    key: 'rank',
    header: '#',
    render: (team) => <strong>{team.rank}</strong>,
    align: 'center',
  },
  {
    key: 'team',
    header: 'Team',
    render: (team) => team.name,
  },
  {
    key: 'played',
    header: 'P',
    render: (team) => team.played,
    align: 'center',
  },
  {
    key: 'wins',
    header: 'W',
    render: (team) => team.wins,
    align: 'center',
  },
  {
    key: 'draws',
    header: 'D',
    render: (team) => team.draws,
    align: 'center',
  },
  {
    key: 'losses',
    header: 'L',
    render: (team) => team.losses,
    align: 'center',
  },
  {
    key: 'goalsFor',
    header: 'GF',
    render: (team) => team.goalsFor,
    align: 'center',
  },
  {
    key: 'goalsAgainst',
    header: 'GA',
    render: (team) => team.goalsAgainst,
    align: 'center',
  },
  {
    key: 'goalDifference',
    header: 'GD',
    render: (team) => <strong>{team.goalDifference}</strong>,
    align: 'center',
  },
  {
    key: 'points',
    header: 'Pts',
    render: (team) => <strong>{team.points}</strong>,
    align: 'center',
  },
];

const meta: Meta<typeof DataTable<TeamStanding>> = {
  title: 'Components/DataTable',
  component: DataTable<TeamStanding>,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof DataTable<TeamStanding>>;

export const Standings: Story = {
  args: {
    data: standings,
    columns,
    getRowKey: (team) => team.id,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    getRowKey: (team) => team.id,
    emptyMessage: 'No teams found',
  },
};