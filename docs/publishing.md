# Publishing Code Annotations

Extension ID: `gvastethecreator.code-annotations`

Marketplace display name: `Code Annotations: TODO Index`

An existing Marketplace extension already uses the exact display name **Code Annotations** under another publisher. The more specific display name avoids ambiguous search and support while preserving this repository's package ID and the `codeAnnotations.*` public namespace.

Publishing is a separate operator action. Do not publish, create a release, tag, or delete a branch as part of normal implementation.

## Candidate gate

1. Run `pnpm install --frozen-lockfile` on the candidate commit.
2. Run `pnpm run quality`.
3. Run desktop tests on VS Code 1.134.0, current Stable, and Insiders; include Windows, macOS, and Linux Stable.
4. Run `pnpm exec playwright install --with-deps chromium` and `pnpm run test:web`.
5. Run `pnpm run vsix` and `pnpm run inspect:vsix`.
6. Install the exact VSIX into a clean profile and run `pnpm run test:vsix`.
7. Capture `media/preview.png` from that installed VSIX, rebuild once, and repeat package inspection without changing source afterward.
8. Review README, changelog, icon, preview, licensing notices, version, and package hash.
9. Obtain explicit human approval for the Marketplace upload.

## GitHub Actions

Publish to Marketplace only. A push to `main` runs CI. Start **Actions → Release** on `main` for an approved candidate.

| Input | What runs |
| --- | --- |
| `artifact-only` (default) | Build and test the VSIX. Download `code-annotations-candidate` and check its SHA-256 before approval. |
| `github-release` | After approval, use the candidate for this commit or build if none exists. Create the GitHub release once and sync the stores in the same job. |
| `sync-stores` | Download the existing GitHub release and publish only missing versions. |
| `verify-stores` | Compare each public VSIX with the GitHub download. No uploads. |
| `verify-access` | Verify the same downloads and exchange the GitHub identity with each store. No uploads. |

Publishing a stable GitHub release from a draft also triggers the sync. Attach the original VSIX, its `.sha256` file and `release-artifact.json` before publishing. The `vX.Y.Z` tag must point to the candidate commit on `main`. A draft or prerelease does not publish to stores.

A matching version is a successful no-op. A different checksum, an unknown listing or a registry error fails the job. Resolve the cause before running `sync-stores`. Never move a tag or replace published files.

### Trusted publishing

Register `gvastethecreator` as the GitHub owner, `vscode-code-annotations` as the repository, `release.yml` as the workflow and `github-release` as the environment in [Marketplace → Trusted Publishing](https://marketplace.visualstudio.com/manage/publishers/gvastethecreator). There is no Open VSX listing for this extension.

Limit the `github-release` environment to the `main` branch and `v*.*.*` release tags. Run `verify-access` after setup. The workflow uses short-lived OIDC credentials. It needs no personal tokens.

## Rollback

Prefer a forward patch. Do not rewrite a public tag or replace bytes under an existing version.
