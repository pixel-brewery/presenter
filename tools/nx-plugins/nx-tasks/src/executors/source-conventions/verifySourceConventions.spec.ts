// #region Imports
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { verifySourceConventions } from './verifySourceConventions.js';
// #endregion

const declaration = `/**\n * Describes the identity of one presenter view.\n *\n * @public\n */\nexport interface IIdentity {\n    /**\n     * Stable view identifier.\n     *\n     * @public\n     */\n    readonly id: string;\n}\n`;

const documentedFunction = `// #region Imports\nimport type { IIdentity } from './interfaces/IIdentity.js';\n// #endregion\n\n/**\n * Reads the identifier of a view.\n *\n * @param identity - View identity to read.\n * @returns The stable identifier.\n *\n * @public\n */\nexport function readIdentity(identity: IIdentity): string {\n    return identity.id;\n}\n`;

describe('verifySourceConventions', () => {
    let root: string;

    beforeEach(async () => {
        root = await mkdtemp(join(tmpdir(), 'presenter-source-conventions-'));
    });

    afterEach(async () => {
        await rm(root, { recursive: true, force: true });
    });

    async function write(file: string, text: string): Promise<void> {
        await mkdir(dirname(join(root, file)), { recursive: true });
        await writeFile(join(root, file), text);
    }

    it('accepts a documented feature contract and rejects stale Git directory casing', async () => {
        // Arrange
        const file = 'libs/example/src/views/interfaces/IIdentity.ts';
        await write(file, declaration);
        // Act / Assert
        await expect(verifySourceConventions(root, ['libs'], [file])).resolves.toBe(1);
        await expect(
            verifySourceConventions(root, ['libs'], [file.replace('/views/', '/Views/')]),
        ).rejects.toThrow('Git index casing differs');
    });

    it('checks every configured scope and skips specs, declarations and build output', async () => {
        // Arrange
        await write('libs/example/src/views/interfaces/IIdentity.ts', declaration);
        await write('libs/example/src/views/readIdentity.ts', documentedFunction);
        await write('libs/example/src/views/readIdentity.spec.ts', 'export const a = 1;');
        await write('libs/example/src/views/shim.d.ts', 'export declare const a: number;');
        await write('libs/example/dist/index.ts', 'export const a = 1, b = 2;');
        await write('libs/example/node_modules/x/index.ts', 'export const a = 1, b = 2;');
        await write('tools/plugin/src/executors/check/executor.ts', 'export const a = 1;');
        // Act / Assert
        await expect(verifySourceConventions(root, ['libs'], [])).resolves.toBe(2);
        await expect(verifySourceConventions(root, ['libs', 'tools'], [])).rejects.toThrow(
            'tools/plugin/src/executors/check/executor.ts:1: Add multiline TSDoc',
        );
    });

    it('rejects a flat interface with incomplete public documentation', async () => {
        // Arrange
        await write(
            'libs/example/src/lib/IIdentity.ts',
            '/** Identity. @public */\nexport interface IIdentity { readonly id: string; }',
        );
        // Act / Assert
        const check = verifySourceConventions(root, ['libs'], []);
        await expect(check).rejects.toThrow('Interfaces belong');
        await expect(verifySourceConventions(root, ['libs'], [])).rejects.toThrow(
            'Use multiline TSDoc',
        );
        await expect(verifySourceConventions(root, ['libs'], [])).rejects.toThrow(
            'place implementation in its cohesive feature directory',
        );
    });

    it('requires a separate access tag on each interface member', async () => {
        // Arrange
        await write(
            'libs/example/src/views/interfaces/IIdentity.ts',
            declaration.replace('     * @public\n', ''),
        );
        // Act / Assert
        await expect(verifySourceConventions(root, ['libs'], [])).rejects.toThrow(
            'Place the declaration access tag on its own TSDoc line',
        );
    });

    it('rejects uppercase directories, missing import regions and several public declarations', async () => {
        // Arrange
        await write(
            'libs/example/src/Views/readIdentity.ts',
            documentedFunction.replace('// #region Imports\n', '').replace('// #endregion\n', '') +
                '\n/**\n * Second.\n *\n * @public\n */\nexport const second = 2;\n',
        );
        // Act
        const error = await verifySourceConventions(root, ['libs'], []).catch(
            (reason: unknown) => reason as Error,
        );
        // Assert
        expect(error).toBeInstanceOf(Error);
        expect((error as Error).message).toContain('source directories must be lowercase');
        expect((error as Error).message).toContain('Wrap the initial import block');
        expect((error as Error).message).toContain('Keep one public declaration');
        expect((error as Error).message).toContain('Filename must match public declaration second');
    });

    it('treats documented function overloads as one public declaration', async () => {
        // Arrange
        const overload = (parameter: string, type: string): string =>
            `/**\n * Reads a value.\n *\n * @param value - Value to read.\n * @returns The value.\n *\n * @public\n */\nexport function readValue(value: ${type}): ${type}${parameter}\n`;
        await write(
            'libs/example/src/views/readValue.ts',
            overload(';', 'string') +
                overload(';', 'number') +
                overload(' {\n    return value;\n}', 'unknown'),
        );
        await write(
            'libs/example/src/views/readOther.ts',
            overload(' {\n    return value;\n}', 'string').replace('readValue', 'readOther') +
                overload(' {\n    return value;\n}', 'number').replace('readValue', 'readThird'),
        );
        // Act
        const result = verifySourceConventions(root, ['libs'], []);
        // Assert
        await expect(result).rejects.toThrow(/readOther\.ts:\d+: Keep one public declaration/);
        await expect(result).rejects.not.toThrow('readValue.ts');
    });

    it('requires documented parameters, results and explicit class member visibility', async () => {
        // Arrange
        await write(
            'libs/example/src/views/Counter.ts',
            '/**\n * Counts.\n *\n * @public\n */\nexport class Counter {\n' +
                '    /**\n     * Adds.\n     *\n     * @public\n     */\n    add(value: number): number {\n        return value;\n    }\n}\n',
        );
        // Act
        const error = await verifySourceConventions(root, ['libs'], []).catch(
            (reason: unknown) => reason as Error,
        );
        // Assert
        expect((error as Error).message).toContain('Declare class member visibility explicitly');
        expect((error as Error).message).toContain('Document @param value -');
        expect((error as Error).message).toContain('Document the result with @returns');
    });

    it('confines abstract classes to abstracts directories', async () => {
        // Arrange
        await write(
            'libs/example/src/views/Base.ts',
            '/**\n * Base.\n *\n * @public\n */\nexport abstract class Base {}\n',
        );
        // Act / Assert
        await expect(verifySourceConventions(root, ['libs'], [])).rejects.toThrow(
            'libs/example/src/views/Base.ts:6: Abstract classes belong',
        );
    });
});
