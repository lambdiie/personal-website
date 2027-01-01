import { useCallback, useRef, useState } from "react";

export function useCanvasHistory(
	canvasRef: React.RefObject<HTMLCanvasElement | null>,
	maxHistory = 50,
) {
	const history = useRef<{ past: ImageData[]; future: ImageData[] }>({
		past: [],
		future: [],
	});
	const [canUndo, setCanUndo] = useState(false);
	const [canRedo, setCanRedo] = useState(false);
	const limit = Math.max(1, Math.floor(maxHistory));

	const save = useCallback(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		if (!canvas || !context) return;

		const past = history.current.past;
		past.push(context.getImageData(0, 0, canvas.width, canvas.height));
		if (past.length > limit) past.shift();

		history.current.future = [];
		setCanUndo(past.length > 0);
		setCanRedo(false);
	}, [canvasRef, limit]);

	const undo = useCallback(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		if (!canvas || !context) return;

		const previous = history.current.past.pop();
		if (!previous) return;

		history.current.future.push(
			context.getImageData(0, 0, canvas.width, canvas.height),
		);
		context.putImageData(previous, 0, 0);
		setCanUndo(history.current.past.length > 0);
		setCanRedo(history.current.future.length > 0);
	}, [canvasRef]);

	const redo = useCallback(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		if (!canvas || !context) return;

		const next = history.current.future.pop();
		if (!next) return;

		history.current.past.push(
			context.getImageData(0, 0, canvas.width, canvas.height),
		);
		context.putImageData(next, 0, 0);
		setCanUndo(history.current.past.length > 0);
		setCanRedo(history.current.future.length > 0);
	}, [canvasRef]);

	return { save, undo, redo, canUndo, canRedo };
}
