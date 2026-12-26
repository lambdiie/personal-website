"use client";

import Image from "next/image";
import { useWindowStore } from "@/store/window-store";

export default function AppIcon({
	id,
	img,
	name,
}: {
	id: AppId;
	img: string;
	name: string;
}) {
	const open = useWindowStore((state) => state.open);

	return (
		<button
			type="button"
			className="flex flex-col items-center gap-2 w-18 my-2 mx-4 text-lg text-outline cursor-pointer hover:scale-105 transition-transform"
			onClick={() => open(id)}
		>
			<Image
				src={img}
				alt={name}
				width={64}
				height={64}
				draggable={false}
				className="[image-rendering:pixelated]"
				preload
			/>
			<p className="font-pixel text-center">{name}</p>
		</button>
	);
}
