import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { moved } from '../src/lib/moved';

test('old addresses and anchors stay as they are', () => {
    expect(moved).toMatchSnapshot();
});

test('the script follows the anchor, or goes to the page', () => {
    const source = readFileSync('src/layouts/MovedLayout.astro', 'utf8');
    const script = source.match(/<script is:inline>([\s\S]*?)<\/script>/)![1];
    const run = (hash: string) => {
        let target = '';
        const item = { querySelector: () => ({ href: '/new/#a' }) };
        const list = { dataset: { movedTo: '/new/' }, contains: (x: unknown) => x === item };
        new Function('document', 'location', script)(
            { querySelector: () => list, getElementById: (id: string) => (id === 'a' ? item : null) },
            { hash, replace: (url: string) => (target = url) },
        );
        return target;
    };
    expect(run('#a')).toBe('/new/#a');
    expect(run('#x')).toBe('/new/');
    expect(run('')).toBe('/new/');
});
