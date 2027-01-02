"use client";

import { AnimatePresence } from "motion/react";
import { useWindowStore } from "@/store/window-store";
import Window from "./Window";

export default function WindowContainer() {
	const windows = useWindowStore((state) => state.windows);

	return (
		<AnimatePresence>
			{Object.values(windows).map((window) => {
				const AppComponent = window.appMeta.component;

				return (
					<Window key={window.id} {...window}>
						<AppComponent />
					</Window>
				);
			})}
		</AnimatePresence>
	);
}
