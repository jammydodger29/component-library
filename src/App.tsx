import './App.css';
import { useEffect, useState } from 'react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { DataTable, type DataTableColumn } from './components/DataTable';
import { Input } from './components/Input';
import { Modal } from './components/Modal';
import { Radio } from './components/Radio';
import { Select } from './components/Select';
import { Switch } from './components/Switch';
import { Tabs } from './components/Tabs';
import { Toast } from './components/Toast';

type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'component-library-theme';

function getInitialTheme(): Theme {
  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

type TeamRow = {
  id: number;
  team: string;
  played: number;
  points: number;
  form: string;
};

const teamRows: TeamRow[] = [
  { id: 1, team: 'Arsenal', played: 38, points: 86, form: 'W W D W W' },
  { id: 2, team: 'Liverpool', played: 38, points: 84, form: 'W D W W L' },
  { id: 3, team: 'Manchester City', played: 38, points: 82, form: 'W W W D W' },
  { id: 4, team: 'Aston Villa', played: 38, points: 71, form: 'W L D W W' },
];

const teamColumns: DataTableColumn<TeamRow>[] = [
  {
    key: 'team',
    header: 'Team',
    render: (row) => row.team,
  },
  {
    key: 'played',
    header: 'Played',
    render: (row) => row.played,
    align: 'center',
  },
  {
    key: 'points',
    header: 'Points',
    render: (row) => row.points,
    align: 'center',
  },
  {
    key: 'form',
    header: 'Form',
    render: (row) => row.form,
    align: 'right',
  },
];

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [selectedFormation, setSelectedFormation] = useState('4-3-3');
  const [isLiveUpdatesEnabled, setIsLiveUpdatesEnabled] = useState(true);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  return (
    <main className="app">
      <header className="appHeader">
        <h1>Component Library</h1>
        <p>
          Welcome to the Component Library!
        </p>

        <div className="headerThemeSwitch">
          <Switch
            id="theme-toggle"
            description="Switch between light and dark mode"
            checked={theme === 'dark'}
            onChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            boxed={false}
          />
        </div>
      </header>

      <section className="showcaseSection" aria-labelledby="buttons-heading">
        <h2 id="buttons-heading">Button</h2>
        <div className="buttonRow">
          <Button variant="primary" size="md">Primary Button</Button>
          <Button variant="secondary" size="md">Secondary Button</Button>
          <Button variant="ghost" size="md">Ghost Button</Button>
        </div>
      </section>

      <section className="showcaseSection" aria-labelledby="card-heading">
        <h2 id="card-heading">Card</h2>
        <div className="cardGrid">
          <Card>
            <h3>Arsenal</h3>
            <div className="cardMeta">
              <p>
                <span>Founded:</span> 1886
              </p>
              <p>
                <span>Venue:</span> Emirates Stadium
              </p>
              <p>
                <span>Code:</span> ARS
              </p>
            </div>
          </Card>

          <Card>
            <div className="cardTopRow">
              <div className="cardBadge" aria-hidden="true">LIV</div>
              <p className="cardStatus">Top 4 Form</p>
            </div>

            <h3>Liverpool</h3>

            <div className="cardMeta">
              <p>
                <span>Manager:</span> Arne Slot
              </p>
              <p>
                <span>Recent:</span> W W D W
              </p>
            </div>

            <div className="cardActions">
              <Button variant="ghost" size="sm">Details</Button>
              <Button variant="primary" size="sm">Shortlist</Button>
            </div>
          </Card>
        </div>
      </section>

      <section className="showcaseSection" aria-labelledby="datatable-heading">
        <h2 id="datatable-heading">DataTable</h2>
        <div className="tableDemo">
          <DataTable
            data={teamRows}
            columns={teamColumns}
            getRowKey={(row) => row.id}
          />
        </div>
      </section>

      <section className="showcaseSection" aria-labelledby="input-heading">
        <h2 id="input-heading">Input</h2>
        <div className="inputDemo">
          <Input
            name="team-name"
            label="Team Name"
            placeholder="Enter team name"
          />

          <Input
            name="manager"
            label="Manager"
            placeholder="Enter manager name"
            helperText="Use full legal name where possible"
          />

          <Input
            name="stadium"
            label="Stadium"
            placeholder="Enter stadium"
            error="Stadium is required"
          />
        </div>
      </section>

      <section className="showcaseSection" aria-labelledby="select-heading">
        <h2 id="select-heading">Select</h2>
        <div className="selectDemo">
          <Select
            name="league"
            label="League"
            placeholder="Select a league"
            options={[
              { value: 'premier', label: 'Premier League' },
              { value: 'championship', label: 'Championship' },
              { value: 'league1', label: 'League One' },
              { value: 'league2', label: 'League Two' },
            ]}
          />
        </div>
      </section>

      <section className="showcaseSection" aria-labelledby="radio-heading">
        <h2 id="radio-heading">Radio</h2>
        <Radio
          name="formation"
          legend="Preferred Formation"
          value={selectedFormation}
          onChange={(value) => setSelectedFormation(value)}
          helperText="Choose the setup your team uses most often"
          options={[
            {
              value: '4-3-3',
              label: '4-3-3',
              description: 'High press with wide attacking play',
            },
            {
              value: '4-2-3-1',
              label: '4-2-3-1',
              description: 'Balanced shape with a central creator',
            },
            {
              value: '3-5-2',
              label: '3-5-2',
              description: 'Wing-back system with two strikers',
            },
          ]}
        />
      </section>

      <section className="showcaseSection" aria-labelledby="switch-heading">
        <h2 id="switch-heading">Switch</h2>
        <Switch
          id="live-updates"
          label="Live Match Updates"
          description="Enable real-time score and event notifications"
          checked={isLiveUpdatesEnabled}
          onChange={(checked) => setIsLiveUpdatesEnabled(checked)}
        />
      </section>

      <section className="showcaseSection" aria-labelledby="modal-heading">
        <h2 id="modal-heading">Modal</h2>
        <div className="buttonRow">
          <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>Open Modal</Button>
        </div>
      </section>

      <section className="showcaseSection" aria-labelledby="tabs-heading">
        <h2 id="tabs-heading">Tabs</h2>
        <Tabs
          ariaLabel="Team overview tabs"
          tabs={[
            {
              id: 'overview',
              label: 'Overview',
              content: (
                <p>
                  Arsenal finished with 86 points and one of the strongest defensive records.
                </p>
              ),
            },
            {
              id: 'stats',
              label: 'Stats',
              content: (
                <p>
                  Average possession: 58%, goals scored: 91, goals conceded: 29.
                </p>
              ),
            },
            {
              id: 'next-fixture',
              label: 'Next Fixture',
              content: (
                <p>
                  Next match: Arsenal vs Liverpool, Saturday 15:00 at Emirates Stadium.
                </p>
              ),
            },
          ]}
        />
      </section>

      <section className="showcaseSection" aria-labelledby="toast-heading">
        <h2 id="toast-heading">Toast</h2>
        <div className="buttonRow">
          <Button variant="primary" size="md" onClick={() => setIsToastVisible(true)}>
            Show Toast
          </Button>
        </div>

        {isToastVisible && (
          <Toast
            title="Changes Saved"
            variant="success"
            onClose={() => setIsToastVisible(false)}
          >
            Your team settings were updated successfully.
          </Toast>
        )}
      </section>

      <Modal
        isOpen={isModalOpen}
        title="Sample Modal"
        onClose={() => setIsModalOpen(false)}
      >
        <p>This is a sample modal that opens when you click the "Open Modal" button.</p>
        <p>You can close it by clicking the X button, clicking outside, or pressing Escape.</p>
      </Modal>
    </main>
  )
}

export default App
