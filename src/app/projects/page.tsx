import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/projects";

export default function Projects() {
	return (
		<main className="font-fredoka bg-white p-8 min-h-dvh">
			<h1 className="mb-6 text-3xl font-bold">Projects</h1>
			<div className="flex flex-wrap gap-6">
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
			</div>
		</main>
	);
}
