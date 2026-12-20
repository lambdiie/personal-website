import { create } from "zustand";
import { APPS } from "@/lib/apps";

interface WindowStore {
	windows: Record<string, WindowProps>;
	order: string[];
	selected: string | null;
	isStartOpen: boolean;

	open(app: AppId): void;
	close(id: string): void;
	focus(id: string): void;
	setStartOpen(isOpen: boolean): void;
	// minimize(id: string): void;
	// toggleMaximize(id: string): void;
}

export const useWindowStore = create<WindowStore>((set, get) => {
	let topZ = 0;

	return {
		windows: {},
		order: [],
		selected: null,
		isStartOpen: false,

		setStartOpen(isOpen) {
			set({ isStartOpen: isOpen });
		},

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
				selected: id,
			});
		},

		close(id) {
			const { windows, order, selected } = get();
			const updatedWindows = { ...windows };
			delete updatedWindows[id];
			const updatedOrder = order.filter((winId) => winId !== id);
			set({
				windows: updatedWindows,
				order: updatedOrder,
				selected:
					selected === id
						? (updatedOrder[updatedOrder.length - 1] ?? null)
						: selected,
			});
		},

		focus(id) {
			const { windows, order, selected } = get();
			if (!windows[id]) return;
			if (order[order.length - 1] === id && selected === id) return;
			set({
				windows: {
					...windows,
					[id]: { ...windows[id], zIndex: ++topZ },
				},
				order: [...order.filter((w) => w !== id), id],
				selected: id,
			});
		},
	};
});
