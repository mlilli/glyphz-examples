# AGENTS.md — glyphz-examples

Guidance for coding agents working in this repository. Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) first. `CLAUDE.md`
points here; keep guidance in this file only.

## What it is

A pnpm workspace of small example apps, each showing one way to put a GlyphZ scene on a page. They use only the engine's
public package exports, so they double as a check that a real host can be built from them.

## Layout

| Path                              | Contents                                                                         |
| --------------------------------- | -------------------------------------------------------------------------------- |
| `examples/vite-basic/`            | Vite and TypeScript: one scene in a worker, a pause button                       |
| `examples/astro-fallback/`        | Astro: a scene behind a hero, over a still that shows first and stays on failure |
| `examples/presentation-switcher/` | Vite: one scene, all seven presentations, switched with `setRendering`           |
| `shared/scenes/`                  | The reference scenes (CC0) and their pre-rendered stills                         |
| `tests/`                          | End-to-end checks: each built example served under a strict policy, in Chromium  |
| `scripts/render-stills.ts`        | Renders `shared/scenes/stills/` from the engine                                  |
| `scripts/vendor-eslint.sh`        | Repacks the engine's lint configuration into `vendor/glyphz/`                    |
| `vendor/glyphz/`                  | The packed lint configuration and the engine commit it came from                 |

## The engine dependency

The engine comes from npm at exact versions, the same in every example and the root. Only its lint configuration,
`@glyphz/eslint`, is not published, so `vendor/glyphz/` carries a packed copy; `pnpm vendor:engine` repacks it from
`../glyphz-engine`. To move to a newer engine, change every `@glyphz/*` version together, then:

```bash
pnpm install
pnpm stills               # re-renders the stills, in case rendering changed
```

Commit the `package.json` files, `pnpm-lock.yaml`, the stills and any example changes together.

## Commands

```bash
pnpm install              # also installs the Git hooks
pnpm --filter @glyphz-examples/vite-basic dev
pnpm typecheck
pnpm lint                 # zero warnings
pnpm build                # every example
pnpm test                 # end-to-end, against the builds
pnpm cspell && pnpm lint:markdown && pnpm prettier:check
```

## Rules that are easy to break

- Work on a branch and open a pull request against `main`. Merging needs the maintainer's go-ahead.
- Keep each example small enough to read in one sitting. An example teaches one thing.
- Import the engine only through its package exports. Never reach into `dist/` or another file path.
- Every example passes a fixed `seed`, turns off asset inlining, runs its worker as its own same-origin module, and
  disposes its handle when the page goes away. The end-to-end tests serve them under a policy that fails otherwise.
- Reference scenes are procedural and CC0. Never copy artwork from another repository or project.
- Public voice: American spelling; no mention of AI tools or assistants in code, docs or commit messages; "Mike Lilli"
  or "Michael Lilli", never a first name alone.
