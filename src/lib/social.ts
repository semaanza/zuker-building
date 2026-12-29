/**
 * Full address of a social profile, or undefined when the saved address is
 * empty or only a network's home page (such as "instagram.com").
 */
export function profileUrl(href?: string | null) {
	if (!href?.trim()) return undefined
	try {
		const url = new URL(/^https?:\/\//i.test(href) ? href : `https://${href}`)
		return url.pathname === "/" && !url.search ? undefined : url.href
	} catch {
		return undefined
	}
}
