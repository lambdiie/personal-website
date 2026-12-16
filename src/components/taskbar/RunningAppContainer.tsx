"use client";

import RunningApp from "@/components/taskbar/RunningApp";
import { useWindowStore } from "@/store/window-store";

export default function RunningAppContainer() {
	const windows = useWindowStore((state) => state.windows);

	return (
		<div className="flex grow gap-2 min-w-0 overflow-hidden">
			{Object.values(windows).map((window) => (
				<RunningApp key={window.id} {...window} />
			))}
		</div>
	);
}
