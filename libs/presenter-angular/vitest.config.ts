// #region Imports

import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// #endregion

export default defineConfig({
    root: fileURLToPath(new URL('.', import.meta.url)),
    oxc: { decorator: { legacy: true } },
    test: {
        include: ['src/**/*.spec.ts'],
        environment: 'jsdom',
        globals: true,
        maxWorkers: 1,
        setupFiles: [fileURLToPath(new URL('./test-setup.ts', import.meta.url))],
    },
});
