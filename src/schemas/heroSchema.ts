export const heroSchema: any = {
	name: "hero",
	label: "Opening Section",
	type: "object",
	fields: [
		{ name: "heading", label: "Headline", type: "string" },
		{ name: "text", label: "Text", type: "string" },
		{
			name: "image",
			label: "Photo",
			type: "image",
			description: "An upright photo works best.",
		},
		{
			name: "imageDescription",
			label: "Photo Description",
			type: "string",
			description: "What the photo shows, for people who can't see it.",
		},
	],
}
