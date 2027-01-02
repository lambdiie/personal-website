import { useEffect } from "react";

export default function useCanvasKeyPress({
	undo,
	redo,
	setTool,
}: {
	undo: () => void;
	redo: () => void;
	setTool: (tool: CanvasTool) => void;
}) {
	useEffect(() => {
		const shortcuts: Record<string, () => void> = {
			"mod+z": undo,
			"mod+shift+z": redo,
			"mod+y": redo,
			b: () => setTool("pen"),
			e: () => setTool("eraser"),
			f: () => setTool("fill"),
		};

		const handleKeyDown = (e: KeyboardEvent) => {
			const target = e.target;
			if (
				target instanceof HTMLElement &&
				(target.isContentEditable || target.matches("input, textarea, select"))
			) {
				return;
			}

			const modifierPressed = e.ctrlKey || e.metaKey;

			const key = e.key.toLowerCase();
			const shortcut = modifierPressed
				? key === "z" && e.shiftKey
					? "mod+shift+z"
					: `mod+${key}`
				: key;

			const action = shortcuts[shortcut];
			if (!action) return;

			e.preventDefault();
			action();
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [undo, redo, setTool]);
}
