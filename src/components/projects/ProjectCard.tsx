import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
	title: string;
	description: string;
	tags: string[];
	github?: string;
	link?: string;
	image?: string;
};

export default function ProjectCard({
	title,
	description,
	tags,
	github,
	link,
	image,
}: ProjectCardProps) {
	return (
		<motion.div
			className="rounded-lg p-4 w-64 flex flex-col gap-2"
			initial={{ opacity: 0, y: 15 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.3 }}
		>
			{/* Image */}
			<Link
				href={link || github || "#"}
				target="_blank"
				rel="noopener noreferrer"
				className="w-full flex items-center justify-center aspect-video relative rounded-lg border-2 border-outline hover:scale-103 transition-transform duration-300"
			>
				<Image
					src={image ?? "/projects/default.webp"}
					alt={title}
					draggable={false}
					className="object-cover"
					fill
				/>
			</Link>

			{/* Header */}
			<div className="flex justify-between items-center gap-2">
				<h2 className="text-xl font-bold">{title}</h2>
				<div className="flex gap-2">
					{github ? (
						<Link
							href={github}
							target="_blank"
							rel="noopener noreferrer"
							className="cursor-pointer hover:scale-110 transition-transform"
						>
							<Image
								src={"/icons/github.webp"}
								alt="github"
								width={24}
								height={24}
								draggable={false}
								className="[image-rendering:pixelated]"
							/>
						</Link>
					) : null}
					{link ? (
						<Link
							href={link}
							target="_blank"
							rel="noopener noreferrer"
							className="cursor-pointer hover:scale-110 transition-transform"
						>
							<Image
								src={"/icons/links.webp"}
								alt="link"
								width={24}
								height={24}
								draggable={false}
								className="[image-rendering:pixelated]"
							/>
						</Link>
					) : null}
				</div>
			</div>

			{/* Description */}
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
		</motion.div>
	);
}
