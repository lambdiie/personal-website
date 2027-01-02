import * as motion from "motion/react-client";

export default function FadeIn({ children }: { children: React.ReactNode }) {
	return (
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
			{children}
		</motion.div>
	);
}
