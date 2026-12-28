# Contributing

Thank you for your interest in **GlyphZ Examples**. This is a solo-maintained project, and it runs on a simple model:

- **Issues are welcome from everyone**: bug reports, suggestions and questions.
- **Pull requests are accepted from collaborators only.** That is a GitHub repository setting, so if you are not a
  collaborator the way in is an issue.
- **Every merge is my call.** I review each change personally, and nothing lands without that approval.

A problem in the engine itself belongs in [glyphz-engine](https://github.com/mlilli/glyphz-engine/issues).

This repository is licensed under [Apache 2.0](./LICENSE.md). Unless you state otherwise, anything you submit for
inclusion is offered under those same terms; see [`NOTICE.md`](./NOTICE.md).

## Pull requests (collaborators)

1. **Agree on the approach first.** For anything beyond a typo or a clear bug, start from an issue.
2. **Set up.** `corepack enable`, then `pnpm install`. Node comes from [`.nvmrc`](./.nvmrc) and pnpm from the
   `packageManager` field. The install also sets up the Git hooks.
3. **Run the gates CI runs** ([`.github/workflows/ci.yml`](./.github/workflows/ci.yml)):

   ```bash
   pnpm typecheck
   pnpm lint
   pnpm lint:markdown
   pnpm prettier:check
   pnpm cspell
   pnpm stills        # must leave the committed stills unchanged
   pnpm build
   pnpm test
   ```

4. **Open the PR against `main`** and fill in the template.

## Standards

- **One idea per example.** Each stays small enough to read in one sitting.
- **Public exports only.** Import the engine through its package exports, never from `dist/`.
- **Safe by default.** Every example runs under the strict Content Security Policy in
  [`tests/server.ts`](./tests/server.ts), with its worker as its own same-origin module and no inlined assets.
- **Lint clean, zero warnings.** Every `eslint-disable` needs a `-- reason`.
- **Spelling.** American English, checked by cspell.
- **Clean room.** Contribute only code and assets you have the right to license under Apache-2.0. Reference scenes are
  procedural and CC0.

## Code of conduct

Participation here is covered by [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md), the Contributor Covenant 2.1, adopted
unmodified.
