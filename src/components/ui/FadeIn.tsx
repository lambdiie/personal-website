import * as motion from "motion/react-client";
import { Children } from "react";

export default function FadeIn({ children }: { children: React.ReactNode }) {
	return (
		<motion.div
			className="flex flex-wrap gap-6 justify-center w-full"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true }}
			variants={{
				hidden: {},
				visible: { transition: { staggerChildren: 0.1 } },
			}}
		>
			{Children.map(children, (child) => (
				<motion.div
					variants={{
						hidden: { opacity: 0, y: 15 },
						visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
					}}
				>
					{child}
				</motion.div>
			))}
		</motion.div>
	);
}
