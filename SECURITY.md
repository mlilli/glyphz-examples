# Security Policy

## Supported versions

Fixes land on `main`. The examples are not released or versioned: copy from the latest commit.

The engine itself has its own policy: report a problem in an `@glyphz/*` package at
<https://github.com/mlilli/glyphz-engine/security/advisories/new>.

## Reporting a vulnerability

**Please do not open a public GitHub issue for security problems.** Public disclosure before a fix is available puts
people at risk.

Report privately through **GitHub Security Advisories**: the "Report a vulnerability" button under this repository's
**Security** tab, or directly at <https://github.com/mlilli/glyphz-examples/security/advisories/new>.

Please include the example, the browser or Node version, and the steps that show the problem.

## What to expect

This is a solo-maintained project, so there is no guaranteed response time, but security reports come first. You can
expect an acknowledgment, a good-faith assessment of severity, a fix once the problem is confirmed, and credit in the
advisory if you would like it (or anonymity if you prefer).

## Scope

In scope: the example apps in this repository, which people copy into their own projects. An example that shows an
unsafe way to load a scene, or that needs a weaker Content Security Policy than it claims, is in scope.

## Dependency policy

- **Release-age quarantine.** pnpm installs no version younger than 7 days (`minimumReleaseAge` in
  [`pnpm-workspace.yaml`](./pnpm-workspace.yaml)), and Dependabot waits the same 7 days before proposing one. The
  project's own `@glyphz/*` packages are exempt.
- **Weekly audit.** [`.github/workflows/audit.yml`](./.github/workflows/audit.yml) runs `pnpm audit` every week.

### Accepted advisories

`pnpm audit` passes only when every advisory against a resolved version is fixed or listed under `audit.ignore` in
[`pnpm-workspace.yaml`](./pnpm-workspace.yaml), next to the reason it is accepted. Every accepted advisory is in
development tooling:

- **GHSA-238p-pmpm-9mq7** (katex, low): reached through the Markdown linter, which never renders math.
