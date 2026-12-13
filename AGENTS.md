# Pixel Brewery Presenter agent guide

Pixel Brewery Presenter is the framework-neutral Model-View-Presenter runtime: presenters, commands, composable presenter behaviors, trackable signals and their Angular, React, Preact, Vue and Svelte adapters. [The implementation plan](docs/plans/presenter.md) describes the package family, its compatibility contract with `@pixel-brewery/ngpel-mvp` and the acceptance evidence.

## Required skills

- Before every repository task, read and apply [Presenter Architect](.agents/skills/presenter-architect/SKILL.md), its pinned [Pixel Brewery Architect base](.agents/skills/architect/SKILL.md) and the applicable reference modules.
- Before proposing, implementing or reviewing a UI or interaction decision, apply [Presenter Designer](.agents/skills/presenter-designer/SKILL.md). It loads the pinned [Pixel Brewery Designer base](.agents/skills/designer/SKILL.md) and the shared Mosaik catalog workflow. Record the catalog and runtime evidence required by that workflow.
- Keep project-specific rules in the derived skills. Keep the installed upstream skills intact. Update them via Skills CLI at an explicitly reviewed full commit and retain its generated content hashes.

## Agent configuration

- Maintain shared instructions here, canonical roles in the agent configuration, and tool declarations in [.vscode/mcp.json](.vscode/mcp.json). Run `yarn agents:sync` after edits to these sources or the skills.
- Read skill references from their canonical directories. Verify projections with `yarn agents:check` and verify the installed Mosaik tools with `yarn agents:mcp-check`.
- Keep secrets in the calling environment. Project adapters inherit the client's permission, approval and sandbox policy.

## Workspace and delivery

- Work in the designated primary checkout. Obtain the owner's explicit approval for any additional worktree. Keep parallel edits disjoint and assign one owner for staging, commits and refs.
- Follow the installed toolchain and package boundaries. Each package publishes a narrow public API. Tests cover observable behavior, lifecycle, disposal and framework integration boundaries.
- Organize reusable libraries under `libs/`, repository tooling under `tools/nx-plugins/`, and authored architecture and guides under `docs/`.
- Run the local Ship-it review when available before opening any pull request. Respect the actual GitHub rules and owner instructions for commits, pushes, releases and publication.
- Root owns Git staging, commits and refs in this checkout. Workers edit disjoint assigned package directories and never revert concurrent work.
- Keep `presenter-core` free of browser globals, UI frameworks and framework reactivity. It programs against the `IReactivity` port; adapters supply their native signals and depend inward. `presenter-browser` owns DOM event and disabled-state binding for every adapter.
- Preserve the public behavior of `@pixel-brewery/ngpel-mvp` in `presenter-angular`. A behavior change needs an explicit owner decision and a recorded migration note in the plan.
- Use lowercase responsibility directories and group implementation by cohesive feature. Every interface has its own matching file under the owning feature's `interfaces/`; every abstract class belongs in its feature's `abstracts/`, at every nesting depth.
- Use English documentation, colocated meaningful tests, import regions, I-prefixed interfaces, explicit member visibility and Fields/Ctor/Properties/Methods regions. Write multiline English TSDoc for public declarations and public/protected members, including interface members. Put access tags on separate lines and document parameters, results, errors, defaults and lifecycle accurately. Generate the API reference from these sources.
- Verify folder casing in the filesystem and Git index. Use an intermediate name for a case-only rename on case-insensitive filesystems; never change Git's case handling to conceal a mismatch.
- Run focused checks before the full verification. Publication and deployment remain separate owner-controlled steps. Pushes to public `main` start the package [release workflow](docs/guides/releases.md); manual release dispatch and publication outside it require owner authorization.
