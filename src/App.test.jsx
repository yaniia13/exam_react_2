import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { getCharacters } from './api/characters';

vi.mock('./api/characters', () => ({
  getCharacters: vi.fn(),
}));

const character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'rick.png',
};

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
});

describe('App', () => {
  it('shows loading and then character cards', async () => {
    let resolveRequest;
    getCharacters.mockImplementation(() => new Promise((resolve) => {
      resolveRequest = resolve;
    }));

    render(<App />);
    expect(screen.getByText('Завантаження...')).toBeInDocument();

    resolveRequest({ info: { pages: 1 }, results: [character] });

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });

  it('uses the entered name when Find is clicked', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue({ info: { pages: 1 }, results: [character] });

    render(<App />);
    await user.type(screen.getByRole('searchbox'), 'Morty');
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    expect(getCharacters).toHaveBeenCalledWith({ name: 'Morty', status: '', page: 1 });
  });

  it('updates the list when status filter changes', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue({ info: { pages: 1 }, results: [character] });

    render(<App />);
    await user.selectOptions(screen.getByLabelText('Статус'), 'alive');

    expect(getCharacters).toHaveBeenCalledWith({ name: '', status: 'alive', page: 1 });
  });

  it('disables Back on page one and Next changes the page', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue({ info: { pages: 2 }, results: [character] });

    render(<App />);
    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Вперед' }));

    expect(screen.getByText('2/2')).toBeInTheDocument();
  });

  it('shows a message for an empty result', async () => {
    getCharacters.mockResolvedValue({ info: { pages: 0 }, results: [] });

    render(<App />);

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument();
  });

  it('shows an alert and retries a failed request', async () => {
    const user = userEvent.setup();
    getCharacters
      .mockRejectedValueOnce(new Error('Не вдалося завантажити персонажів'))
      .mockResolvedValueOnce({ info: { pages: 1 }, results: [character] });

    render(<App />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Повторити' }));

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(getCharacters).toHaveBeenCalledTimes(2);
  });
});
