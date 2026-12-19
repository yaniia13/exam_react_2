import { describe, it, expect } from 'vitest';
import { buildQuery } from './buildQuery';

describe('buildQuery', () => {
    it('builds a query with all parameters', () => {
        const res = buildQuery({
            name: 'rick',
            status: 'alive',
            page: 1
        })
        expect(res).toBe('name=rick&status=alive&page=1')
    })

    it('skips empty parameters', () => {
        const result = buildQuery({
            name: '',
            status: 'alive',
            page: 1,
        });

        expect(result).toBe('status=alive&page=1');
    })

    it('encodes special characters', () => {
        const result = buildQuery({
            name: 'rick & morty',
            status: '',
            page: 1,
        });

        expect(result).toBe('name=rick+%26+morty&page=1');
    })
})