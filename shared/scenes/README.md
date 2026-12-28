# Reference scenes

Three scene manifests that use only GlyphZ's built-in behaviors and no artwork, so every example runs without external
assets. They are original test data, released under CC0-1.0: copy them freely.

| Scene               | What it shows                                                  |
| ------------------- | -------------------------------------------------------------- |
| `night-ridge.json`  | A starfield over a mountain ridge, with drifting code bits     |
| `storm-signal.json` | A stormy ridge with a beacon, signal rings, snow and code bits |
| `test-card.json`    | A bright test card that shows every presentation clearly       |

`stills/` holds a pre-rendered frame of each scene, made by `pnpm stills` from the engine itself. Pages use them as the
picture that shows before a scene starts, and that stays if it cannot.
