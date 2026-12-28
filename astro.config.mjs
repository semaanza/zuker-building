import { defineConfig } from "astro/config"
import netlify from "@astrojs/netlify"
import tailwindcss from "@tailwindcss/vite"

// In dev, the Netlify adapter starts an edge functions emulator that this site
// doesn't use, and that fails with recent Deno versions. Only builds need it.
const isDev = process.argv.includes("dev")

// https://astro.build/config
export default defineConfig({
	output: "server",
	// Keep spaces between inline elements, as in earlier Astro versions.
	compressHTML: true,
	adapter: isDev ? undefined : netlify(),
	vite: {
		plugins: [tailwindcss()],
	},
})
