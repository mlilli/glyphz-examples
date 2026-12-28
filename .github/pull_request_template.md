<!--
Pull requests are accepted from collaborators only (a GitHub repository setting). See CONTRIBUTING.md; if you are
not a collaborator, open an issue first.

CI already enforces typecheck, lint, Markdown lint, Prettier, cspell, current stills, the builds and the end-to-end checks. The checklist below covers only what CI cannot see.
-->

# What changed, and why

## How it was verified

<!-- Name the commands you ran and what they said. -->

---

## Things CI cannot check

- [ ] **If this changed the engine version**, every `@glyphz/*` version moved together and the README names the new
      ones.
- [ ] **If this changed a scene**, its still was re-rendered with `pnpm stills`.
- [ ] **If this added an example**, it is in the README's table and has an end-to-end check.
