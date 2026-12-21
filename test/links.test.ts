import { describe, expect, test } from 'bun:test';
import { isExternal, linkAttributes } from '../src/lib/links';

describe('isExternal', () => {
    test.each([
        'https://www.youtube.com/watch?v=abc',
        'http://a.aliexpress.com/_mstR7JW',
        'HTTPS://EXAMPLE.COM/',
        '//example.com/path',
    ])('%s is external', href => {
        expect(isExternal(href)).toBe(true);
    });

    test.each([
        '/parts/',
        '/Downloads/Fault Codes.xlsx',
        'parts/',
        '#section',
        'mailto:someone@example.com',
        '/search?next=https://example.com/',
    ])('%s is internal', href => {
        expect(isExternal(href)).toBe(false);
    });
});

describe('linkAttributes', () => {
    test('external links open in a new tab without an opener', () => {
        expect(linkAttributes('https://example.com/')).toEqual({
            target: '_blank',
            rel: 'noopener noreferrer',
        });
    });

    test('internal links stay in the same tab', () => {
        expect(linkAttributes('/files/')).toEqual({
            target: '_self',
            rel: undefined,
        });
    });
});
