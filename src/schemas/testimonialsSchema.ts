export const testimonialsSchema = {
	name: "testimonials",
	label: "Testimonials",
	type: "object",
	fields: [
		{
			name: "heading",
			label: "Heading",
			type: "string",
		},
		{
			name: "testimonials",
			label: "Testimonials",
			type: "object",
			list: true,
			ui: {
				itemProps: ({ name: label }: { name: string }) => ({
					label,
				}),
			},
			fields: [
				{
					name: "name",
					label: "Name",
					type: "string",
				},
				{
					name: "quote",
					label: "Quote",
					type: "string",
				},
				{
					name: "rating",
					label: "Star Rating",
					type: "number",
					description:
						"The rating this customer gave, from 1 to 5. Leave empty if you don't know it, and no stars will show.",
					ui: {
						validate: (value?: number | string) => {
							if (value === undefined || value === null || value === "") return
							if (![1, 2, 3, 4, 5].includes(Number(value)))
								return "Enter a whole number from 1 to 5."
						},
					},
				},
			],
		},
	],
}
