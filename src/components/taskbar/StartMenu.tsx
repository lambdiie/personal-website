"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import { APP_LIST } from "@/lib/apps";
import { useWindowStore } from "@/store/window-store";

export default function StartMenu() {
	const isStartOpen = useWindowStore((state) => state.isStartOpen);
	const setStartOpen = useWindowStore((state) => state.setStartOpen);
	const open = useWindowStore((state) => state.open);
	const containerRef = useRef<HTMLDivElement>(null);

	// Close the start menu when clicking outside of it
	useEffect(() => {
		if (!isStartOpen) return;

		const handlePointerDown = (event: PointerEvent) => {
			if (
				event.target instanceof Node &&
				!containerRef.current?.contains(event.target)
			) {
				setStartOpen(false);
			}
		};

		document.addEventListener("pointerdown", handlePointerDown);
		return () => document.removeEventListener("pointerdown", handlePointerDown);
	}, [isStartOpen, setStartOpen]);

	return (
		<div ref={containerRef} className="relative shrink-0">
			<Button
				selected={isStartOpen}
				onClick={() => setStartOpen(!isStartOpen)}
				aria-expanded={isStartOpen}
				aria-controls="start-menu"
			>
				<Image
					src="/icons/racket-chan.webp"
					alt=""
					width={20}
					height={20}
					draggable={false}
					className="[image-rendering:pixelated] shrink-0"
				/>
				<p>Start</p>
			</Button>
			<AnimatePresence>
				{isStartOpen && (
					<motion.div
						id="start-menu"
						role="menu"
						aria-label="Start Menu"
						className="absolute bottom-full left-0 mb-2 w-48 overflow-auto rounded-md border-2 border-outline bg-blue scrollbar-track-blue scrollbar-thumb-outline"
						initial={{ height: 0 }}
						animate={{ height: "12rem" }}
						exit={{ height: 0 }}
						transition={{ duration: 0.2 }}
					>
						<div className="h-full p-1">
							{APP_LIST.map(([id, appMeta]) => (
								<button
									key={id}
									type="button"
									role="menuitem"
									className="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-outline hover:bg-dark-blue hover:text-white"
									onClick={() => {
										open(id);
										setStartOpen(false);
									}}
								>
									<Image
										className="[image-rendering:pixelated] shrink-0"
										src={appMeta.icon}
										alt=""
										width={20}
										height={20}
										draggable={false}
									/>
									<span>{appMeta.name}</span>
								</button>
							))}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
