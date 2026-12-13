// #region Imports
import { builtinModules } from 'node:module';
import { posix } from 'node:path';
import ts from 'typescript';
import type { IPackedPackageDefinition } from './interfaces/IPackedPackageDefinition.js';
import type { IPackedPackageManifest } from './interfaces/IPackedPackageManifest.js';
// #endregion

/**
 * Checks dependency direction and platform boundaries in the shipped JavaScript and declarations.
 *
 * @param definition - Owning package and its permitted dependency boundary.
 * @param manifest - Actual published dependency metadata.
 * @param file - File path relative to its installed package.
 * @param text - Shipped JavaScript or declaration source.
 * @throws An error for Node leakage, undeclared or unpermitted dependencies, or escaping
 * relative imports.
 *
 * @public
 */
export function verifyPackedImports(
    definition: IPackedPackageDefinition,
    manifest: IPackedPackageManifest,
    file: string,
    text: string,
): void {
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    const builtins = new Set(
        builtinModules.flatMap((name) => [
            name,
            name.replace(/^node:/u, ''),
            'node:' + name.replace(/^node:/u, ''),
        ]),
    );
    const declared = {
        ...manifest.dependencies,
        ...manifest.optionalDependencies,
        ...manifest.peerDependencies,
    };
    const scope = definition.name.split('/')[0] + '/';
    const inspectSpecifier = (specifier: string): void => {
        if (specifier.includes('\\'))
            throw new Error(
                `${manifest.name}/${file}: import paths must use portable forward slashes.`,
            );
        if (specifier.startsWith('.')) {
            const target = posix.normalize(posix.join(posix.dirname(file), specifier));
            if (target === '..' || target.startsWith('../'))
                throw new Error(
                    `${manifest.name}/${file}: relative import escapes the packed owner.`,
                );
            return;
        }
        if (builtins.has(specifier))
            throw new Error(
                `${manifest.name}/${file}: browser or portable package imports Node ${specifier}.`,
            );
        const name = specifier.startsWith('@')
            ? specifier.split('/').slice(0, 2).join('/')
            : specifier.split('/')[0];
        if (!name || !Object.hasOwn(declared, name))
            throw new Error(
                `${manifest.name}/${file}: undeclared or platform import ${specifier}.`,
            );
        if (definition.sdkDependencies.includes(name)) return;
        if (name.startsWith(scope) && name.split('/')[1]?.startsWith('presenter-'))
            throw new Error(
                `${manifest.name}/${file}: adapter dependency points outside the allowed package graph.`,
            );
        if (!definition.externals.includes(name))
            throw new Error(
                `${manifest.name}/${file}: imports ${name}, which is not a permitted external dependency.`,
            );
    };
    for (const reference of source.typeReferenceDirectives) {
        if (reference.fileName === 'node')
            throw new Error(
                `${manifest.name}/${file}: browser or portable declarations reference Node types.`,
            );
    }
    const visit = (node: ts.Node): void => {
        if (
            (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
            node.moduleSpecifier &&
            ts.isStringLiteral(node.moduleSpecifier)
        )
            inspectSpecifier(node.moduleSpecifier.text);
        if (
            ts.isImportTypeNode(node) &&
            ts.isLiteralTypeNode(node.argument) &&
            ts.isStringLiteral(node.argument.literal)
        )
            inspectSpecifier(node.argument.literal.text);
        if (
            ts.isCallExpression(node) &&
            (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
                (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
        ) {
            const argument = node.arguments[0];
            if (argument && ts.isStringLiteral(argument)) inspectSpecifier(argument.text);
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
}
