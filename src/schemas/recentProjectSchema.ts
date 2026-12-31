export const recentProjectSchema: any = {
	name: "recentProject",
	label: "Recent Project",
	type: "object",
	fields: [
		{
			name: "heading",
			label: "Recent Project Heading",
			type: "string",
		},
		{
			name: "recentProjectDescription",
			label: "Recent Project Description",
			type: "string",
		},
		{
			name: "preImage",
			label: "First Before and After Image",
			type: "image",
			description:
				"One image with the before photo on the left and the after photo on the right.",
		},
		{
			name: "postImage",
			label: "Second Before and After Image",
			type: "image",
			description:
				"One image with the before photo on the left and the after photo on the right.",
		},
	],
}
