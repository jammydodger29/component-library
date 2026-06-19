import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App theme switch', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('defaults to light theme and syncs document attribute', () => {
    render(<App />);

    const themeSwitch = screen.getByRole('switch', {
      name: /switch between light and dark mode/i,
    });

    expect(themeSwitch).not.toBeChecked();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('toggles to dark theme and persists selection', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('switch', {
      name: /switch between light and dark mode/i,
    }));

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(window.localStorage.getItem('component-library-theme')).toBe('dark');
  });

  it('uses previously saved theme from localStorage', () => {
    window.localStorage.setItem('component-library-theme', 'dark');

    render(<App />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByRole('switch', {
      name: /switch between light and dark mode/i,
    })).toBeChecked();
  });
});
