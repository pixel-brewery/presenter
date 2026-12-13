# Releases and public handover

The eight `@pixel-brewery/presenter-*` libraries share one fixed Nx release group named
`presenter`: one version, one `v{version}` tag and one GitHub Release. The packages publish to
GitHub Packages with public access; the workspace and the `nx-tasks` tooling stay private packages.
A normal authorized source merge to `main` starts the automatic release. Manual release dispatch,
package publication and visibility changes retain the owner's separate authorization.

The release mechanics match the other Pixel Brewery repositories: the same workflows, root
commands, source-bound release artifact and protected metadata pull request.

## Commands

| Command                      | Effect                                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| `yarn release:dry-run`       | Previews the next patch version, manifests and changelogs without writing.                    |
| `yarn release:first:dry-run` | Previews the first release, which publishes the version on disk.                              |
| `yarn release`               | Dispatches the release workflow on `main` with a patch increment (same as `release:patch`).   |
| `yarn release:minor`         | Dispatches the release workflow with a minor increment; `release:major` with a major one.     |
| `yarn release:version`       | Versions the workspace and writes the changelogs; the release workflow runs it.               |
| `yarn release:nx`            | Runs `nx release --skip-publish` with the given arguments.                                    |
| `yarn release:publish`       | Builds, checks the ESM exports and publishes through `nx release publish` (owner-only).       |
| `yarn release:verify`        | Downloads the served versions from GitHub Packages and checks integrity, exports and license. |

The dispatch commands use the GitHub CLI and require the owner's authorization.

## First release

Nx resolves the current version from the latest `v{version}` tag. Without a merged tag,
`release:version` passes `--first-release` and the common version in the package manifests as the
exact version, so packages authored at `0.1.0` release `0.1.0` rather than the patch increment
`0.1.1`. An explicitly requested exact version takes precedence. Every later release increments
from the latest tag. Nx then pins the internal `@pixel-brewery/presenter-*` dependencies to the
released version (`preserveLocalDependencyProtocols: false`) and updates the lockfile.

## Protection and installation prerequisites

The checked-in [main ruleset](../../.github/repository-rules/main-protection.json) requires pull
requests, resolved review conversations, preserved history and the `Lint, Typecheck, Test & Build`
check from GitHub Actions integration 15368; branches need not be up to date with `main`. It has no
bypass actors. The release automation reads the effective rules and refuses an automatic metadata
merge if the pull-request rule or this required CI check is absent. The repository's public identity
is also checked by its immutable ID 1494815687, name, default branch and visibility; matching a
repository name alone grants nothing.

Keep workflow-default token permissions restricted to read. GitHub's repository setting **Allow
GitHub Actions to create and approve pull requests** is needed for the metadata pull request to be
created with the existing `GITHUB_TOKEN`. The implementation never requests or submits a review, and
this setting does not replace required reviews, status checks or branch rules. No release App,
personal access token or new secret is required. The main-only `release-main` and `github-pages`
environments are used by publication and documentation.

Installation needs read access to the `@pixel-brewery` development dependencies on GitHub Packages,
such as the Mosaik packages; grant this repository Actions access on those packages. Package
publication uses the same workflow token. Package visibility and repository visibility are separate
settings.

## One verified artifact and a protected metadata pull request

1. A public `main` push or an explicitly authorized release dispatch selects one exact source. An
   automatic request supplies `source_sha`; a different selected or superseding main revision stops
   preparation. A verified release-metadata merge is recognized and does not recursively increment
   another patch version.
2. The read-only preparation job resolves the next version once through Nx, updates the internal
   dependency versions, changelogs and lockfile, and runs the full `verify:ci`. Its packed-package
   check installs the actual package tarballs into an isolated consumer and retains them in
   `tmp/packages`. The changelogs come from `.github/scripts/changelogRenderer.mjs`, the default Nx
   renderer with the identifiers of `public:check` replaced by `[private]`, so a commit subject
   that names one cannot stop the release.
