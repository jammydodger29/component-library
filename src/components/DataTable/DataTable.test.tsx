import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DataTable, type DataTableColumn } from './DataTable';

type Player = {
  id: number;
  name: string;
  position: string;
};

const players: Player[] = [
  {
    id: 1,
    name: 'Bukayo Saka',
    position: 'RW',
  },
];

const columns: DataTableColumn<Player>[] = [
  {
    key: 'name',
    header: 'Player',
    render: (player) => player.name,
  },
  {
    key: 'position',
    header: 'Position',
    render: (player) => player.position,
  },
];

describe('DataTable', () => {
  it('renders column headers', () => {
    render(
      <DataTable
        data={players}
        columns={columns}
        getRowKey={(player) => player.id}
      />
    );

    expect(screen.getByText('Player')).toBeInTheDocument();
    expect(screen.getByText('Position')).toBeInTheDocument();
  });

  it('renders row data', () => {
    render(
      <DataTable
        data={players}
        columns={columns}
        getRowKey={(player) => player.id}
      />
    );

    expect(screen.getByText('Bukayo Saka')).toBeInTheDocument();
    expect(screen.getByText('RW')).toBeInTheDocument();
  });

  it('renders empty message when there is no data', () => {
    render(
      <DataTable
        data={[]}
        columns={columns}
        getRowKey={(player) => player.id}
        emptyMessage="No players found"
      />
    );

    expect(screen.getByText('No players found')).toBeInTheDocument();
  });
});