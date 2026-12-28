# Proposal

## Why

The site's framework, CSS and CMS packages are one to three major versions behind. Upgrading them first, with the site looking and behaving as it does today, gives the planned redesign a supported base and keeps upgrade breakage separate from design changes.

## What Changes

- Upgrade Astro 4 to 7, with the matching Netlify adapter and `@astrojs/check`.
- **BREAKING** Upgrade Tailwind 3 to 4, replacing the `@astrojs/tailwind` integration, which does not support Astro 7. Tailwind 4 needs Safari 16.4+, Chrome 111+ or Firefox 128+; styling may break for visitors on older browsers.
- Upgrade TinaCMS 2 to 3 and its CLI 1 to 4.
- Upgrade Prettier and its plugins, `@types/node`, and TypeScript. TypeScript goes to 6, not 7, because `@astrojs/check` does not support 7 yet.
- Remove `emailjs` and `emailjs-com`. Nothing imports them; the contact form loads EmailJS from a CDN.
- Pin the Node and pnpm versions so local and Netlify builds match. Astro 7 needs Node 22.23.4 or newer.
- Fix the mobile menu code, which Tailwind 4 would otherwise break (see design.md).

Out of scope: visual changes, content changes, the existing typos and accessibility issues in the contact form, and switching from server rendering to static pages. These belong to the redesign or later changes.

## Capabilities

### New Capabilities

None. This change is meant to preserve behavior, so it sets `skip_specs: true`.

### Modified Capabilities

None.

## Impact

- **Config:** `package.json`, `pnpm-lock.yaml`, `astro.config.mjs`, `tailwind.config.js` (replaced by a CSS file), `tsconfig.json`, new `.nvmrc`.
- **Code:** `Layout.astro`, `NavBar.astro`, `Testimonials.astro`, and any component using a renamed Tailwind class.
- **CMS:** `tina/tina-lock.json` is regenerated. Editors get a newer admin screen; content files should not change.
- **Hosting:** Netlify must build with the pinned Node version.