3. The release owner permits only the metadata paths: the root changelog, the lockfile, the
   generated `docs/api/api-index.json` (it records the package versions), plus package manifests,
   changelogs and READMEs. It creates one candidate whose sole parent is the source and records that
   source, candidate, version and exact archive checksums in an immutable artifact named for the
   original run ID. The upload is not overwritten by a later preparation attempt.
4. A trusted native-Node metadata job imports and verifies that artifact without installing
   dependencies. It pushes only the source-bound `release/presenter/<source-sha>` branch and creates
   one GitHub Actions metadata pull request. Its complete JSON body contains exactly `source`,
   `candidate`, `version` and `runId`; the actor ID, same-repository head and base, branch and record
   are checked.
5. GitHub creates an approval-pending CI run for the native-token metadata pull request. A separate
   job bound to the original artifact verifies the same bundle and archive hashes, all four record
   fields and the merge commit against the reviewed CI policy, and authorizes the actual CI run
   through GitHub's approval endpoint. Only the metadata integration job can request a merge.
6. Only the current successful CI attempt, its complete job, effective protection and an unchanged
   source and head permit a normal SHA-guarded squash merge. The actual main commit must have the
   same tree as the prepared candidate and the original source as its parent.
7. A separate continuation job re-verifies the original artifact and the merged pull request before
   requesting main CI and documentation. The `release-main` publisher verifies the artifact again,
   binds it to the actual merged main commit and pushes only the version tag, never a metadata
   commit directly to protected `main`. Registry versions with identical integrity are resumed;
   different bytes stop publication. Downloaded registry tarballs must match the tested archives
   before the GitHub Release is announced with the changelog section of the version.

A superseding source, changed record or head, metadata containing runtime changes, missing
protection, failed CI, an ambiguous association or an unequal publication tree stops the affected
candidate without bypassing rules or preparing a hidden replacement. Its original run and artifact
remain available for diagnosis.

The release executor lives in the private Nx plugin `tools/nx-plugins/nx-tasks`
(`src/executors/release`, with its GitHub boundary in `src/lib/github`). Its `release` target has
typed options, a schema and caching disabled. Privileged jobs run the same implementation through
native Node, so no workspace dependency or pull-request artifact executes with write permissions.
Its specs run in the `nx-tasks` `test` target; `yarn ci:check` typechecks the automation and runs
the specs of `.github/scripts`.

## Dependency and documentation continuation

All npm and GitHub Actions updates use the complete CI and the ordinary protected merge. Related
package families are grouped. A Dependabot pull request whose required checks are green is
squash-merged by `.github/workflows/dependabot-merge.yml`, which runs after each completed `CI` run
and hourly. Because a `GITHUB_TOKEN` merge starts no `push` workflows, it then dispatches CI and
documentation with the merge commit as `expected_head_sha` and the release with it as `source_sha`.

Only the reviewed read-only CI baseline in `verificationPolicy.reviewedCiSha256` authorizes the
execution of a metadata pull request's CI: the normalized SHA-256 of `.github/workflows/ci.yml` on
main must match that constant, and the pull request's normalized CI must equal main's.
Normalization changes only full 40-character action pins. Any other edit of `ci.yml` requires a
conscious review and an update of that digest; the release specs fail until it matches.

The documentation workflow (`docs.yml`, **Publish documentation**) builds the project website on
every `main` push and deploys it to GitHub Pages when the repository variable
`PRESENTER_PAGES_ENABLED` is `true`.

## Recover the retained run

The resume and recovery jobs run in `.github/workflows/release-recovery.yml`. The metadata job waits
for at most 90 polls separated by 30 seconds. If CI is still pending, the named pending step fails
and preserves the pull request, artifact and source. When that exact CI attempt succeeds, the
trusted continuation checks its complete job, metadata provenance, current protection, original
source and unexpired artifact, and reruns only the failed jobs of the original release run. It never
dispatches another release or repeats a successful version preparation. Release completion and the
hourly fallback also inspect the current metadata branch and the main commit association, which
covers a later human metadata merge.

Cancelled runs, preparation or publication failures, failed checks, expired artifacts, changed
candidates and superseding sources are retained for inspection and are not blindly retried. An
owner can rerun a failed publication job while its verified artifact is available and main still
points to the publication commit; matching registry uploads are reused.
