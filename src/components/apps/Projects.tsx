import * as motion from "motion/react-client";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/projects";

export default function Projects() {
	return (
		<div className="font-pixel bg-white w-full p-8 min-h-full">
			<motion.div
				className="flex flex-wrap gap-6 justify-center"
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true }}
				variants={{
					hidden: {},
					visible: { transition: { staggerChildren: 0.1 } },
				}}
			>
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
			</motion.div>
		</div>
	);
}
