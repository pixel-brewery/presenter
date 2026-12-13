import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// The release automation and package verification specs run in the nx-tasks `test` target.
export default defineConfig({
    root: fileURLToPath(new URL('../..', import.meta.url)),
    test: {
        include: ['.github/scripts/**/*.spec.mjs'],
        pool: 'forks',
        maxWorkers: 1,
        fileParallelism: false,
    },
});
