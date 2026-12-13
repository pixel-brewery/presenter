// #region Imports
import { defineConfig } from 'vitest/config';
// #endregion

export default defineConfig({
    test: {
        include: ['src/**/*.spec.{ts,mjs}'],
        environment: 'node',
        maxWorkers: 1,
        fileParallelism: false,
    },
});
