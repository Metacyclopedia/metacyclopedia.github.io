// Checks the built site in dist/. Run `bun run build` first.
import { describe, expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

import { isExternal } from '../src/lib/links';
import { moved } from '../src/lib/moved';

const dist = join(import.meta.dir, '..', 'dist');
const site = 'https://metacyclopedia.github.io';

function htmlFiles(dir: string): string[] {
    return readdirSync(dir, { recursive: true, encoding: 'utf8' })
        .filter(file => file.endsWith('.html'))
        .map(file => join(dir, file));
}

function localTargets(html: string): string[] {
    const urls = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map(m => m[1]);
    const styleUrls = [...html.matchAll(/url\((?:&quot;|")?([^")&]+)/g)].map(m => m[1]);

    return [...urls, ...styleUrls]
        .map(url => url.replaceAll('&amp;', '&'))
        .map(url => (url.startsWith(site) ? url.slice(site.length) || '/' : url))
        .filter(url => url && !/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url));
}

function resolves(fromFile: string, url: string): boolean {
    const path = decodeURIComponent(url.split(/[?#]/)[0]);
    let target = normalize(path.startsWith('/') ? join(dist, path) : join(dirname(fromFile), path));

    if (existsSync(target) && statSync(target).isDirectory()) {
        target = join(target, 'index.html');
    }

    return existsSync(target);
}

function ids(file: string): Set<string> {
    const html = readFileSync(file, 'utf8');

    return new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
}

function anchorExists(fromFile: string, url: string): boolean {
    const [path, anchor] = url.split('#');
    const start = path.startsWith('/') ? join(dist, path) : join(dirname(fromFile), path);
    const target = path ? join(normalize(start), 'index.html') : fromFile;

    return existsSync(target) && ids(target).has(decodeURIComponent(anchor));
}

describe.skipIf(!existsSync(dist))('built site', () => {
    const pages = existsSync(dist) ? htmlFiles(dist) : [];

    test('has pages', () => {
        expect(pages.length).toBeGreaterThan(20);
    });

    test.each(pages.map(page => [page.slice(dist.length), page]))(
        '%s links only to files that exist',
        (_, page) => {
            const html = readFileSync(page, 'utf8');
            const broken = localTargets(html).filter(url => !resolves(page, url));
            expect(broken).toEqual([]);
        }
    );

    test.each(pages.map(page => [page.slice(dist.length), page]))(
        '%s links only to anchors that exist',
        (_, page) => {
            const html = readFileSync(page, 'utf8');
            const urls = [...html.matchAll(/\shref="([^"]*#[^"]+)"/g)]
                .map(m => (m[1].startsWith(site) ? m[1].slice(site.length) : m[1]))
                .filter(url => !/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url));
            expect(urls.filter(url => !anchorExists(page, url))).toEqual([]);
        }
    );

    // The browser builds the menu, so its links aren't in the built pages.
    test('the menu links only to pages that exist', () => {
        const menu = readFileSync(
            join(import.meta.dir, '..', 'src', 'assets', 'menu-items.ts'),
            'utf8'
        );
        const urls = [...menu.matchAll(/href: '([^']+)'/g)].map(m => m[1]);
        expect(urls.length).toBeGreaterThan(20);
        const local = urls.filter(url => !isExternal(url));
        expect(local.filter(url => !resolves(dist, url))).toEqual([]);
        expect(
            local.filter(url => url.includes('#') && !anchorExists(dist, url))
        ).toEqual([]);
    });

    test.each(Object.entries(moved))('%s forwards to its new page', (path, { to }) => {
        const html = readFileSync(join(dist, path, 'index.html'), 'utf8');
        expect(html).toContain(`<link rel="canonical" href="${new URL(to, site)}">`);
        expect(html).toContain('location.replace(');
    });

    test.each(pages.map(page => [page.slice(dist.length), page]))(
        '%s has no double-escaped HTML entities',
        (_, page) => {
            expect(readFileSync(page, 'utf8')).not.toMatch(/&amp;(#\d+|[a-z]+);/);
        }
    );

    test.each(pages.map(page => [page.slice(dist.length), page]))(
        '%s embeds YouTube only from youtube-nocookie.com',
        (_, page) => {
            expect(readFileSync(page, 'utf8')).not.toMatch(/youtube\.com\/embed\//i);
        }
    );
});
