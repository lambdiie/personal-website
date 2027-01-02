import ProjectCard from "@/components/projects/ProjectCard";
import FadeIn from "@/components/ui/FadeIn";
import { projects } from "@/lib/projects";

export default function Projects() {
	return (
		<div className="font-pixel bg-white w-full p-8 min-h-full">
			<FadeIn>
				{projects.map((project) => (
					<ProjectCard
						key={project.title}
						title={project.title}
						description={project.description}
						tags={project.tags}
						github={project.github}
						link={project.link}
						image={project.image}
					/>
				))}
			</FadeIn>
		</div>
	);
}
