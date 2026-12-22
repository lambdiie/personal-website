import Image from "next/image";

export default function Home() {
	return (
		<main className="font-fredoka bg-white">
			<section className="w-dvw h-dvh flex flex-col items-center justify-center">
				<Image
					src="/lambwave.gif"
					alt=""
					width={256}
					height={256}
				/>
				<h1 className="text-4xl font-bold">
					<span className="text-red-500">lamb</span>
					<span className="text-blue-600">diie</span>
				</h1>
				<p>developer • artist • editor</p>
			</section>
		</main>
	);
}
