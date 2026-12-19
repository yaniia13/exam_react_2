import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import CharacterList from './CharacterList';

afterEach(() => {
  cleanup();
});

describe('CharacterList', () => {
  it('renders a card for every character', () => {
    const characters = [
      {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        image: 'rick.png',
      },
      {
        id: 2,
        name: 'Morty Smith',
        status: 'Alive',
        species: 'Human',
        image: 'morty.png',
      },
    ];

    render(<CharacterList characters={characters} />);

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Morty Smith' })).toBeInTheDocument();
  });

  it('renders an empty grid when there are no characters', () => {
    const { container } = render(<CharacterList characters={[]} />);

    expect(container.querySelector('.character-grid')).toBeInTheDocument();
    expect(screen.queryAllByRole('heading', { level: 2 })).toHaveLength(0);
  });
});
