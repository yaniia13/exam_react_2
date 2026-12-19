import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from './SearchBar';

afterEach(() => {
  cleanup();
});

describe('SearchBar', () => {
  it('calls onSearch with the entered name after Find is clicked', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByRole('searchbox'), 'Rick');
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    expect(onSearch).toHaveBeenCalledWith('Rick');
  });

  it('calls onSearch with the entered name after Enter is pressed', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByRole('searchbox'), 'Rick');
    await user.keyboard('{Enter}');

    expect(onSearch).toHaveBeenCalledWith('Rick');
  });
});
