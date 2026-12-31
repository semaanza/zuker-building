/**
 * Address of a photo resized to `width` pixels.
 *
 * Published pages use Netlify's image service. It isn't available in dev, so
 * dev uses the original file.
 */
export function photoUrl(src: string, width: number) {
	if (import.meta.env.DEV || /\.svg$/i.test(src)) return src
	// File names can contain spaces, so encode the address before nesting it.
	const url = encodeURI(decodeURI(src))
	return `/.netlify/images?url=${encodeURIComponent(url)}&w=${width}&q=75`
}

export function photoSrcset(src: string, widths: number[]) {
	if (import.meta.env.DEV) return undefined
	return widths.map((w) => `${photoUrl(src, w)} ${w}w`).join(", ")
}
