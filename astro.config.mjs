// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import indexnow from 'astro-indexnow';
import sitemap from '@astrojs/sitemap';
import { mkdir, writeFile } from 'fs/promises';
import { promisify } from 'util';
import { exec } from 'child_process';
import { moved } from './src/lib/moved.ts';

const integrations = [
    // The old addresses only forward to other pages.
    sitemap({ filter: page => !(new URL(page).pathname.slice(1) in moved) }),
];

if (process.env.INDEXNOW_KEY) {
    integrations.push(
        indexnow({
            key: process.env.INDEXNOW_KEY,
        }),
    );
}

export default defineConfig({
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: 'Anonymous Pro',
            cssVariable: '--font-anonymous-pro',
        },
        {
            provider: fontProviders.fontsource(),
            name: 'Ubuntu',
            cssVariable: '--font-ubuntu',
        },
    ],
    // Astro 7 defaults to 'jsx', which drops whitespace between inline elements.
    compressHTML: true,
    integrations,
    site: 'https://metacyclopedia.github.io',
});
