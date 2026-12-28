# Design

## Context

See proposal.md for motivation. What shapes the approach:

- Every page is rendered on the server (`output: "server"`) and fetches its content through the generated Tina client.
- There are no automated tests, so checking for regressions means comparing pages before and after.
- `pnpm build` runs `tinacms build`, which contacts Tina Cloud, then `astro check`, then `astro build`.
- `tsconfig.json` has a malformed `include` (two globs in one string), so type checking may currently miss files.

## Goals / Non-Goals

**Goals:**

- Same rendered pages, navigation, contact form and CMS editing as before.
- Each upgrade stage is its own commit, so a regression can be traced to one stage.

**Non-Goals:**

- Adopting new framework features.
- Adding a permanent test suite.

## Decisions

### Upgrade in stages

Order: tooling cleanup, TinaCMS, Astro 5, Tailwind 4, then Astro 7. Astro 5 is a stepping stone because `@astrojs/tailwind` 6 still supports it, which lets the Tailwind move happen separately from the final Astro jump. Upgrading everything at once would be quicker, but failures would be hard to attribute.

### Use Tailwind's Vite plugin and CSS config

Use `@tailwindcss/vite` with a global stylesheet imported by `Layout.astro`. The only customization in `tailwind.config.js`, the `hero-pattern` background, moves into an `@theme` block. Apply the class renames by hand: only `shadow-sm` and `outline-none` are affected, and the official upgrade tool installs packages in a way that bypasses the release-age rule below. Keeping the JavaScript config through `@config` would work, but isn't worth it for one value.

Add a base rule that restores `cursor: pointer` on buttons, since Tailwind 4 drops it.

### Fix the mobile menu

`NavBar.astro` hides the menu with the `translate-x-full` class and opens it by setting `style.transform`. In Tailwind 3 both use the CSS `transform` property, so the script overrides the class. Tailwind 4 uses the separate `translate` property, so the menu would stay off-screen. Change the script to set `style.translate`.

### Keep Astro 4's whitespace handling

Set `compressHTML: true`. Astro 7's new default can remove spaces between inline elements. The redesign can revisit this.

### Hold TypeScript at 6

`@astrojs/check` 0.9 accepts TypeScript 5 or 6 only.

### Pin the toolchain

Add `.nvmrc` with Node 24, which Astro 7 and the Tina CLI both support and which is already used locally. Set `packageManager` to the current pnpm 8.15.1, which leaves the lockfile format alone. Declare `react` and `react-dom` 18.3.1 explicitly, since TinaCMS requires them as peers.

### Only use package versions at least 7 days old

The owner's npm config sets `min-release-age=7`, which pnpm 8 ignores. Resolve the lockfile against registry data filtered to that age, and check every locked version's publish date before committing. Where the newest release is too recent, use the newest allowed one.

### Use the Netlify adapter for builds only

In dev, the adapter starts an edge functions emulator that this site does not use and that crashes with recent Deno versions. The adapter has no option to disable it, so `astro.config.mjs` leaves the adapter out for `astro dev`.

### Keep the dev server in the foreground

Astro 7 moves `astro dev` to the background when an AI agent runs it, which makes `tinacms dev` shut down its content server. The `dev` script passes `--ignore-lock` to prevent that.

### Correct the tsconfig

Use Astro's recommended `include` and `exclude`. Fix type errors this reveals without changing behavior.

## Risks / Trade-offs

- [Older browsers lose styling] → Accepted as part of Tailwind 4. Check the site's analytics before merging if any are available.
- [Astro 7's stricter compiler rejects unclosed tags and no longer corrects invalid HTML] → Fix build errors and compare every page.
- [Tina Cloud rejects the regenerated schema until it has indexed the branch] → Commit `tina-lock.json`, push the branch, and confirm Tina Cloud has indexed it before relying on a cloud build.
- [Corrected type checking reveals old errors, which fail the build] → Fix them in the Astro 5 stage.
- [Testing the contact form sends a real email] → Send one clearly labelled test, with the owner's agreement.

## Migration Plan

1. Do all work on `site-upgrade`, with one commit per stage.
2. Push and check a Netlify deploy preview, including `/admin`.
3. Merge to `master` once the preview matches the current site.

To roll back, republish the previous Netlify deploy, then revert the merge. No content is migrated.
