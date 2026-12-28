import Image from "next/image";
import Link from "next/link";

export default function Home() {
	return (
		<div className="font-fredoka bg-white w-full h-full">
			<section className="w-full h-full flex flex-col items-center justify-center">
				<Image
					src="/lambwave.gif"
					alt=""
					width={256}
					height={256}
					unoptimized
				/>
				<h1 className="text-4xl font-bold">
					<span className="text-red-500">lamb</span>
					<span className="text-blue-600">diie</span>
				</h1>
				<p>developer • artist • editor</p>
				<div className="flex gap-2 mt-4 *:hover:scale-110 *:transition-transform">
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
				</div>
			</section>
		</div>
	);
}
