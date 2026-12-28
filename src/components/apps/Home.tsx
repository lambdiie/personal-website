import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";

const staggerVariants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.1 } },
};

const fadeInVariants = {
	hidden: { opacity: 0, y: 15 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function Home() {
	return (
		<div className="font-fredoka bg-white w-full h-full">
			<motion.section
				className="w-full h-full flex flex-col items-center justify-center"
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true }}
				variants={staggerVariants}
			>
				<motion.div variants={fadeInVariants}>
					<Image
						src="/lambwave.gif"
						alt=""
						width={256}
						height={256}
						unoptimized
					/>
				</motion.div>
				<motion.h1 variants={fadeInVariants} className="text-4xl font-bold">
					<span className="text-red-500">lamb</span>
					<span className="text-blue-600">diie</span>
				</motion.h1>
				<motion.p variants={fadeInVariants}>
					developer • artist • editor
				</motion.p>
				<motion.div
					className="flex gap-2 mt-4 *:hover:scale-110 *:transition-transform"
					variants={staggerVariants}
				>
					<motion.div variants={fadeInVariants}>
						<Link
							href="https://github.com/lambdiie"
							target="_blank"
							rel="noopener noreferrer"
						>
							<Image
								src="/icons/github.webp"
								alt="GitHub"
								width={32}
								height={32}
								draggable={false}
							/>
						</Link>
					</motion.div>
					<motion.div variants={fadeInVariants}>
						<Link
							href="https://www.youtube.com/@lambdiie"
							target="_blank"
							rel="noopener noreferrer"
						>
							<Image
								src="/icons/youtube.webp"
								alt="YouTube"
								width={32}
								height={32}
								draggable={false}
							/>
						</Link>
					</motion.div>
					<motion.div variants={fadeInVariants}>
						<Link
							href="https://x.com/lambdiie"
							target="_blank"
							rel="noopener noreferrer"
						>
							<Image
								src="/icons/x.webp"
								alt="X"
								width={32}
								height={32}
								draggable={false}
							/>
						</Link>
					</motion.div>
					<motion.div variants={fadeInVariants}>
						<Link
							href="https://instagram.com/lambdiie"
							target="_blank"
							rel="noopener noreferrer"
						>
							<Image
								src="/icons/instagram.webp"
								alt="Instagram"
								width={32}
								height={32}
								draggable={false}
							/>
						</Link>
					</motion.div>
				</motion.div>
			</motion.section>
		</div>
	);
}
