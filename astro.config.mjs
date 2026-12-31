import { defineConfig } from "astro/config"
import netlify from "@astrojs/netlify"
import tailwindcss from "@tailwindcss/vite"

// Locally, the Tina settings are in .env. On Netlify they are already set.
try {
	process.loadEnvFile()
} catch {}

// In dev, the Netlify adapter starts an edge functions emulator that this site
// doesn't use, and that fails with recent Deno versions. Only builds need it.
const isDev = process.argv.includes("dev")

// https://astro.build/config
export default defineConfig({
	output: "server",
	// Keep spaces between inline elements, as in earlier Astro versions.
	compressHTML: true,
	adapter: isDev ? undefined : netlify(),
	image: {
		// Lets Netlify resize the photos that Tina hosts for this site.
		remotePatterns: [
			{
				protocol: "https",
				hostname: "assets.tina.io",
				pathname: `/${process.env.PUBLIC_TINA_CLIENT_ID}/**`,
			},
		],
	},
	vite: {
		plugins: [tailwindcss()],
	},
})
