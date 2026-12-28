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
		title: "Personal Website",
		description: "The thing you're on right now!",
		tags: ["Next.js", "React", "Typescript", "Tailwind", "Motion", "Zustand"],
		github: "https://github.com/lambdiie/personal-website",
		link: "https://lambdiie.com",
		image: "/projects/personal-website.webp",
	},
	{
		title: "Wynndle",
		description: "A Wordle-style game for Wynncraft.",
		tags: ["React", "Javascript", "Vite"],
		github: "https://github.com/lambdiie/wynndle",
		link: "https://wynndle.vercel.app/",
		image: "/projects/wynndle.webp",
	},
];
