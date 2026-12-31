# Tasks

## 1. Baseline

- [x] 1.1 Run the current site locally and save screenshots of `/`, `/gallery` and the 404 page at phone, tablet and desktop widths, plus the open mobile menu; verify all images exist outside the repo
- [x] 1.2 Run `astro check` and `pnpm build` on the current versions and record the results, so existing failures are not blamed on the upgrade

## 2. Tooling cleanup

- [x] 2.1 Remove `emailjs` and `emailjs-com`; verify no source file imports them and the site still starts
- [x] 2.2 Add `.nvmrc` (Node 24) and `packageManager` (pnpm 8.15.1); verify a clean `pnpm install --frozen-lockfile` succeeds
- [x] 2.3 Upgrade Prettier, its Astro and Tailwind plugins, and `@types/node` (24.x); verify `prettier --check src` parses every file, without reformatting the codebase
- [x] 2.4 Replace the starter text in `README.md` with this project's setup, commands and required Node version; verify each documented command runs

## 3. TinaCMS

- [x] 3.1 Upgrade `tinacms` to 3.x and `@tinacms/cli` to 4.x, and declare `react` and `react-dom` 18.3.1; verify there are no peer dependency errors
- [x] 3.2 Remove the unused `HeadingIcon` import from `Testimonials.astro`; verify the testimonials still render
- [x] 3.3 Regenerate the Tina client and `tina-lock.json`; verify `pnpm dev` serves all pages with their content
- [x] 3.4 Open `/admin` locally, edit and save one home page field, then revert it; verify the only content diff was that field (result: Tina also drops empty `image` values from the services list on save; the rendered pages are unchanged)

## 4. Astro 5

- [x] 4.1 Upgrade to Astro 5 with the matching Netlify adapter, `@astrojs/tailwind` 6, `@astrojs/check` 0.9 and TypeScript 5.x; verify the dev server starts
- [x] 4.2 Remove the invalid `adapters` key from `astro.config.mjs`; verify the build still uses the Netlify adapter
- [x] 4.3 Correct `include` and `exclude` in `tsconfig.json` and fix the type errors this reveals; verify `astro check` reports no errors
- [x] 4.4 Compare all pages with the baseline; verify there are no unexplained differences

## 5. Tailwind 4

- [x] 5.1 Apply the Tailwind 4 class renames, replace `@astrojs/tailwind` with `@tailwindcss/vite`, and import a global stylesheet in `Layout.astro`; verify styles load and no `tailwind.config.js` remains
- [x] 5.2 Move `hero-pattern` into `@theme` and restore the pointer cursor on buttons; verify the hero image shows in both dev and the production build
- [x] 5.3 Change the mobile menu script in `NavBar.astro` to use `style.translate`; verify the menu opens, closes with its button, and closes after choosing Contact or Services
- [x] 5.4 Compare all pages with the baseline, checking shadows, borders, spacing and focus outlines; verify there are no unexplained differences

## 6. Astro 7

- [x] 6.1 Upgrade to Astro 7, `@astrojs/netlify` 8 and TypeScript 6, and set `compressHTML: true`; verify `astro check` and `astro build` succeed
- [x] 6.2 Fix any markup the new compiler rejects or renders differently; verify all pages match the baseline

## 7. Integration checks

- [x] 7.1 From a clean install, run the full `pnpm build`; verify it succeeds, or that any failure is only Tina Cloud waiting to index the branch (result: fails only on the Tina Cloud schema check; passes with that check skipped, and the packaged function serves all pages)
- [ ] 7.2 With the owner's approval, push `site-upgrade` and open the Netlify deploy preview; verify the build uses Node 24 and all pages match the baseline (preview built and the owner confirmed it loads with content; Node version not confirmed)
- [ ] 7.3 On the preview, sign in to `/admin`; verify content loads (deferred by the owner: no Tina login available yet)
- [ ] 7.4 With the owner's approval, submit one labelled test through the contact form; verify the success message appears and the email arrives (deferred by the owner)

## Workflow follow-up

- Merge to `master` after the owner approves the preview.
- Archive this change, then propose the redesign as a separate change.
