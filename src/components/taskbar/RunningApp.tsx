import * as motion from "motion/react-client";
import Image from "next/image";
import { useWindowStore } from "@/store/window-store";

export default function RunningApp({
	id,
	appMeta,
}: {
	id: string;
	appMeta: AppMeta;
}) {
	const focus = useWindowStore((state) => state.focus);
	const selected = useWindowStore((state) => state.selected);
	const isSelected = selected === id;

	return (
		<motion.div
			id={id}
			role="button"
			className={`flex shrink-0 items-center gap-2 px-2 py-1 border-2 overflow-hidden border-outline rounded-md ${isSelected ? "bg-dark-blue text-white" : "bg-light-blue text-outline"}`}
			onPointerDown={() => focus(id)}
			initial={{ width: 0 }}
			animate={{ width: "12rem" }}
			exit={{ width: 0 }}
			transition={{ duration: 0.2 }}
		>
			<Image
				className="[image-rendering:pixelated] shrink-0"
				src={appMeta.icon}
				alt=""
				width={20}
				height={20}
				draggable={false}
			/>
			<h2>{appMeta.name}</h2>
		</motion.div>
	);
}
