import { defineConfig } from "astro/config"
import tailwind from "@astrojs/tailwind"
import netlify from "@astrojs/netlify"

// In dev, the Netlify adapter starts an edge functions emulator that this site
// doesn't use, and that fails with recent Deno versions. Only builds need it.
const isDev = process.argv.includes("dev")

// https://astro.build/config
export default defineConfig({
	output: "server",
	adapter: isDev ? undefined : netlify(),
	integrations: [tailwind()],
})
