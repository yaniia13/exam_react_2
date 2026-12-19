import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Pagination from './Pagination';

afterEach(() => {
  cleanup();
});

describe('Pagination', () => {
  it('disables Back on the first page', () => {
    render(
      <Pagination
        cur_page={1}
        all_pages={3}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled();
  });

  it('calls onNext and disables Next on the last page', async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();

    const { rerender } = render(
      <Pagination
        cur_page={2}
        all_pages={3}
        onPrevious={vi.fn()}
        onNext={onNext}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Вперед' }));
    expect(onNext).toHaveBeenCalledOnce();

    rerender(
      <Pagination
        cur_page={3}
        all_pages={3}
        onPrevious={vi.fn()}
        onNext={onNext}
      />,
    );

    expect(screen.getByRole('button', { name: 'Вперед' })).toBeDisabled();
  });
});
