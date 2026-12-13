// #region Imports

import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// #endregion

export default defineConfig({
    root: fileURLToPath(new URL('.', import.meta.url)),
    plugins: [svelte({ configFile: false })],
    resolve: { conditions: ['browser'] },
    test: { include: ['src/**/*.spec.ts'], environment: 'jsdom', globals: true, maxWorkers: 1 },
});
