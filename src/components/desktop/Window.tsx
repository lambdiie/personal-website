"use client";

import { X } from "lucide-react";
import { motion, useIsPresent } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { Rnd } from "react-rnd";
import { useWindowStore } from "@/store/window-store";

export default function Window({ id, appMeta, zIndex }: WindowProps) {
	const windowRef = useRef<Rnd>(null);
	const isPresent = useIsPresent();
	const close = useWindowStore((state) => state.close);
	const focus = useWindowStore((state) => state.focus);
	const selected = useWindowStore((state) => state.selected);
	const isSelected = selected === id;

	// Fit the window to the parent container on mount and when the parent resizes
	useEffect(() => {
    const rnd = windowRef.current;
    const element = rnd?.getSelfElement();
    const parent = element?.parentElement;

    if (!rnd || !element || !parent) return;

    const fitToParent = () => {
        const maxWidth = parent.clientWidth;
        const maxHeight = parent.clientHeight;
        const width = Math.min(element.offsetWidth, maxWidth);
        const height = Math.min(element.offsetHeight, maxHeight);
        const { x, y } = rnd.getDraggablePosition();

        rnd.updateSize({ width, height });
        rnd.updatePosition({
            x: Math.max(0, Math.min(x, maxWidth - width)),
            y: Math.max(0, Math.min(y, maxHeight - height)),
        });
    };

    const observer = new ResizeObserver(fitToParent);
    observer.observe(parent);
    fitToParent();

    return () => observer.disconnect();
}, []);

	// Toggle pointer events on elements that may interfere with dragging
	const togglePointerEvents = useCallback((disable: boolean) => {
		const elements = document.querySelectorAll<HTMLElement>(
			"iframe, object, embed",
		);
		elements.forEach((el) => {
			el.style.pointerEvents = disable ? "none" : "auto";
		});
	}, []);

	return (
		<Rnd
			ref={windowRef}
			style={{ zIndex, pointerEvents: isPresent ? "auto" : "none" }}
			default={{
				x: appMeta.initialPosition.x,
				y: appMeta.initialPosition.y,
				width: appMeta.initialSize.w,
				height: appMeta.initialSize.h,
			}}
			resizeHandleStyles={{
				top: { cursor: "ns-resize" },
				bottom: { cursor: "ns-resize" },
				left: { cursor: "ew-resize" },
				right: { cursor: "ew-resize" },
				topLeft: { cursor: "nwse-resize" },
				bottomRight: { cursor: "nwse-resize" },
				topRight: { cursor: "nesw-resize" },
				bottomLeft: { cursor: "nesw-resize" },
			}}
			bounds="parent"
			minWidth={300}
			minHeight={100}
			cancel=".window-close-button"
			onDragStart={() => togglePointerEvents(true)}
			onDragStop={() => togglePointerEvents(false)}
			onResizeStart={() => togglePointerEvents(true)}
			onResizeStop={() => togglePointerEvents(false)}
			onPointerDown={() => focus(id)}
		>
			<motion.div
				className="border-2 border-outline bg-blue flex flex-col w-full h-full"
				role="dialog"
				aria-labelledby={`titlebar-${id}`}
				aria-modal={false}
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				exit={{ opacity: 0, scale: 0.9 }}
				transition={{ type: "spring", duration: 0.4 }}
			>
				<div className="flex items-center justify-between border-b-2 border-outline bg-dark-blue text-white pl-2">
					<div className="flex items-center gap-2">
						<Image
							className="[image-rendering:pixelated] shrink-0"
							src={appMeta.icon}
							alt=""
							width={24}
							height={24}
							draggable={false}
						/>
						<h1 id={`titlebar-${id}`} className="text-xl">
							{appMeta.name}
						</h1>
					</div>
					<div className="flex items-center gap-2">
						<button
							type="button"
							className="cursor-pointer p-2 window-close-button"
							onClick={() => close(id)}
						>
							<X size={24} color="white" />
						</button>
					</div>
				</div>
				<div className="relative flex min-h-0 grow">
					<iframe
						src={appMeta.route}
						title={appMeta.name}
						className="w-full min-h-0 grow"
						onFocus={() => focus(id)}
					/>
					{!isSelected && (
						<div
							className="absolute inset-0"
							onPointerDown={() => focus(id)}
							aria-hidden="true"
						/>
					)}
				</div>
			</motion.div>
		</Rnd>
	);
}
