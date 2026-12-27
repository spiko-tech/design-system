# Reviewing a pull request in `design-system`

## What this repo is

- Spiko's design system: React components, icons, logos and theme tokens, installed by Spiko's apps from a `release-<commit-sha>` branch.
- A bug here reaches every app that upgrades, so a stable public API and accessible components come first.
- This repository is public: anything merged here is visible to everyone.
- Claude Approvals (`.claude/approvals.yml`) lets Claude approve a PR when this review passes. An important finding makes it fail, and then a person other than the author must approve.
  - So report as important only what a person should look at before the PR ships.
  - A change to `.claude/` or `REVIEW.md` always needs a person other than the author.

## What to check

- Public API: everything exported from `src/index.ts`, plus `src/global.css`.
  - Flag a removed or renamed export, prop, variant or CSS token, and a changed default, unless the PR title or description announces it.
  - A new component lives in `src/shadcn/<name>/`, has a story and is exported from `src/index.ts`.
  - Popover and Dialog are internal: they have no story and are not exported.
- Dependencies: the library build leaves every package import external, and the release drops `devDependencies`.
  - A package imported by exported code must be in `dependencies` or `peerDependencies`, otherwise consumers fail to resolve it.
- Icons: apps animate icon sub-paths by `nth-child`, and `src/assets/icons/core/Icon.test.tsx` pins their order.
  - CI does not run this test, so check it by hand when a PR edits a pinned icon or bumps `lucide-react`.
- Accessibility: keyboard use, visible focus, labels and ARIA attributes keep working.
- Theming: colors come from the tokens in `src/global.css` and work in light and dark. Brand logos keep their own colors.
- Release: a change to `.github/workflows/release.yml`, `vite.lib.config.ts`, `tsconfig.lib.json` or the `exports` of `package.json` still ships `dist`, its `.d.ts` files and `src/global.css`.
- Confidentiality: no secret, customer data or internal URL.

## Severity

- Important:
  - A broken build, release or install for the apps.
  - An unannounced breaking change of the public API.
  - A component that crashes, behaves wrongly or cannot be used with a keyboard or a screen reader in a realistic case.
  - A wrong brand asset, such as a logo mapped to another bank.
  - A leaked secret or confidential data, or a workflow change that exposes secrets or merge approvals.
- Nit: everything else, including style, naming, refactoring ideas, a missing story, PR hygiene and small visual differences.
- Report a problem whose trigger is rare as a nit, and say why it is rare. A leak or an exposed secret stays important.

## How to report

- Report only issues introduced by this diff, each with its concrete trigger: which component, which props, which result.
- Post one finding per root cause, and list in it the other places where it shows up.
- Skip what CI already enforces: formatting (`oxfmt`) and type errors.
- Skip `pnpm-lock.yaml`, unless it disagrees with `package.json`.
