import { buildQuery } from '../utils/buildQuery';

const api = 'https://rickandmortyapi.com/api';


export async function getCharacters({ name, status, page }) {
    const query = buildQuery({
        name: name?.trim() ?? '',
        status,
        page,
    });
    const url = `${api}/character${query ? `?${query}` : ''}`;

    let response;

    try {
        response = await fetch(url);
    } catch {
        throw new Error('Не вдалося завантажити персонажів');
    }

    if (response.status === 404) {
        return { results: [], info: null };
    }

    if (!response.ok) {
        throw new Error('Couldnt download character');
    }

    return response.json();
}
