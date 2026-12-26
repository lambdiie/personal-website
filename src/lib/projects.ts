type ProjectMeta = {
	title: string;
	description: string;
	tags: string[];
	github?: string;
	link?: string;
	image?: string;
	featured?: boolean;
};

export const projects: ProjectMeta[] = [
	{
		title: "Wynndle",
		description: "A Wordle-style game for Wynncraft.",
		tags: ["React", "Javascript", "Vite"],
		github: "https://github.com/lambdiie/wynndle",
		link: "https://wynndle.vercel.app/",
		image: "/projects/wynndle.webp",
		featured: true,
	},
];
