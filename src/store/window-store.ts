import { create } from "zustand";
import { APPS } from "@/lib/apps";

interface WindowStore {
	windows: Record<string, WindowProps>;
	order: string[];

	open(app: AppId): void;
	close(id: string): void;
	focus(id: string): void;
	// minimize(id: string): void;
	// toggleMaximize(id: string): void;
}

export const useWindowStore = create<WindowStore>((set, get) => {
	let topZ = 0;

	return {
		windows: {},
		order: [],

		open(app) {
			const id = crypto.randomUUID();
			const { windows, order } = get();
			const appMeta = APPS[app];

			set({
				windows: {
					...windows,
					[id]: {
						id,
						appMeta,
						zIndex: ++topZ,
					},
				},
				order: [...order, id],
			});
		},

		close(id) {
			const { windows, order } = get();
			const updatedWindows = { ...windows };
			delete updatedWindows[id];
			set({
				windows: updatedWindows,
				order: order.filter((winId) => winId !== id),
			});
		},

		focus(id) {
			const { windows, order } = get();
			if (!windows[id] || order[order.length - 1] === id) return;
			set({
				windows: {
					...windows,
					[id]: { ...windows[id], zIndex: ++topZ },
				},
				order: [...order.filter((w) => w !== id), id],
			});
		},
	};
});
