# GlyphZ examples

Small, complete apps that show how to put a [GlyphZ](https://github.com/mlilli/glyphz-engine) scene on a page. Each one
is a few dozen lines on top of the engine, and each is checked the way a visitor meets it: built, served under a strict
Content Security Policy and opened in a real browser.

New to GlyphZ? Start with the [guides](https://glyphz.mikelilli.com/getting-started/), or try a scene in the
[playground](https://glyphz.mikelilli.com/playground/).

| Example                                                              | What it shows                                                                                       |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [`examples/vite-basic`](./examples/vite-basic)                       | The smallest complete page: Vite and TypeScript, one scene in a module worker, a pause button       |
| [`examples/astro-fallback`](./examples/astro-fallback)               | A scene behind an Astro hero, over a still image that shows first and stays if the scene cannot run |
| [`examples/presentation-switcher`](./examples/presentation-switcher) | One scene in all seven presentations, switched live with `setRendering`                             |

The scenes they run live in [`shared/scenes`](./shared/scenes): original CC0-1.0 test data that needs no artwork.

## Run one

Node comes from [`.nvmrc`](./.nvmrc) and pnpm from the `packageManager` field.

```sh
pnpm install
pnpm --filter @glyphz-examples/vite-basic dev
```

## What every example does

- **Registers what the scene needs once** in `definitions.ts`, imported by both the page and the worker.
- **Runs the scene in its own same-origin module worker**, so no `blob:` workers, inline scripts or `eval` are needed.
- **Passes a fixed seed**, so the scene is the same on every visit.
- **Never inlines assets** as `data:` URLs: GlyphZ loads manifests and images only from the page's own origin.
- **Disposes the handle** when the page goes away.

## Checks

```sh
pnpm typecheck && pnpm lint && pnpm build && pnpm test
```

`pnpm test` serves each built example with the policy in [`tests/server.ts`](./tests/server.ts) and opens it in headless
Chromium: the scene starts in its worker with no errors, the pause button and presentation switcher work, reduced motion
gives a still frame, and the Astro page keeps its still image without JavaScript or when the scene cannot start.
`pnpm stills` re-renders the still images from the engine; CI fails if a committed still is out of date.

## Engine version

Every example installs the engine from npm at exact versions: `@glyphz/schema` 0.2.0, `@glyphz/core` 0.3.0,
`@glyphz/worker` 0.1.2 and `@glyphz/browser` 0.1.3.

## License

Apache-2.0. See [`LICENSE.md`](./LICENSE.md) and [`NOTICE.md`](./NOTICE.md). The reference scenes are CC0-1.0.
