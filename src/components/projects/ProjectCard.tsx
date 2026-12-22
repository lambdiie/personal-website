import Link from "next/link";

type ProjectCardProps = {
	title: string;
	description: string;
	tags: string[];
	github?: string;
	link: string;
};

export default function ProjectCard({
	title,
	description,
	tags,
	github,
	link,
}: ProjectCardProps) {
	return (
		<Link
			href={github ?? ""}
			target="_blank"
			rel="noopener noreferrer"
			className="rounded-lg p-4 border border-outline w-64 flex flex-col gap-2 hover:bg-light-blue hover:border-dark-blue transition-colors"
		>
			<h2 className="text-xl font-bold">{title}</h2>
			<p className="text-sm">{description}</p>
			<ul className="flex gap-2 flex-wrap">
				{tags.map((tag) => (
					<li
						key={tag}
						className="text-xs text-outline border-outline border rounded-full px-1 w-fit"
					>
						{tag}
					</li>
				))}
			</ul>
		</Link>
	);
}
