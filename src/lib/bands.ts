export type Tile<T> = { item: T; index: number; shape: string }

const SMALL = "aspect-4/5"
// Large tiles set the row height on phones and fill it on wider screens.
const LARGE_LEFT =
	"col-span-2 aspect-4/5 md:row-span-2 md:aspect-auto md:h-full"
const LARGE_RIGHT = `${LARGE_LEFT} md:col-start-3 md:row-start-1`
const WIDE = "col-span-2 aspect-8/5 md:aspect-auto md:h-full"
const WIDE_PAIR = "col-span-2 aspect-8/5"
const FULL = "col-span-2 aspect-8/5 md:col-span-4 md:aspect-21/9"

const PATTERN = [
	[LARGE_LEFT, SMALL, SMALL, SMALL, SMALL],
	[WIDE, SMALL, SMALL],
	[LARGE_RIGHT, SMALL, SMALL, SMALL, SMALL],
	[SMALL, SMALL, WIDE],
]

/** Templates for the photos left over after the last full band. */
const LEFTOVER: Record<number, string[]> = {
	1: [FULL],
	2: [WIDE_PAIR, WIDE_PAIR],
	3: [WIDE, SMALL, SMALL],
	4: [SMALL, SMALL, SMALL, SMALL],
}

/**
 * Splits photos into bands of mixed tile sizes. Each band fills a grid of two
 * columns on phones and four on wider screens, so there are never gaps.
 */
export function toBands<T>(items: T[]): Tile<T>[][] {
	const bands: Tile<T>[][] = []
	let start = 0
	for (let i = 0; start < items.length; i++) {
		const left = items.length - start
		const full = PATTERN[i % PATTERN.length]
		const shapes = left >= full.length ? full : LEFTOVER[left]
		bands.push(
			shapes.map((shape, n) => ({
				item: items[start + n],
				index: start + n,
				shape,
			})),
		)
		start += shapes.length
	}
	return bands
}
