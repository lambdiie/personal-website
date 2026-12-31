import { useEffect } from "react";

export default function useCanvasKeyPress({
	undo,
	redo,
	setTool,
}: {
	undo: () => void;
	redo: () => void;
	setTool: (tool: Tool) => void;
}) {
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			const target = event.target;
			if (
				target instanceof HTMLElement &&
				(target.isContentEditable || target.matches("input, textarea, select"))
			) {
				return;
			}

			const modifierPressed = event.ctrlKey || event.metaKey;

			event.preventDefault();
			if (modifierPressed && event.key.toLowerCase() === "z") {
				if (event.shiftKey) {
					redo(); // Ctrl/Cmd+Shift+Z
				} else {
					undo(); // Ctrl/Cmd+Z
				}
			} else if (modifierPressed && event.key.toLowerCase() === "y") {
				redo();
			} else if (event.key.toLowerCase() === "b") {
				setTool("pen");
			} else if (event.key.toLowerCase() === "e") {
				setTool("eraser");
			} else if (event.key.toLowerCase() === "f") {
				setTool("fill");
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [undo, redo, setTool]);
}
