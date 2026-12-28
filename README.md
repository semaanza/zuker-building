# Zuker Building

Website for Zuker Building, built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com) and [TinaCMS](https://tina.io), and hosted on Netlify.

## Requirements

- Node 24 (see `.nvmrc`)
- pnpm 8.15.1 (set in `package.json`)

## Setup

1. Run `pnpm install`.
2. Create a `.env` file with the project's Tina Cloud credentials. Builds need these:

   ```text
   PUBLIC_TINA_CLIENT_ID=
   TINA_TOKEN=
   ```

## Commands

| Command            | What it does                                                               |
| :----------------- | :------------------------------------------------------------------------- |
| `pnpm dev`         | Runs the site at `localhost:4321` using the local files in `content/`      |
| `pnpm build`       | Builds the CMS admin (contacts Tina Cloud), checks types, builds the site  |
| `pnpm astro check` | Checks types only                                                          |

While `pnpm dev` is running, the content editor is at `localhost:4321/admin/index.html`.

## Where things are

- `content/`: page text, navigation and footer, edited through TinaCMS
- `public/`: images and the contact form script
- `src/`: pages, layouts and components
- `tina/config.ts`: which content can be edited, using the schemas in `src/`
- `openspec/`: plans for changes to the site

The contact form sends email through [EmailJS](https://www.emailjs.com), loaded from a CDN in `src/layouts/Layout.astro`.
