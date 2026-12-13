# API documentation

The public TypeScript reference of every Presenter package is generated from its declarations and
English TSDoc. The generator is the `api-docs` executor of the Nx plugin
`tools/nx-plugins/nx-tasks`, built on TypeDoc 0.28 and typedoc-plugin-markdown 4.14.

## Generate and verify

```sh
yarn docs
yarn docs:check
```

`yarn docs` regenerates the reference and writes it to `docs/api/`. `yarn docs:check` generates the
same output without writing and fails when the checkout differs from it. Both targets depend on
`^build`, so the documented packages are built first.

## Inputs

The documented packages are listed in the `packages` option of the `docs` and `docs:check` targets
in `tools/nx-plugins/nx-tasks/project.json`: `presenter-core`, `presenter-browser`,
`presenter-signals`, `presenter-angular`, `presenter-react`, `presenter-preact`, `presenter-vue` and
`presenter-svelte`. Add a package there when it gains a public entry point.

Entry points come from each package's export map. An export that resolves to
`./dist/<path>.d.ts` and `./dist/<path>.js` maps to the source `libs/<package>/src/<path>.ts`,
which TypeDoc compiles with that package's `tsconfig.lib.json`. The reference therefore describes
the same sources and dependency declarations as the build.

## Output

| Path                                 | Contents                                                                                                |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `docs/api/<package>/`                | Markdown reference with `index.md` and one page per member (member router)                              |
| `docs/api/<package>/reflection.json` | The TypeDoc JSON reflection of the package                                                              |
| `docs/api/api-index.json`            | Index of packages, import paths, exports and their destinations (`schemaVersion` 1, `linkBase` `docs/`) |

`docs/api/` is generated. Never edit it by hand: change the TypeScript source or its TSDoc and run
`yarn docs`. The directory is excluded from Prettier, because formatting would create drift against
the generator.

## Validation

Generation fails instead of writing a partial reference when:

- an exported declaration is undocumented. The required kinds include classes, constructors,
  interfaces, type aliases, functions, methods, properties, accessors and variables;
- TypeDoc reports a warning, since every warning is treated as an error;
- the reflected exported symbols of an entry point differ from TypeScript's own export list;
- the output contains a machine-specific absolute path.

## Source conventions

`yarn source:check` runs the `source-conventions` executor before the reference is generated. It
checks the form of the TSDoc the reference is built from: multiline comments, access tags such as
`@public` and `@protected` on their own lines, `@param name - Description` without JSDoc type
annotations, and `@returns` for documented results. It also checks folder casing, `interfaces/`
and `abstracts/` placement and import regions. TypeDoc validates completeness of the public
reference; a semantic review still verifies that the documented behavior is accurate.

Write TSDoc for every exported declaration and every public or protected member, including
interface members. Describe inputs, defaults, results, errors and lifecycle ownership rather than
repeating the symbol's name.
