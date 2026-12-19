import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getCharacters } from './characters';

beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
});

describe('characters api', () => {
    it('returns characters on successful response', async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => ({
                info: { pages: 1 },
                results: [{ id: 1, name: 'Rick' }],
            }),
        });

        const data = await getCharacters({
            name: 'rick',
            status: 'alive',
            page: 1
        });

        expect(data.results).toHaveLength(1);
        expect(fetch).toHaveBeenCalledWith(
            'https://rickandmortyapi.com/api/character?name=rick&status=alive&page=1'
        );
    });

    it('returns an empty list on 404', async () => {
        fetch.mockResolvedValue({
            ok: false,
            status: 404
        });

        const data = await getCharacters({
            name: 'unknown',
            status: '',
            page: 1
        });

        expect(data.results).toHaveLength(0);
    });

    it('throws an error on 500', async () => {
        fetch.mockResolvedValue({
            ok: false,
            status: 500
        });


        await expect(getCharacters({
            name: 'unknown',
            status: '',
            page: 1
        })).rejects.toThrow('Couldnt download character')
    });

    it('throws an error when fetch rejects', async () => {
        fetch.mockRejectedValue(new Error('Network failure'));

        await expect(getCharacters({
            name: '',
            status: '',
            page: 1
        })).rejects.toThrow('Не вдалося завантажити персонажів');
    })
})