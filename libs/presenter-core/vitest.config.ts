// #region Imports

import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// #endregion

export default defineConfig({
    root: fileURLToPath(new URL('.', import.meta.url)),
    test: { include: ['src/**/*.spec.ts'], globals: true, maxWorkers: 1 },
});
