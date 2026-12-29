export const gallerySchema: object = {
	name: "gallery",
	label: "Gallery",
	type: "object",
	list: true,
	fields: [
		{
			name: "images",
			label: "Images",
			type: "object",
			list: true,
			ui: {
				itemProps: ({ imageTitle: label }: { imageTitle: string }) => ({
					label,
				}),
			},
			fields: [
				{
					name: "imageTitle",
					label: "Image Title",
					type: "string",
					description: "Describe the work. Don't use clients' names.",
				},
				{
					name: "image",
					label: "Image",
					type: "image",
				},
				{
					name: "imageDescription",
					label: "Image Description",
					type: "string",
				},
				{
					name: "beforeAfter",
					label: "Before and After",
					type: "boolean",
					description:
						"Turn on if this one image has the before photo on the left and the after photo on the right.",
				},
			],
		},
	],
}
