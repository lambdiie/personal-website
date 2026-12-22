import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/projects";

export default function Projects() {
	return (
		<main className="font-fredoka bg-white p-8 min-h-dvh">
			<h1 className="mb-6 text-3xl font-bold">Projects</h1>
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{projects.map((project) => (
					<ProjectCard
						key={project.slug}
						title={project.title}
						description={project.description}
						tags={project.tags}
						github={project.github}
						link={`/projects/${project.slug}`}
					/>
				))}
			</div>
		</main>
	);
}
